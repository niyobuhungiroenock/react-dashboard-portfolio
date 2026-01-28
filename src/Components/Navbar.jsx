import { useAuth } from "../Context/AuthContext"

const Navbar = () => {
  const { logout } = useAuth()

  return (
    <div className="bg-white p-4 shadow flex justify-between">
      <h1 className="text-xl font-bold">Dashboard App</h1>
      <button
        onClick={logout}
        className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
      >
        Logout
      </button>
    </div>
  )
}

export default Navbar
