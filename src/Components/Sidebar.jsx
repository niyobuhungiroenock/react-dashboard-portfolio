import { NavLink } from "react-router-dom"

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    isActive ? "block p-2 bg-blue-600 rounded mb-2 text-white" : "block p-2 mb-2 text-gray-200 hover:bg-gray-700 rounded"

  return (
    <div className="w-64 bg-gray-800 text-white p-6">
      <h2 className="text-xl font-bold mb-4">Sidebar</h2>
      <nav>
        <NavLink to="/" className={linkClass} end>
          Dashboard
        </NavLink>
        <NavLink to="/users" className={linkClass}>
          Users
        </NavLink>
        <NavLink to="/orders" className={linkClass}>
          Orders
        </NavLink>
        <NavLink to="/analytics" className={linkClass}>
          Analytics
        </NavLink>
        <NavLink to="/settings" className={linkClass}>
          Settings
        </NavLink>
      </nav>
    </div>
  )
}

export default Sidebar
