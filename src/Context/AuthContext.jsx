import { createContext, useState, useContext } from "react"

// Create Auth context
export const AuthContext = createContext(null)

// Provider for your app
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  )

  const login = (email) => {
    const fakeUser = { email }
    setUser(fakeUser)
    localStorage.setItem("user", JSON.stringify(fakeUser))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook for accessing Auth context
export const useAuth = () => useContext(AuthContext)
