import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About us", href: "#" },
    { name: "Services", href: "#" },
    { name: "FAQ", href: "#" },
    { name: "Gift Center", href: "#" },
  ];

  return (
    <header className="absolute top-0 left-0 w-full z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img
              className="h-16 w-auto"
              src="../assets/logo.webp"
              alt="Wedix Logo"
            />
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:block">
            <nav className="flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="CTA text-white hover:text-LP500 transition duration-150 ease-in-out border-b-2 border-transparent hover:border-LP500 pb-1">
                  {link.name === "Home" ? (
                    <span className="border-b-2 border-LP500 pb-1">Home</span>
                  ) : (
                    link.name
                  )}
                </a>
              ))}
            </nav>
          </div>

          {/* Right-side actions */}
          <div className="hidden md:flex items-center space-x-6">
            <span className="P text-white">+94 00 000 0000</span>
            <span className="text-gray-500">|</span>
            <a href="#" className="CTA text-white hover:text-LP500 transition">
              Help Center
            </a>
            <a
              href="#"
              className="CTA bg-gradient-LP3 text-white px-6 py-2 rounded-full hover:opacity-90 transition">
              Sign In
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-LP950">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="CTA text-white hover:bg-LP800 block px-3 py-2 rounded-md">
                {link.name}
              </a>
            ))}
            <div className="pt-4 pb-3 border-t border-gray-700">
              <div className="flex flex-col items-start space-y-4 px-3">
                <span className="P text-white">+94 00 000 0000</span>
                <a
                  href="#"
                  className="CTA text-white hover:text-LP500 transition">
                  Help Center
                </a>
                <a
                  href="#"
                  className="CTA w-full text-center bg-gradient-LP3 text-white px-6 py-2 rounded-full hover:opacity-90 transition">
                  Sign In
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
