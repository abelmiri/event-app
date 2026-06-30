import { QueryClientProvider } from "@tanstack/react-query"
import { BrowserRouter } from "react-router-dom"
import { queryClient } from "./config/queryClient"
import { AuthProvider } from "./contexts/AuthProvider"
import { ThemeProvider } from "./contexts/ThemeProvider"
import { AppRoutes } from "./routes/AppRoutes"

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  )
}
