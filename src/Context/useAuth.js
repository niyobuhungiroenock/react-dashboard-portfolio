import { useContext } from "react"
import { AuthContext } from "./AuthContext"  // must match exact file name
export const useAuth = () => useContext(AuthContext)
