import { Link } from "react-router-dom"

/**
 * Displays a single saved SGPA calculation
 *
 * @param {Object} props
 * @param {Object} props.calculation - Saved calculation object
 */
export default function CalculationCard({ calculation }) {
  const { id, cgpa, cleanedText } = calculation
  const { USN, name, semester } = cleanedText

  return (
    <Link
      to={id}
      className="
        bg-white dark:bg-gray-800
        p-6 rounded-lg shadow-lg
        hover:shadow-xl transition-shadow
      "
    >
      <h2 className="text-xl font-bold text-center text-text-light dark:text-text-dark">
        {USN}
      </h2>

      <p className="mt-2 font-semibold text-gray-700 dark:text-gray-200">
        Name: {name}
      </p>

      <p className="mt-1 text-gray-700 dark:text-gray-200">
        SGPA:{" "}
        <span className="text-2xl bg-primary-500 text-white rounded-xl px-2">
          {cgpa}
        </span>
      </p>

      <p className="mt-1 text-gray-700 dark:text-gray-200">
        Semester: {semester}
      </p>
    </Link>
  )
}
