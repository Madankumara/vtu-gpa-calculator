import { useState } from "react"
import { Outlet, Link } from "react-router-dom"
import {
  Menu,
  X,
  Calculator,
  History,
  HandHeart,
  CircleQuestionMark,
  Link2Icon,
} from "lucide-react"

const NAV_ITEMS = [
  {
    label: "SGPA Calculator",
    path: "/",
    icon: Calculator,
  },
  {
    label: "Recent Calculations",
    path: "/recent-calculations",
    icon: History,
  },
  {
    label: "All Result Links",
    path: "/result-links",
    icon: Link2Icon,
  },
  {
    label: "Donate",
    path: "/donate",
    icon: HandHeart,
  },
  {
    label: "FAQ",
    path: "/faq",
    icon: CircleQuestionMark,
  },
]

export default function SidebarLayout() {
  const [isOpen, setIsOpen] = useState(false)

  const handleToggle = () => setIsOpen((prev) => !prev)
  const handleLinkClick = () => setIsOpen(false)

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside
        className={`fixed md:static z-40 h-full w-64 bg-gray-900 text-white transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="flex flex-col h-full">
          <header className="p-4 font-bold text-xl border-b border-gray-700 text-center">
            MENU
          </header>

          <nav className="p-4 space-y-1.5">
            {NAV_ITEMS.map(({ label, path, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                onClick={handleLinkClick}
                className="flex items-center justify-between rounded-md bg-blue-900 p-2 text-sm hover:bg-blue-400 hover:text-white transition-colors"
              >
                <span>{label}</span>
                <Icon size={18} />
              </Link>
            ))}
          </nav>
        </div>
      </aside>

      {/* Mobile toggle button */}
      <button
        onClick={handleToggle}
        aria-label="Toggle navigation menu"
        className="absolute top-4 left-4 z-50 rounded bg-gray-800 p-2 text-white md:hidden"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Main content */}
      <main className="flex-1 overflow-auto bg-white">
        <Outlet />
      </main>
    </div>
  )
}
