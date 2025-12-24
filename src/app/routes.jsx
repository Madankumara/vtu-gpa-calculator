import SidebarLayout from "../layouts/SidebarLayout"

import CalculateSGPA from "../pages/CalculateSGPA"
import RecentCalculation from "../pages/RecentCalculation"
import MarksView from "../pages/MarksView"
import Donate from "../pages/Donate"
import FAQ from "../pages/FAQ"
import ResultLinks from "../pages/ResultLinks"
import NotFound from "../pages/NotFound"

export const routesConfig = [
  {
    path: "/",
    element: <SidebarLayout />,
    children: [
      { index: true, element: <CalculateSGPA /> },

      { path: "recent-calculations", element: <RecentCalculation /> },
      { path: "recent-calculations/:id", element: <MarksView /> },

      { path: "donate", element: <Donate /> },
      { path: "result-links", element: <ResultLinks /> },
      { path: "faq", element: <FAQ /> },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]
