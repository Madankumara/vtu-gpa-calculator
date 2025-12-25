import calculateSgpa from "./calculateSgpa"

describe("calculateSgpa", () => {
  it("calculates SGPA correctly for valid subjects", () => {
    const subjects = [
      {
        id: 1,
        credits: 3,
        marksObtained: 69,
        subjectCode: "BCS601",
      },
      {
        id: 2,
        credits: 4,
        marksObtained: 87,
        subjectCode: "BCS602",
      },
      {
        id: 3,
        credits: 4,
        marksObtained: 77,
        subjectCode: "BCS613B",
      },
      {
        id: 4,
        credits: 1,
        marksObtained: 77,
        subjectCode: "BME654B",
      },
      {
        id: 7,
        credits: 2,
        marksObtained: 95,
        subjectCode: "BCSL657D",
      },
      {
        id: 8,
        credits: 1,
        marksObtained: 87,
        subjectCode: "BNSK658",
      },
      {
        id: 9,
        credits: 0,
        marksObtained: 91,
        subjectCode: "BIKS609",
      },
      {
        id: 5,
        credits: 1,
        marksObtained: 91,
        subjectCode: "BCS685",
      },
      {
        id: 6,
        credits: 1,
        marksObtained: 84,
        subjectCode: "BCSL606",
      },
    ]

    const result = calculateSgpa(subjects)

    expect(result).toBe(8.53)
  })

  it("rounds SGPA to 2 decimal places", () => {
    const subjects = [
      {
        id: 1,
        credits: 3,
        marksObtained: 69,
        subjectCode: "BCS601",
      },
      {
        id: 2,
        credits: 4,
        marksObtained: 87,
        subjectCode: "BCS602",
      },
      {
        id: 3,
        credits: 4,
        marksObtained: 77,
        subjectCode: "BCS613B",
      },
      {
        id: 4,
        credits: 1,
        marksObtained: 77,
        subjectCode: "BME654B",
      },
      {
        id: 7,
        credits: 2,
        marksObtained: 95,
        subjectCode: "BCSL657D",
      },
      {
        id: 8,
        credits: 1,
        marksObtained: 87,
        subjectCode: "BNSK658",
      },
      {
        id: 9,
        credits: 0,
        marksObtained: 91,
        subjectCode: "BIKS609",
      },
      {
        id: 5,
        credits: 1,
        marksObtained: 91,
        subjectCode: "BCS685",
      },
      {
        id: 6,
        credits: 1,
        marksObtained: 84,
        subjectCode: "BCSL606",
      },
    ]
    const result = calculateSgpa(subjects)

    expect(result).toBe(Number(result.toFixed(2)))
  })

  it("should always be less than 10", () => {
    const subjects = [
      {
        id: 1,
        credits: 3,
        marksObtained: 69,
        subjectCode: "BCS601",
      },
      {
        id: 2,
        credits: 4,
        marksObtained: 87,
        subjectCode: "BCS602",
      },
      {
        id: 3,
        credits: 4,
        marksObtained: 77,
        subjectCode: "BCS613B",
      },
      {
        id: 4,
        credits: 1,
        marksObtained: 77,
        subjectCode: "BME654B",
      },
      {
        id: 7,
        credits: 2,
        marksObtained: 95,
        subjectCode: "BCSL657D",
      },
      {
        id: 8,
        credits: 1,
        marksObtained: 87,
        subjectCode: "BNSK658",
      },
      {
        id: 9,
        credits: 0,
        marksObtained: 91,
        subjectCode: "BIKS609",
      },
      {
        id: 5,
        credits: 1,
        marksObtained: 91,
        subjectCode: "BCS685",
      },
      {
        id: 6,
        credits: 1,
        marksObtained: 84,
        subjectCode: "BCSL606",
      },
    ]

    const result = calculateSgpa(subjects)

    expect(result).toBeLessThanOrEqual(10)
  })
})
