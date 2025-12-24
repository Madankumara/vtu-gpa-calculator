import { ChevronDown } from "lucide-react"
import Header from "../components/Header"

export default function FAQ() {
  const samplePdfs = (
    <a
      href="https://resultpdf.vercel.app/"
      className="text-primary-500 underline"
      target="_blank"
    >
      sample PDFs here
    </a>
  )
  const items = [
    {
      question: "Where Can I Get My Results PDF?",

      answer: (
        <p>
          While Checking the results in{" "}
          <a
            href="https://results.vtu.ac.in/"
            className="text-primary-500 underline"
          >
            https://results.vtu.ac.in/
          </a>{" "}
          below the marks card hit the PRINT button and then save as PDF.
          {samplePdfs}
        </p>
      ),
    },
    {
      question: "Does it support 2022 scheme?",
      answer:
        "Yes , This tool supports 2022 latest scheme, 2025 scheme will be added once the results are announced",
    },
    {
      question: "Is my data safe?",
      answer:
        "There is no server involved , everything happens in yours device's browser itself",
    },
    {
      question: "Is this tool free to use?",
      answer:
        "Yes , this tool is completely free no hidden fees . Also No signin required",
    },
  ]

  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark">
      <Header title="Frequently Asked Questions" subtitle=" " />

      <section className="max-w-3xl mx-auto px-4 py-8 space-y-4">
        <h2 className="text-2xl font-semibold text-center mb-6 text-text-light dark:text-text-dark">
          Frequently Asked Questions
        </h2>

        {items.map((item, idx) => (
          <details
            key={idx}
            className="
            group
            rounded-xl
            border border-slate-200 dark:border-slate-700
            bg-white dark:bg-slate-900
            shadow-sm
            hover:shadow-md transition
          "
          >
            <summary
              className="
              list-none cursor-pointer
              flex items-center justify-between
              px-5 py-4
              font-medium
              text-text-light dark:text-text-dark
            "
            >
              <span className="pr-4">{item.question}</span>

              <ChevronDown
                className="
                h-5 w-5
                text-primary-500
                transition-transform duration-300
                group-open:rotate-180
              "
              />
            </summary>

            <div
              className="
              px-5 pb-4 pt-1
              text-sm
              text-slate-600 dark:text-slate-300
              border-t border-slate-100 dark:border-slate-800
              leading-relaxed
            "
            >
              {item.answer}
            </div>
          </details>
        ))}
      </section>
    </div>
  )
}
