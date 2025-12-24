export default function mergeArraysById(arr1, arr2) {
  console.log("Running Merge oBjects By ids")
  const map = new Map(arr1.map((obj) => [obj.id, { ...obj }]))

  arr2.forEach((obj) => {
    if (map.has(obj.id)) {
      Object.assign(map.get(obj.id), obj)
    }
  })
  console.log("Running COMPLETE  Merge oBjects By ids")
  return Array.from(map.values())
}
