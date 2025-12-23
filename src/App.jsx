import { createBrowserRouter, RouterProvider } from "react-router-dom"

import SidebarLayout from "./SidebarLayout"

import NotFound from "./pages/NotFound"
import CalculateSGPA from "./pages/CalculateSGPA"
import RecentCalculation from "./pages/RecentCalculation"
import Donate from "./pages/Donate"
import FAQ from "./pages/FAQ"
import ResultLinks from "./pages/ResultLinks"
import MarksView from "./pages/MarksView"

const router = createBrowserRouter([
  {
    path: "/",
    element: <SidebarLayout />,
    children: [
      { index: true, element: <CalculateSGPA /> },
      { path: "RecentCalculation", element: <RecentCalculation /> },
      { path: "RecentCalculation/:id", element: <MarksView></MarksView> },
      { path: "Donate", element: <Donate /> },
      { path: "ResultLinks", element: <ResultLinks /> },
      { path: "FAQ", element: <FAQ /> },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
