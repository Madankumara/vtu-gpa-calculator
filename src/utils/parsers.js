export function extractNameUsnSemSubjects(rawText) {
  const subjectPattern =
    /[A-Z]{3,5}\d{2,3}[A-Z]?\s+[\w\s\/,+!@#$%^&*()_+{}\[\];':"<>,\.-]+?\s+\d+\s+\d+\s+\d+\s+[PFWAXN]{1,2}\s+\d{4}-\d{2}-\d{2}/g
  const subjectsArray = rawText.match(subjectPattern)
  console.log(subjectsArray)

  const namePattern = /\:[A-Z\s]+\s/g
  const name = rawText.match(namePattern)[1].trim().substring(1).trim()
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

export function marksandcode(eachSubjectElement) {
  const subjectCode = eachSubjectElement.split(" ")[0].trim()

  // Extract digits from subject code and get the last one
  const digitsInCode = subjectCode.match(/\d+/g)?.join("") || ""
  const lastDigit = digitsInCode
    ? Number(digitsInCode[digitsInCode.length - 1])
    : null

  // Find all 2-digit numbers in the eachSubjectElement
  const allTwoDigitNumbers = [...eachSubjectElement.matchAll(/\b\d{2}\b/g)].map(
    (match) => Number(match[0])
  )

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
