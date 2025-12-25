import { describe } from "vitest"
import { extractNameUsnSemSubjects } from "./parsers"

describe("extractNameUsnSemSubjects", () => {
  it("extracts correct USN ", () => {
    const rawText = `
      ವಿ . ತಾ . ವಿ   ಪದವಿ   /   ಸಾ   ತ ೕ ತ    ರ   ಪದವಿ   ಪ ೕ     ಯ   ಸಾಮಯಿಕ   ಫಲಿ ತಾಂ ಶ   ಜೂನ   /   ಜು ೖ - ೨೦೨೫ .  VTU PROVISIONAL RESULTS OF UG / PG June / July-2025 EXAMINATION.         University Seat Number   :   2TG22CS047  Student Name   :   MADANKUMAR SAJJANAR  Semester : 6  Subject Code  Subject Name   Internal Marks  External Marks  Total   Result   Announced / Updated on  BCS601   CLOUD COMPUTING   40   29   69   P   2025-07-21  BCS602   MACHINE LEARNING   46   41   87   P   2025-07-21  BCS685   PROJECT PHASE I   91   0   91   P   2025-07-21  BCSL606   MACHINE LEARNING LAB  46   38   84   P   2025-07-21  BNSK658   NATIONAL SERVICE SCHEME  87   0   87   P   2025-07-21  BIKS609   INDIAN KNOWLEDGE SYSTEM  91   0   91   P   2025-07-21  BME654B   RENEWABLE ENERGY POWER PLANTS  45   32   77   P   2025-07-21  BCS613B   COMPUTER VISION   45   32   77   P   2025-07-21  BCSL657D   DEVOPS   47   48   95   P   2025-07-21  ನಾಮಕರಣ   /   ಸಂ     ೕ ಪಣಗಳು  Nomenclature / Abbreviations  P -> PASS   F -> FAIL   A -> ABSENT   W -> WITHHELD   X, NE -> NOT ELIGIBLE  Note :  1) Results of some subjects of some students are not appearing due to reasons such as,  a) CIE not Available  b) SEE not available  because of technical reasons etc, however they will be updated shortly.  2) Withheld results to be announced later.  ಕುಲಸಚಿವರು   ( ಮೌ   ಲ      ಮಾಪನ )  REGISTRAR (EVALUATION)  ಸಹಿ   /-  Sd/-
    `
    const result = extractNameUsnSemSubjects(rawText)
    expect(result.USN).toBe("2TG22CS047")
  })

  it("extracts correct Name", () => {
    const rawText = `
      ವಿ . ತಾ . ವಿ   ಪದವಿ   /   ಸಾ   ತ ೕ ತ    ರ   ಪದವಿ   ಪ ೕ     ಯ   ಸಾಮಯಿಕ   ಫಲಿ ತಾಂ ಶ   ಜೂನ   /   ಜು ೖ - ೨೦೨೫ .  VTU PROVISIONAL RESULTS OF UG / PG June / July-2025 EXAMINATION.         University Seat Number   :   2TG22CS047  Student Name   :   MADANKUMAR SAJJANAR  Semester : 6  Subject Code  Subject Name   Internal Marks  External Marks  Total   Result   Announced / Updated on  BCS601   CLOUD COMPUTING   40   29   69   P   2025-07-21  BCS602   MACHINE LEARNING   46   41   87   P   2025-07-21  BCS685   PROJECT PHASE I   91   0   91   P   2025-07-21  BCSL606   MACHINE LEARNING LAB  46   38   84   P   2025-07-21  BNSK658   NATIONAL SERVICE SCHEME  87   0   87   P   2025-07-21  BIKS609   INDIAN KNOWLEDGE SYSTEM  91   0   91   P   2025-07-21  BME654B   RENEWABLE ENERGY POWER PLANTS  45   32   77   P   2025-07-21  BCS613B   COMPUTER VISION   45   32   77   P   2025-07-21  BCSL657D   DEVOPS   47   48   95   P   2025-07-21  ನಾಮಕರಣ   /   ಸಂ     ೕ ಪಣಗಳು  Nomenclature / Abbreviations  P -> PASS   F -> FAIL   A -> ABSENT   W -> WITHHELD   X, NE -> NOT ELIGIBLE  Note :  1) Results of some subjects of some students are not appearing due to reasons such as,  a) CIE not Available  b) SEE not available  because of technical reasons etc, however they will be updated shortly.  2) Withheld results to be announced later.  ಕುಲಸಚಿವರು   ( ಮೌ   ಲ      ಮಾಪನ )  REGISTRAR (EVALUATION)  ಸಹಿ   /-  Sd/-
    `
    const result = extractNameUsnSemSubjects(rawText)
    expect(result.name).toBe("MADANKUMAR SAJJANAR")
  })

  it("extracts correct Name", () => {
    const rawText = `
      ವಿ . ತಾ . ವಿ   ಪದವಿ   /   ಸಾ   ತ ೕ ತ    ರ   ಪದವಿ   ಪ ೕ     ಯ   ಸಾಮಯಿಕ   ಫಲಿ ತಾಂ ಶ   ಜೂನ   /   ಜು ೖ - ೨೦೨೫ .  VTU PROVISIONAL RESULTS OF UG / PG June / July-2025 EXAMINATION.         University Seat Number   :   2TG22CS047  Student Name   :   MADANKUMAR SAJJANAR  Semester : 6  Subject Code  Subject Name   Internal Marks  External Marks  Total   Result   Announced / Updated on  BCS601   CLOUD COMPUTING   40   29   69   P   2025-07-21  BCS602   MACHINE LEARNING   46   41   87   P   2025-07-21  BCS685   PROJECT PHASE I   91   0   91   P   2025-07-21  BCSL606   MACHINE LEARNING LAB  46   38   84   P   2025-07-21  BNSK658   NATIONAL SERVICE SCHEME  87   0   87   P   2025-07-21  BIKS609   INDIAN KNOWLEDGE SYSTEM  91   0   91   P   2025-07-21  BME654B   RENEWABLE ENERGY POWER PLANTS  45   32   77   P   2025-07-21  BCS613B   COMPUTER VISION   45   32   77   P   2025-07-21  BCSL657D   DEVOPS   47   48   95   P   2025-07-21  ನಾಮಕರಣ   /   ಸಂ     ೕ ಪಣಗಳು  Nomenclature / Abbreviations  P -> PASS   F -> FAIL   A -> ABSENT   W -> WITHHELD   X, NE -> NOT ELIGIBLE  Note :  1) Results of some subjects of some students are not appearing due to reasons such as,  a) CIE not Available  b) SEE not available  because of technical reasons etc, however they will be updated shortly.  2) Withheld results to be announced later.  ಕುಲಸಚಿವರು   ( ಮೌ   ಲ      ಮಾಪನ )  REGISTRAR (EVALUATION)  ಸಹಿ   /-  Sd/-
    `
    const result = extractNameUsnSemSubjects(rawText)
    expect(result.semester).toBe("6")
  })

  it("extracts exactly 8 or 9 subjects", () => {
    const rawText = `
      ವಿ . ತಾ . ವಿ   ಪದವಿ   /   ಸಾ   ತ ೕ ತ    ರ   ಪದವಿ   ಪ ೕ     ಯ   ಸಾಮಯಿಕ   ಫಲಿ ತಾಂ ಶ   ಜೂನ   /   ಜು ೖ - ೨೦೨೫ .  VTU PROVISIONAL RESULTS OF UG / PG June / July-2025 EXAMINATION.         University Seat Number   :   2TG22CS047  Student Name   :   MADANKUMAR SAJJANAR  Semester : 6  Subject Code  Subject Name   Internal Marks  External Marks  Total   Result   Announced / Updated on  BCS601   CLOUD COMPUTING   40   29   69   P   2025-07-21  BCS602   MACHINE LEARNING   46   41   87   P   2025-07-21  BCS685   PROJECT PHASE I   91   0   91   P   2025-07-21  BCSL606   MACHINE LEARNING LAB  46   38   84   P   2025-07-21  BNSK658   NATIONAL SERVICE SCHEME  87   0   87   P   2025-07-21  BIKS609   INDIAN KNOWLEDGE SYSTEM  91   0   91   P   2025-07-21  BME654B   RENEWABLE ENERGY POWER PLANTS  45   32   77   P   2025-07-21  BCS613B   COMPUTER VISION   45   32   77   P   2025-07-21  BCSL657D   DEVOPS   47   48   95   P   2025-07-21  ನಾಮಕರಣ   /   ಸಂ     ೕ ಪಣಗಳು  Nomenclature / Abbreviations  P -> PASS   F -> FAIL   A -> ABSENT   W -> WITHHELD   X, NE -> NOT ELIGIBLE  Note :  1) Results of some subjects of some students are not appearing due to reasons such as,  a) CIE not Available  b) SEE not available  because of technical reasons etc, however they will be updated shortly.  2) Withheld results to be announced later.  ಕುಲಸಚಿವರು   ( ಮೌ   ಲ      ಮಾಪನ )  REGISTRAR (EVALUATION)  ಸಹಿ   /-  Sd/-
    `
    const result = extractNameUsnSemSubjects(rawText)
    expect(
      result.subjectsArray.length === 8 || result.subjectsArray.length === 9
    ).toBe(true)
  })
})

describe("#tests for you", () => {
  it("should pass", () => {
    expect("x").toBe("x")
  })
})
