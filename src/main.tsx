import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import App from "./App"
import "@neshan-maps-platform/react-openlayers/dist/style.css"
import "./index.scss"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
