import { Copy, CheckCircle, IndianRupee } from "lucide-react"
import { useState } from "react"
import Header from "../components/Header"

export default function Donate() {
  const UPI_ID = "madankumar200407@oksbi"
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (e) {
      console.error("Copy failed")
    }
  }

  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark text-text-light dark:text-text-dark">
      <Header
        title={"Support This Project"}
        subtitle={
          "Help us keep this CGPA tool free and accessible for everyone"
        }
      ></Header>

      {/* Why Donate */}
      <details
        className="
    group
    max-w-3xl mx-auto mt-8
    rounded-2xl
    border border-slate-200 dark:border-slate-700
    bg-white dark:bg-slate-900
    shadow
  "
      >
        {/* Summary */}
        <summary
          className="
      cursor-pointer list-none
      px-6 py-4
      flex items-center justify-between
      font-semibold text-lg
      text-text-light dark:text-text-dark
      select-none
    "
        >
          Why donate?
          <span
            className="
        transition-transform duration-300
        group-open:rotate-180
        text-primary-500
      "
          >
            ▾
          </span>
        </summary>

        {/* Content */}
        <div className="px-6 pb-5 pt-2 text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            Our mission is to provide students with a fast, accurate, and
            completely free CGPA calculation tool, without the need for sign-ups
            or hidden fees.
          </p>

          <p className="mt-3">
            Your donation helps us maintain the site, cover hosting costs, and
            keep it accessible to everyone who needs it.
          </p>
        </div>
      </details>

      {/* Donation Card */}
      <div className="max-w-md mx-auto px-6 mt-10">
        <div
          className="
            bg-white dark:bg-slate-900
            border border-slate-200 dark:border-slate-700
            rounded-2xl shadow
            p-6
            text-center
          "
        >
          <h3 className="text-lg font-semibold mb-4">Donate via UPI</h3>

          {/* UPI ID */}
          <div className="flex items-center justify-between gap-3 mb-4 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800">
            <span className="text-sm font-medium truncate">{UPI_ID}</span>
            <button
              onClick={handleCopy}
              className="
                flex items-center gap-1 text-sm
                text-primary-500 hover:text-primary-600
              "
            >
              {copied ? (
                <>
                  <CheckCircle className="h-4 w-4 " />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 " />
                  Copy
                </>
              )}
            </button>
          </div>

          {/* QR Code */}
          <div className="flex justify-center mb-4">
            {/* 🔁 Replace src with your actual QR image */}
            <img
              src="/madankumar200407.jpeg"
              alt="UPI QR Code"
              className="w-48 h-48 rounded-lg border border-slate-200 dark:border-slate-700"
            />
          </div>

          {/* Pay with UPI button */}

          <a
            href="upi://pay?pa=madankumar200407@oksbi&pn=Madan%20Sajjanar&am&cu=INR&tn"
            /* 🔁 replace href with UPI deep link */
            className="
              inline-flex items-center justify-center gap-2
              w-full mt-2
              rounded-xl px-4 py-3
              bg-primary-500 hover:bg-primary-600
              text-white font-semibold
              shadow
            "
          >
            <IndianRupee className="h-5 w-5" />
            Pay with UPI
          </a>

          {/* Helper text */}
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-3">
            Works with Google Pay, PhonePe, Paytm & all UPI apps
          </p>
        </div>
      </div>

      {/* Footer reassurance */}
      <div className="text-center text-sm text-slate-500 dark:text-slate-400 mt-8 pb-10">
        Even a small contribution makes a big difference 🙏
      </div>
    </div>
  )
}
