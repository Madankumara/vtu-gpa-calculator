export default function saveToLocalStorage(eacEntry) {
  const savedCalculations = JSON.parse(
    localStorage.getItem("savedCalculations") || "[]"
  )
  const hasMatch = savedCalculations.some((item) => {
    return item.id === eacEntry.id
  })

  if (!hasMatch) {
    savedCalculations.push(eacEntry)
    localStorage.setItem("savedCalculations", JSON.stringify(savedCalculations))
  }
}
