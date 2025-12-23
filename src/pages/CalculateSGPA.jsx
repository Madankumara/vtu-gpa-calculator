pdfjsLib.GlobalWorkerOptions.workerSrc =
  "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.3.136/build/pdf.worker.min.mjs"
import * as pdfjsLib from "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.3.136/build/pdf.min.mjs"

export default function calCalculateSGPA() {
  function extractNameUsnSemSubjects(rawText) {
    const subjectPattern =
      /[A-Z]{3,5}\d{2,3}[A-Z]?\s+[\w\s\/,-]+?\s+\d+\s+\d+\s+\d+\s+[PFWAXN]{1,2}\s+\d{4}-\d{2}-\d{2}/g
    const subjectsArray = rawText.match(subjectPattern)
    console.log(subjectsArray)

    const namePattern = /\:[A-Z\s]+\s/g
    const name = rawText.match(namePattern)[1].trim().substring(1)
    console.log(name)

    const semesterPattern = /Semester : (\d+)/g
    const semester = semesterPattern.exec(rawText)[1]
    console.log(semester)

    const usnPattern = /[0-9]{1}[A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{3}/g
    const USN = rawText.match(usnPattern)[0]
    console.log("++++++USN+++++++", USN)

    return {
      subjectsArray: subjectsArray,
      name: name,
      semester: semester,
      USN: USN,
    }
  }

  function marksandcode(eachSubjectElement) {
    const subjectCode = eachSubjectElement.split(" ")[0].trim()

    // Extract digits from subject code and get the last one
    const digitsInCode = subjectCode.match(/\d+/g)?.join("") || ""
    const lastDigit = digitsInCode
      ? Number(digitsInCode[digitsInCode.length - 1])
      : null

    // Find all 2-digit numbers in the eachSubjectElement
    const allTwoDigitNumbers = [
      ...eachSubjectElement.matchAll(/\b\d{2}\b/g),
    ].map((match) => Number(match[0]))

    // Get the greatest 2-digit number, if any
    const greatestTwoDigit = allTwoDigitNumbers.length
      ? Math.max(...allTwoDigitNumbers)
      : null

    return {
      id: lastDigit,
      marksObtained: greatestTwoDigit,
      subjectCode: subjectCode,
    }
  }

  function getSemester(semesterNumber) {
    const one = [
      { id: 1, credits: 4 },
      { id: 2, credits: 4 },
      { id: 3, credits: 3 },
      { id: 4, credits: 3 },
      { id: 5, credits: 3 },
      { id: 7, credits: 1 },
      // { id: 9, credits: 0 },
      { id: 8, credits: 1 },
      { id: 6, credits: 1 },
    ]

    const two = [
      { id: 1, credits: 4 },
      { id: 2, credits: 4 },
      { id: 3, credits: 3 },
      { id: 4, credits: 3 },
      { id: 5, credits: 3 },
      { id: 7, credits: 1 },
      // { id: 9, credits: 0 },
      { id: 8, credits: 1 },
      { id: 6, credits: 1 },
    ]

    const three = [
      { id: 1, credits: 4 },
      { id: 2, credits: 4 },
      { id: 3, credits: 4 },
      { id: 4, credits: 3 },
      { id: 5, credits: 1 },
      { id: 7, credits: 1 },
      { id: 9, credits: 0 },
      { id: 8, credits: 1 },
      { id: 6, credits: 3 },
    ]

    const four = [
      { id: 1, credits: 3 },
      { id: 2, credits: 4 },
      { id: 3, credits: 4 },
      { id: 4, credits: 1 },
      { id: 7, credits: 2 },
      { id: 8, credits: 1 },
      { id: 9, credits: 0 },
      { id: 5, credits: 1 },
      { id: 6, credits: 1 },
    ]

    const five = [
      { id: 1, credits: 4 },
      { id: 2, credits: 4 },
      { id: 3, credits: 4 },
      { id: 4, credits: 1 },
      { id: 6, credits: 2 },
      { id: 7, credits: 3 },
      { id: 8, credits: 1 },
      { id: 9, credits: 0 },
      { id: 5, credits: 3 },
    ]

    const six = [
      { id: 1, credits: 4 },
      { id: 2, credits: 4 },
      { id: 5, credits: 2 },
      { id: 6, credits: 1 },
      { id: 8, credits: 0 },
      { id: 9, credits: 0 },
      { id: 4, credits: 3 },
      { id: 3, credits: 3 },
      { id: 7, credits: 1 },
    ]

    switch (semesterNumber) {
      case 1:
        return one
      case 2:
        return two
      case 3:
        return three
      case 4:
        return four
      case 5:
        return five
      case 6:
        return six
      default:
        // errorrrrrrr handle any other semester numbers here

        break
    }
  }

  function mergeArraysById(arr1, arr2) {
    console.log("Running Merge oBjects By ids")
    const map = new Map(arr1.map((obj) => [obj.id, { ...obj }]))

    arr2.forEach((obj) => {
      if (map.has(obj.id)) {
        Object.assign(map.get(obj.id), obj)
      }
    })
    console.log("Running COMPLETE  Merge oBjects By ids")
    return Array.from(map.values())
  }

  function calculateCgpa(creditsAndMarks) {
    let addedCredits = 0
    let gradepointsTimesCredits = 0
    creditsAndMarks.map((eachSubjectObject) => {
      gradepointsTimesCredits +=
        eachSubjectObject.credits *
        Math.trunc((eachSubjectObject.marksObtained + 10) / 10)
      addedCredits += eachSubjectObject.credits
    })
    console.log("-------------")
    console.log("addedCredits", addedCredits)
    console.log("gradepointsTimesCredits", gradepointsTimesCredits)

    console.log("-------------")
    return parseFloat((gradepointsTimesCredits / addedCredits).toFixed(2))
  }

  function saveToLocalStorage(eacEntry) {
    const savedCalculations = JSON.parse(
      localStorage.getItem("savedCalculations") || "[]"
    )
    const hasMatch = savedCalculations.some((item) => {
      return item.id === eacEntry.id
    })

    if (!hasMatch) {
      savedCalculations.push(eacEntry)
      localStorage.setItem(
        "savedCalculations",
        JSON.stringify(savedCalculations)
      )
    }
  }

  const handleFileChange = async (event) => {
    console.log("file uploqaded")
    const file = event.target.files[0]
    if (file) {
      try {
        const arrayBuffer = await file.arrayBuffer()
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise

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

        const idAndCreditsMapper = getSemester(Number(cleanedText.semester))

        const creditsAndMarks = mergeArraysById(
          idAndCreditsMapper,
          marksAndCodeObjects
        )
        allInfo.creditsAndMarks = creditsAndMarks

        const cgpa = calculateCgpa(creditsAndMarks)
        allInfo.cgpa = cgpa

        allInfo.id = `${allInfo.cleanedText.semester}_${allInfo.cleanedText.USN}_${allInfo.cgpa}`

        saveToLocalStorage(allInfo)

        //log statements
        console.log(marksAndCodeObjects)
        console.log(idAndCreditsMapper)
        console.log(creditsAndMarks)
      } catch (error) {
        console.error("Error processing file:", error)
      }
    }
  }
  return (
    <>
      <div>Calculate Page</div>
      <div>
        <input
          type="file"
          id="fileInput"
          accept="application/pdf, .pdf" // Works exactly like in HTML
          onChange={handleFileChange}
          className="p-4 bg-red-500 "
        />
      </div>
    </>
  )
}
