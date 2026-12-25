import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FileText, X, Menu } from "lucide-react";

const Navbar = () => {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Tools", path: "/tools" },
    { name: "AI Assistant", path: "/ai-assistant" },
  ];

  const [isOpen, setisOpen] = useState(false);

  return (
    <nav className="w-full border-b border-white/10 bg-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E5322D]">
              <FileText size={21} className="text-black" />
            </div>

            <span className="font-heading text-xl font-bold text-black">
              PDF Editor
            </span>
          </Link>

          {/* Navigation links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-lg font-medium transition-colors ${
                    isActive
                      ? "text-red-600"
                      : "text-black hover:text-green-500"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          <button
            className="md:hidden text-2xl "
            onClick={() => setisOpen(!isOpen)}
          >
            {isOpen ? (
              <X size={24}  />
            ) : (
              <Menu size={24}  />
            )}
          </button>
        </div>
        {isOpen && (
          <div
            className={`md:hidden flex flex-col gap-6 overflow-hidden transition-all duration-300 ease-in-out ${
              isOpen ? "max-h-60 opacity-100 py-4" : "max-h-0 opacity-0 py-0"
            }`}
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setisOpen(false)}
                className={({ isActive }) =>
                  `text-lg font-medium ${
                    isActive ? "text-red-500" : "text-gray-600"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
