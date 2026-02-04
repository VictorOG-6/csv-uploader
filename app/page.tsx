'use client'

import { ChangeEvent, useEffect, useState } from "react";
import { toast } from "sonner";
import Papa, { ParseResult } from "papaparse"

export default function Home() {

  const [csvData, setCsvData] = useState<Record<string, string>[]>([])
  const [headers, setHeaders] = useState<string[]>([])
  const [error, setError] = useState<string>("")

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]

    if (!file) {
      setError("No file selected.")
      return
    }

    if (file.type !== "text/csv") {
      setError("Please upload a valid CSV file.")
      return
    }

    setError("")
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results: ParseResult<Record<string, string>>) => {
        if (results.data.length === 0) {
          setError("The CSV File is empty")
        } else {
          console.log(results);
          setHeaders(Object.keys(results.data[0]))
          setCsvData(results.data)
        }
      }
    })
  }

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  return (
    <main className="my-4">
      <h1 className="text-center">CSV File Viewer</h1>
      <form className="my-3">
        <label>Upload a CSV File:</label>
        <input type="file" accept=".csv" onChange={handleFileUpload} />
      </form>

      {csvData.length > 0 && (
        <table className="mt-4">
          <thead>
            <tr>
              {headers.map((header, index) => (
                <th key={index}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {csvData.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {headers.map((header, colIndex) => (
                  <td key={colIndex}>{row[header]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
