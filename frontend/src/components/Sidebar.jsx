import ResultCard from "./ResultCard";
import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaLeaf,
  FaRobot,
  FaChartBar,
  FaInfoCircle
} from "react-icons/fa";

export default function Sidebar() {

  const menu = [
    { name: "Dashboard", icon: <FaHome />, path: "/" },
    { name: "Disease Detection", icon: <FaLeaf />, path: "/detect" },
    { name: "AI Assistant", icon: <FaRobot />, path: "/chat" },
    { name: "Performance", icon: <FaChartBar />, path: "/performance" },
    { name: "About", icon: <FaInfoCircle />, path: "/about" },
  ];

  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-green-900 text-white shadow-xl">

      <div className="text-center py-8 border-b border-green-700">

        <h1 className="text-2xl font-bold">
          🍃 AgriMitra AI
        </h1>

        <p className="text-sm mt-2 text-green-200">
          Mango Disease Detection
        </p>

      </div>

      <div className="mt-8">

        {menu.map((item) => (

          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 px-6 py-4 transition
              ${
                isActive
                  ? "bg-green-700"
                  : "hover:bg-green-800"
              }`
            }
          >
            {item.icon}
            {item.name}
          </NavLink>

        ))}

      </div>

    </div>
  );
}