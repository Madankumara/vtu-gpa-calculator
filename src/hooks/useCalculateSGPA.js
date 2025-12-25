import { useState } from "react"
import { processResultPdf } from "../utils/processResultPdf"

export function useCalculateSGPA() {
  const [fileName, setFileName] = useState("")
  const [fileContent, setFileContent] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [inValidPdf, setInValidPdf] = useState(false)

  async function handleFileChange(event) {
    console.log("file uploqaded")
    const file = event.target.files[0]
    if (file) {
      setFileName(file.name)
      setLoading(true)
      setFileContent(null)
      setInValidPdf(false)
      setError(false)

      try {
        const allInfo = await processResultPdf(file)
        setFileContent(allInfo)
      } catch (error) {
        if (error === "INVALID_PDF") {
          setInValidPdf(true)
        } else {
          setError(true)
          console.error("Error processing file:", error)
        }
      } finally {
        setLoading(false)
      }
    }
  }

  return { fileName, fileContent, loading, error, inValidPdf, handleFileChange }
}
