import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    isActive
      ? "px-4 py-2 text-white bg-blue-600 rounded"
      : "px-4 py-2 text-gray-700 hover:bg-blue-100 rounded";

  return (
    <nav className="bg-gray-100 shadow p-4 flex gap-4">
      <NavLink to="/all" className={linkClass}>
        All Posts
      </NavLink>
      <NavLink to="/add" className={linkClass}>
        Add New
      </NavLink>
      <NavLink to="/preview" className={linkClass}>
        Preview
      </NavLink>
    </nav>
  );
}
