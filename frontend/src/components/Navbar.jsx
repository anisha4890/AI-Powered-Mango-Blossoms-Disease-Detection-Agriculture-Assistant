import { Link, useLocation } from "react-router-dom";
import Select from "react-select";
import { FaLeaf, FaSearch } from "react-icons/fa";

export default function Navbar() {
  const location = useLocation();

  const menu = [
    { name: "Home", path: "/" },
    { name: "Detection", path: "/detect" },
    { name: "AI Assistant", path: "/chat" },
    { name: "Performance", path: "/performance" },
    { name: "About", path: "/about" },
  ];

  const languages = [
    { value: "en", label: "English" },
    { value: "hi", label: "Hindi" },
    { value: "pa", label: "Punjabi" },
    { value: "ta", label: "Tamil" },
    { value: "te", label: "Telugu" },
    { value: "ml", label: "Malayalam" },
    { value: "kn", label: "Kannada" },
    { value: "mr", label: "Marathi" },
    { value: "gu", label: "Gujarati" },
    { value: "bn", label: "Bengali" },
    { value: "ur", label: "Urdu" },
    { value: "fr", label: "French" },
    { value: "de", label: "German" },
    { value: "es", label: "Spanish" },
    { value: "ru", label: "Russian" },
    { value: "ja", label: "Japanese" },
    { value: "zh", label: "Chinese" },
    { value: "ar", label: "Arabic" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b">

      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">

        {/* Logo */}

        <Link to="/" className="flex items-center gap-3">

          <div className="bg-green-700 p-3 rounded-xl">

            <FaLeaf className="text-white text-xl"/>

          </div>

          <div>

            <h1 className="font-bold text-2xl text-green-800">
              AgriMitra AI
            </h1>

            <p className="text-sm text-gray-500">
              Mango Blossoms Disease Detection
            </p>

          </div>

        </Link>

        {/* Menu */}

        <div className="hidden lg:flex items-center gap-8">

          {menu.map((item)=>(
            <Link
              key={item.path}
              to={item.path}
              className={`font-medium transition duration-300 ${
                location.pathname===item.path
                  ? "text-green-700"
                  : "text-gray-700 hover:text-green-700"
              }`}
            >
              {item.name}
            </Link>
          ))}

        </div>

        {/* Right Side */}

        <div className="flex items-center gap-4">

          {/* Search */}

          <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2">

            <FaSearch className="text-gray-500"/>

            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent outline-none ml-3 w-44"
            />

          </div>

          {/* Language */}

          <div className="w-48">

            <Select
              options={languages}
              defaultValue={languages[0]}
              isSearchable
            />

          </div>

        </div>

      </div>

    </nav>
  );
}