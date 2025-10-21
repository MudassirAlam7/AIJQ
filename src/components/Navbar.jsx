import React from "react";
import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Left: Logo */}
        <div className="flex items-center space-x-2 cursor-pointer">
          <img
            src="https://allindiajamiatulquresh.org/wp-content/uploads/2022/09/Untitled-design-33.png"
            alt="Logo"
            className="h-10 w-10 rounded-full object-cover"
          />
          <span className="text-lg font-semibold text-blue-900">
            All India Jamatul Quresh
          </span>
        </div>

        {/* Center: Navigation Links */}
        <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
          <li>
            <a
              href="#home"
              className="hover:text-blue-700 transition duration-200"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="hover:text-blue-700 transition duration-200"
            >
              About Organisation
            </a>
          </li>
          <li>
            <a
              href="#services"
              className="hover:text-blue-700 transition duration-200"
            >
              Committee
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="hover:text-blue-700 transition duration-200"
            >
              Contact
            </a>
          </li>
          <li>
            <a
              href="#blog"
              className="hover:text-blue-900 transition duration-200"
            >
              Blog
            </a>
          </li>
        </ul>

        {/* Right: Animated Buttons */}
        <div className="hidden md:flex items-center space-x-3">
          <motion.button
            className="bg-blue-800 text-white px-4 py-2 rounded-full font-medium hover:cursor-pointer"
            whileHover={{
              scale: 1.1,
              boxShadow: "0 0 15px rgba(30, 64, 175, 0.6)",
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            Join Now
          </motion.button>

          <motion.button
            className="bg-red-700 text-white px-4 py-2 rounded-full font-medium hover : cursor-pointer"
            whileHover={{
              scale: 1.1,
              boxShadow: "0 0 15px rgba(185, 28, 28, 0.6)",
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            Subscribe
          </motion.button>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button className="text-blue-800 focus:outline-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-7 h-7"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
