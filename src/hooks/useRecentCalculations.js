import { useMemo, useState } from "react"
import { getSavedCalculations } from "../utils/getSavedCalculations"

export function useRecentCalculations() {
  const [savedCalculations] = useState(getSavedCalculations)
  const [inputvalue, setInputValue] = useState("")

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

  return {
    inputvalue,
    setInputValue,
    savedCalculations,
    filteredList,
  }
}
