const STORAGE_KEY = "savedCalculations"

export function getSavedCalculations() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")
}
