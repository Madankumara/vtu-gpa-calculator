import { Link, useParams } from "react-router-dom"
import Header from "../components/Header"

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
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark">
      <Header
        title={calculation.cleanedText.USN}
        subtitle={`Semester: ${calculation.cleanedText.semester}`}
      />

      {/* Marks Table */}
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div
          className="
            bg-white dark:bg-slate-900
            border border-slate-200 dark:border-slate-700
            rounded-2xl shadow
            overflow-x-auto
          "
        >
          <table className="w-full text-sm md:text-base">
            <thead>
              <tr
                className="
                  bg-slate-100 dark:bg-slate-800
                  text-text-light dark:text-text-dark
                "
              >
                <th className="px-6 py-3 text-left font-semibold">
                  Subject Code
                </th>
                <th className="px-6 py-3 text-center font-semibold">
                  Marks Obtained
                </th>
                <th className="px-6 py-3 text-center font-semibold">Credits</th>
              </tr>
            </thead>

            <tbody>
              {calculation.creditsAndMarks.map((sub, idx) => (
                <tr
                  key={sub.id}
                  className={`
        border-t border-slate-200 dark:border-slate-700
        ${
          idx % 2 === 0
            ? "bg-white dark:bg-slate-900"
            : "bg-slate-50 dark:bg-slate-800"
        }
      `}
                >
                  {/* Subject code */}
                  <td className="px-6 py-3 font-medium text-text-light dark:text-text-dark">
                    {sub.subjectCode}
                  </td>

                  {/* Marks */}
                  <td className="px-6 py-3 text-center">
                    <span
                      className={
                        sub.marksObtained >= 40
                          ? "text-primary-500 font-semibold"
                          : "text-red-500 font-semibold"
                      }
                    >
                      {sub.marksObtained}
                    </span>
                  </td>

                  {/* Credits */}
                  <td className="px-6 py-3 text-center text-text-light dark:text-text-dark">
                    {sub.credits}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Summary */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="text-slate-600 dark:text-slate-400 text-sm">
            Total Credits:{" "}
            <span className="font-semibold text-text-light dark:text-text-dark">
              {totalCredits}
            </span>
          </div>

          <div className="text-lg font-semibold  text-text-light dark:text-text-dark">
            CGPA: <span className="text-primary-500">{calculation.cgpa}</span>
          </div>
        </div>

        {/* Back link */}
        <div className="mt-8">
          <Link
            to="/recent-calculations"
            className="
              inline-flex items-center
              bg-primary-500 
              text-text-light dark:text-text-dark
              p-3 rounded-3xl
              text-sm
            "
          >
            Back to Recent Calculations
          </Link>
        </div>
      </div>
    </div>
  )
}
