export default function calculateSgpa(creditsAndMarks) {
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
