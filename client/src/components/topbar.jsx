import { FaUserCircle } from "react-icons/fa";

export default function Topbar() {
  return (
    <header className="h-16 bg-white shadow flex items-center justify-between px-6">
      <h2 className="text-xl font-semibold">
        Dashboard
      </h2>

      <div className="flex items-center gap-5">

        <div className="flex items-center gap-2 cursor-pointer">
          <FaUserCircle size={30} />
          <span>Admin</span>
        </div>
      </div>
    </header>
  );
}