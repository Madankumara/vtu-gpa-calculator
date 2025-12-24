import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { routesConfig } from "./routes"

const router = createBrowserRouter(routesConfig)

export default function App() {
  return <RouterProvider router={router} />
}
