import {
  FaFacebookF,
  FaTwitter,
  FaWhatsapp,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-brand-dark border-t border-gray-800 pt-12 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Motto */}
          <div className="col-span-1">
            <img
              className="h-16 w-auto mb-4"
              src="../assets/logo.webp"
              alt="Wedix Logo"
            />
            <p className="P text-gray-400">Let AI Lead You to Love.</p>
          </div>

          {/* Explore Links */}
          <div>
            <h4 className="H6 mb-4 text-white">Explore</h4>
            <ul>
              <li className="mb-2">
                <a
                  href="#"
                  className="P text-gray-400 hover:text-white transition">
                  Terms & Conditions
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="#"
                  className="P text-gray-400 hover:text-white transition">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Menu Links */}
          <div>
            <h4 className="H6 mb-4 text-white">Menu</h4>
            <ul>
              <li className="mb-2">
                <a
                  href="#"
                  className="P text-gray-400 hover:text-white transition">
                  Home
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="#"
                  className="P text-gray-400 hover:text-white transition">
                  About
                </a>
              </li>
            </ul>
          </div>

          {/* Address and Social */}
          <div>
            <h4 className="H6 mb-4 text-white">
              Address Line Lorem Ipsum Dolore Sit Amet
            </h4>
            <div className="flex space-x-2 mt-4">
              <a
                href="#"
                className="text-gray-400 hover:text-white p-3 border border-gray-600 rounded-full transition">
                <FaFacebookF />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white p-3 border border-gray-600 rounded-full transition">
                <FaTwitter />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white p-3 border border-gray-600 rounded-full transition">
                <FaWhatsapp />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white p-3 border border-gray-600 rounded-full transition">
                <FaInstagram />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white p-3 border border-gray-600 rounded-full transition">
                <FaYoutube />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-6 text-center">
          <p className="Small text-gray-500">
            &copy; 2025 By Wedix. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
