import { NavLink } from "react-router-dom";
import { FaHome, FaChalkboardTeacher } from "react-icons/fa";

const Sidebar = () => {
  return (
    <div className="w-64 h-screen bg-slate-900 text-white">
      <h1 className="text-2xl font-bold p-5">School</h1>

      <nav className="flex flex-col">
        <NavLink
          to="/dashboard"
          className="px-5 py-3 hover:bg-slate-700"
        >
          <FaHome className="inline mr-2" />
          Dashboard
        </NavLink>

        <NavLink
          to="/teachers"
          className="px-5 py-3 hover:bg-slate-700"
        >
          <FaChalkboardTeacher className="inline mr-2" />
          Teachers
        </NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;