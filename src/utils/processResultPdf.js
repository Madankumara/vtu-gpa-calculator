import calculateSgpa from "./calculateSgpa"
import getSemesterCredits from "./getSemesterCredits"
import mergeArraysById from "./mergeArraysById"
import { extractNameUsnSemSubjects, marksandcode } from "./parsers"
import { readPdfText } from "./readPdfText"
import saveToLocalStorage from "./saveToLocalStorage"

export async function processResultPdf(file) {
  const allText = await readPdfText(file)

  const cleanedText = extractNameUsnSemSubjects(allText)

  const marksAndCodeObjects = cleanedText.subjectsArray.map(marksandcode)

  const idAndCreditsMapper = getSemesterCredits(Number(cleanedText.semester))

  const creditsAndMarks = mergeArraysById(
    idAndCreditsMapper,
    marksAndCodeObjects
  )

  const cgpa = calculateSgpa(creditsAndMarks)

  const allInfo = {
    cleanedText: cleanedText,
    creditsAndMarks: creditsAndMarks,
    cgpa: cgpa,
    id: `${cleanedText.semester}_${cleanedText.USN}_${cgpa}`,
  }
  saveToLocalStorage(allInfo)

  //log statements
  console.log(marksAndCodeObjects)
  console.log(idAndCreditsMapper)
  console.log(creditsAndMarks)

  return allInfo
}
