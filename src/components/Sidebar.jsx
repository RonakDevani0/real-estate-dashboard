import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside
      className="
        hidden md:flex
        flex-col
        w-64
        bg-white
        border-r
      "
    >
      <div className="p-5 font-bold">
        NW-DEVELOPMENT
      </div>

      <nav className="flex flex-col gap-2 p-3">
        
        <NavLink
          to="/"
          className="p-2 rounded hover:bg-gray-100"
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/development"
          className="p-2 rounded hover:bg-gray-100"
        >
          Development
        </NavLink>

        <NavLink
          to="/workpackages"
          className="p-2 rounded hover:bg-gray-100"
        >
          Workpackages
        </NavLink>

        <NavLink
          to="/settings"
          className="p-2 rounded hover:bg-gray-100"
        >
          Settings
        </NavLink>

      </nav>
    </aside>
  );
}