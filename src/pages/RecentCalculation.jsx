import { Link } from "react-router-dom"
import Header from "../components/Header"
import { useMemo, useRef, useState } from "react"

export default function RecentCalculation() {
  const [savedCalculations, setsavedCalculations] = useState(() => {
    return JSON.parse(localStorage.getItem("savedCalculations") || "[]")
  })
  const [inputvalue, setInputValue] = useState("")

  const inputRef = useRef()

  function handleInputChange(e) {
    const searchTerm = e.target.value
    setInputValue(searchTerm)
  }

  const filteredList = useMemo(() => {
    if (!inputvalue) return savedCalculations

    return savedCalculations.filter((calculation) => {
      return (
        calculation.cleanedText.name
          .toLowerCase()
          .includes(inputvalue.toLowerCase()) ||
        calculation.cleanedText.USN.toLowerCase().includes(
          inputvalue.toLowerCase()
        )
      )
    })
  }, [inputvalue, savedCalculations])

  function handleSubmit(event) {
    event.preventDefault()
    inputRef.current.blur()
  }

  return (
    <>
      <div className="min-h-screen bg-bg-light dark:bg-bg-dark">
        <Header
          title={"Recent Calculations"}
          subtitle={"Your Recently Calculated Records"}
        ></Header>

        <div className="w-full max-w-3xl mx-auto mt-10 ">
          <form
            onSubmit={handleSubmit}
            className={`w-full max-w-3xl mx-auto flex items-center justify-center  mt-10 `}
            role="search"
            aria-label="Search recent calculations"
          >
            <div className="flex items-center w-full md:w-2/3 bg-white rounded-full border border-blue-300 shadow-sm px-2 py-1 ">
              {/* Search icon on left */}
              <div className="flex items-center pl-3">
                <svg
                  className="w-5 h-5 text-blue-600"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"
                  />
                </svg>
              </div>

              {/* Input */}
              <input
                ref={inputRef}
                value={inputvalue}
                type="text"
                onChange={handleInputChange}
                placeholder={"Search USN or Name"}
                className="flex-1 px-4 py-2 bg-transparent outline-none rounded-full text-sm md:text-base"
              />

              {/* Submit button */}
              <button
                type="submit"
                className="ml-2 mr-1 inline-flex items-center gap-2 rounded-full px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm shadow-md"
                aria-label="Search"
              >
                <svg
                  className="w-4 h-4"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"
                  />
                </svg>
                <span className="hidden sm:inline">Search</span>
              </button>
            </div>
          </form>
        </div>

        {/* divider */}
        <div
          className="
    mt-6 mx-auto
    h-px 
  
    bg-primary-500
  "
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 p-4 gap-4 mt-4">
          {/* all cards */}

          {savedCalculations.length > 0 ? (
            filteredList.length > 0 ? (
              filteredList.map((calculation) => (
                <Link
                  className="bg-white p-6 shadow-lg rounded-lg dark:bg-gray-800"
                  key={calculation.id}
                  to={calculation.id}
                >
                  <h2 className="text-xl font-bold dark:text-gray-100 text-center">
                    {calculation.cleanedText.USN}
                  </h2>

                  <div className="text-md p-1 text-gray-700 dark:text-gray-100 font-semibold">
                    Name: {calculation.cleanedText.name}
                  </div>
                  <div className="text-lg p-1 text-gray-700 dark:text-gray-100">
                    SGPA:{" "}
                    <span className="text-2xl bg-primary-500 rounded-2xl px-2">
                      {calculation.cgpa}
                    </span>
                  </div>
                  <div className="text-lg p-1 text-gray-700 dark:text-gray-100">
                    Semester: {calculation.cleanedText.semester}
                  </div>
                </Link>
              ))
            ) : (
              <div className="bg-white p-6 shadow-lg rounded-lg dark:bg-gray-800">
                <h2 className="text-xl font-bold dark:text-gray-100 text-center">
                  No Matches Found
                </h2>
              </div>
            )
          ) : (
            <div className="bg-white p-6 shadow-lg rounded-lg dark:bg-gray-800">
              <h2 className="text-xl font-bold dark:text-gray-100 text-center">
                No Calculations Yet
              </h2>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
