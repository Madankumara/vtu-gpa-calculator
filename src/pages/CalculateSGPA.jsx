import { useRef, useState } from "react"
import Header from "../components/Header"

pdfjsLib.GlobalWorkerOptions.workerSrc =
  "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.3.136/build/pdf.worker.min.mjs"
import * as pdfjsLib from "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.3.136/build/pdf.min.mjs"
import { GraduationCap, Upload } from "lucide-react"
import { Link } from "react-router-dom"
import getSemesterCredits from "../utils/getSemesterCredits"
import calculateSgpa from "../utils/calculateSgpa"
import { extractNameUsnSemSubjects, marksandcode } from "../utils/parsers"
import mergeArraysById from "../utils/mergeArraysById"
import saveToLocalStorage from "../utils/saveToLocalStorage"

export default function CalculateSGPA() {
  const [fileName, setFileName] = useState("")
  const [fileContent, setFileContent] = useState(null)
  const fileInputRef = useRef(null)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [inValidPdf, setInValidPdf] = useState(false)

  const handleFileChange = async (event) => {
    console.log("file uploqaded")
    const file = event.target.files[0]
    if (file) {
      setFileName(file.name)
      setLoading(true)
      setFileContent(null)
      setInValidPdf(false)
      setError(false)

      try {
        const arrayBuffer = await file.arrayBuffer()
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise

        if (pdf.numPages > 2) {
          setInValidPdf(true)
          return
        }

        let allText = ""
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i)
          const textContent = await page.getTextContent()
          allText += textContent.items.map((t) => t.str).join(" ") + "\n\n"
        }
        console.log(allText)
        const allInfo = {}

        const cleanedText = extractNameUsnSemSubjects(allText)
        allInfo.cleanedText = cleanedText

        const marksAndCodeObjects = cleanedText.subjectsArray.map(marksandcode)

        const idAndCreditsMapper = getSemesterCredits(
          Number(cleanedText.semester)
        )

        const creditsAndMarks = mergeArraysById(
          idAndCreditsMapper,
          marksAndCodeObjects
        )
        allInfo.creditsAndMarks = creditsAndMarks

        const cgpa = calculateSgpa(creditsAndMarks)
        allInfo.cgpa = cgpa

        allInfo.id = `${allInfo.cleanedText.semester}_${allInfo.cleanedText.USN}_${allInfo.cgpa}`

        setFileContent(allInfo)
        saveToLocalStorage(allInfo)

        //log statements
        console.log(marksAndCodeObjects)
        console.log(idAndCreditsMapper)
        console.log(creditsAndMarks)
      } catch (error) {
        setError(true)
        console.error("Error processing file:", error)
      } finally {
        setLoading(false)
      }
    }
  }

  const handleButtonClick = () => {
    fileInputRef.current.click() // Trigger the hidden input's click event
  }

  return (
    <>
      <div className="min-h-screen bg-bg-light dark:bg-bg-dark text-text-light dark:text-text-dark">
        <Header
          title="Calculate your SGPA (VTU)"
          subtitle="Get Your SGPA In Just 1 Step"
        />

        {/* File upload section */}
        <div className="flex justify-center items-center mt-10 flex-col">
          {/* Hidden native input */}
          <div className="flex justify-center items-center">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="application/pdf, .pdf"
              className="hidden"
            />

            {/* Upload button */}
            <button
              onClick={handleButtonClick}
              className="
          flex items-center gap-2 px-5 py-2 rounded-md
          bg-primary-500 hover:bg-primary-600
          text-white font-medium shadow
          focus:outline-none focus:ring-2 focus:ring-primary-400"
            >
              <Upload className="h-5 w-5" />
              Upload File
            </button>

            {/* File name */}
            <span className="ml-3 text-text-light dark:text-text-dark text-sm">
              {fileName || "No File Choosen"}
            </span>
          </div>
          {/* Helper link */}
          <div
            className={` mt-1.5 text-xs text-primary-500 -translate-x-13 ${
              fileName ? "hidden" : ""
            } `}
          >
            <Link to="/FAQ">Where can I get Results PDF?</Link>
          </div>
        </div>

        {/* CGPA loading card */}
        {loading && (
          <div className="flex justify-center mt-6">
            <div
              className="
          w-64 p-6 text-center rounded-2xl border border-slate-200
          shadow bg-white dark:bg-slate-900 dark:border-slate-700
        "
            >
              <h3 className="text-lg font-semibold mb-2 text-text-light dark:text-text-dark">
                Your SGPA
              </h3>
              <p className="text-4xl font-extrabold text-primary-500">
                Loading...
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 underline">
                <Link to="/Donate">Consider Donating</Link>
              </p>
            </div>
          </div>
        )}

        {/* Invalid PDF card */}
        {inValidPdf && (
          <div className="flex justify-center mt-6">
            <div
              className="
          w-64 p-6 text-center rounded-2xl border border-slate-200
          shadow bg-white dark:bg-slate-900 dark:border-slate-700
        "
            >
              <h3 className="text-lg font-semibold mb-2 text-text-light dark:text-text-dark">
                Your SGPA
              </h3>
              <p className="text-4xl font-extrabold text-red-500">
                Invalid PDF
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 underline">
                <Link to="/Donate">Consider Donating</Link>
              </p>
            </div>
          </div>
        )}

        {/*Error card */}
        {error && (
          <div className="flex justify-center mt-6">
            <div
              className="
          w-64 p-6 text-center rounded-2xl border border-slate-200
          shadow bg-white dark:bg-slate-900 dark:border-slate-700
        "
            >
              <h3 className="text-lg font-semibold mb-2 text-text-light dark:text-text-dark">
                Your SGPA
              </h3>
              <p className="text-4xl font-extrabold text-red-500">
                Error Calculating
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 underline">
                <Link to="/Donate">Consider Donating</Link>
              </p>
            </div>
          </div>
        )}

        {/* CGPA result card */}
        {fileContent && (
          <div className="flex justify-center mt-6">
            <div
              className="
          w-64 p-6 pb-3 text-center rounded-2xl border border-slate-200
          shadow bg-white dark:bg-slate-900 dark:border-slate-700
        "
            >
              <h3 className="text-lg font-semibold mb-2 flex justify-center text-text-light dark:text-text-dark">
                Your SGPA
                <GraduationCap className="h-6 w-6 ml-2 text-slate-600 dark:text-slate-400" />
              </h3>

              <p className="text-4xl font-extrabold text-primary-500">
                {fileContent.cgpa}
              </p>

              <p className="text-sm mt-4">
                Semester: {fileContent.cleanedText.semester}
              </p>
              <p className="text-sm mt-1">USN: {fileContent.cleanedText.USN}</p>

              <p className="text-sm text-slate-500 dark:text-slate-400 mt-3 underline">
                <Link to="/Donate">Consider Donating</Link>
              </p>
            </div>
          </div>
        )}

        {/* Formula card */}
        <div
          className="
      flex flex-col w-full max-w-lg mx-auto mt-10 p-4 rounded-2xl
      bg-white dark:bg-slate-900 shadow border border-slate-200 dark:border-slate-700
    "
        >
          <div className="border-b border-slate-300 dark:border-slate-600 text-gray-600 dark:text-gray-300 font-semibold pb-1">
            Semester Grade Points Average
          </div>

          <div className="flex justify-center text-2xl font-medium mt-5 text-text-light dark:text-text-dark">
            <math>
              <mrow>
                <mi>SGPA</mi>
                <mo>=</mo>
                <mfrac>
                  <mrow>
                    <mo>&#x2211;</mo>
                    <mo>(</mo>
                    <mi>CourseCredits</mi>
                    <mo>&#x00D7;</mo>
                    <mi>GradePoints</mi>
                    <mo>)</mo>
                  </mrow>
                  <mrow>
                    <mo>&#x2211;</mo>
                    <mi>CourseCredits</mi>
                  </mrow>
                </mfrac>
              </mrow>
            </math>
          </div>
        </div>
      </div>
    </>
  )
}
