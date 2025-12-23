import "./App.css"
import { Outlet, Link } from "react-router-dom"
import {
  Link2Icon,
  Menu,
  X,
  Calculator,
  History,
  HandHeart,
  CircleQuestionMark,
} from "lucide-react"
import { useState } from "react"

export default function SidebarLayout() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div
        className={`fixed md:static z-40 h-full bg-gray-900 text-white w-64 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="flex flex-col h-full justify-between">
          <div>
            <div className="p-4 font-bold text-xl border-b border-gray-700 text-center">
              MENU
            </div>

            <div className="p-4 space-y-1.5">
              <Link
                to="/"
                className=" text-sm hover:text-white hover:bg-blue-400 bg-blue-900 flex justify-between rounded-md p-2"
                onClick={() => setIsOpen(!isOpen)}
              >
                SGPA Calculator <Calculator></Calculator>
              </Link>
              <Link
                to="/RecentCalculation"
                className=" text-sm hover:text-white hover:bg-blue-400 bg-blue-900 flex justify-between rounded-md p-2"
                onClick={() => setIsOpen(!isOpen)}
              >
                Recent Calculation <History></History>
              </Link>
              <Link
                to="/ResultLinks"
                className=" text-sm hover:text-white hover:bg-blue-400 bg-blue-900 flex justify-between rounded-md p-2"
                onClick={() => setIsOpen(!isOpen)}
              >
                All Results Links <Link2Icon />
              </Link>
              <Link
                to="/Donate"
                className=" text-sm hover:text-white hover:bg-blue-400 bg-blue-900 flex justify-between rounded-md p-2"
                onClick={() => setIsOpen(!isOpen)}
              >
                Donate<HandHeart></HandHeart>
              </Link>

              <Link
                to="/FAQ"
                className=" text-sm hover:text-white hover:bg-blue-400 bg-blue-900 flex justify-between rounded-md p-2"
                onClick={() => setIsOpen(!isOpen)}
              >
                FAQ <CircleQuestionMark />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Toggle Button  */}
      <button
        className="absolute top-4 left-4 z-50 md:hidden bg-gray-800 text-white p-2 rounded"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Main content */}
      <main className="flex-1 ml-0  bg-white overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}
