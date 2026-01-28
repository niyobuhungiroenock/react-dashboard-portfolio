import { BrowserRouter, Routes, Route } from "react-router-dom"

import Dashboard from "./Pages/Dashboard"
import Users from "./Pages/Users"
import Orders from "./Pages/Orders"
import Analytics from "./Pages/Analytics"
import Settings from "./Pages/Settings"
import Login from "./Pages/Login"

import { AuthProvider } from "./Context/AuthContext"
import ProtectedRoute from "./Routes/ProtectedRoute"
import DashboardLayout from "./Layouts/DashboardLayout"

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* Public route */}
          <Route path="/login" element={<Login />} />

          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="users" element={<Users />} />
              <Route path="orders" element={<Orders />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          </Route>

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
