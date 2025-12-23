import { useParams } from "react-router-dom"

export default function MarksView() {
  const { id } = useParams()

  const savedCalculations = JSON.parse(
    localStorage.getItem("savedCalculations")
  )

  const calculation = savedCalculations.find(
    (eachCalculation) => String(eachCalculation.id) === String(id)
  )

  if (!calculation) {
    return <div className="p-6">No data found</div>
  }

  const subjects = calculation.subjects || []
  const totalCredits = calculation.creditsAndMarks.reduce(
    (sum, s) => sum + (s.credits || 0),
    0
  )

  return (
    <>
      <div>MarksView Page</div>
      <div>
        <div>SGPA{calculation.cgpa}</div>
        <div>
          <ul>
            {calculation.creditsAndMarks.map((eachCalculation) => {
              return (
                <li key={eachCalculation.id}>
                  <span>{eachCalculation.subjectCode}</span>-
                  <span>{eachCalculation.marksObtained}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </>
  )
}
