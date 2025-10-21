import React, { useState } from "react";
import { motion } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); // track mobile menu

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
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

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
          <li><a href="#home" className="hover:text-blue-700 transition">Home</a></li>
          <li><a href="#about" className="hover:text-blue-700 transition">About Organisation</a></li>
          <li><a href="#services" className="hover:text-blue-700 transition">Committee</a></li>
          <li><a href="#contact" className="hover:text-blue-700 transition">Contact</a></li>
          <li><a href="#blog" className="hover:text-blue-700 transition">Blog</a></li>
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center space-x-3">
          <motion.button
            className="bg-blue-800 text-white px-4 py-2 rounded-full font-medium"
            whileHover={{ scale: 1.1, boxShadow: "0 0 15px rgba(30, 64, 175, 0.6)" }}
            whileTap={{ scale: 0.95 }}
          >
            Join Now
          </motion.button>
          <motion.button
            className="bg-red-700 text-white px-4 py-2 rounded-full font-medium"
            whileHover={{ scale: 1.1, boxShadow: "0 0 15px rgba(185, 28, 28, 0.6)" }}
            whileTap={{ scale: 0.95 }}
          >
            Subscribe
          </motion.button>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-blue-800 focus:outline-none">
            {isOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-7 h-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        className={`md:hidden bg-white shadow-md`}
        initial={{ height: 0, opacity: 0 }}
        animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <ul className="flex flex-col px-6 py-4 space-y-2">
          <li><a href="#home" className="hover:text-blue-700 transition" onClick={toggleMenu}>Home</a></li>
          <li><a href="#about" className="hover:text-blue-700 transition" onClick={toggleMenu}>About Organisation</a></li>
          <li><a href="#services" className="hover:text-blue-700 transition" onClick={toggleMenu}>Committee</a></li>
          <li><a href="#contact" className="hover:text-blue-700 transition" onClick={toggleMenu}>Contact</a></li>
          <li><a href="#blog" className="hover:text-blue-700 transition" onClick={toggleMenu}>Blog</a></li>
          <li>
            <button className="w-full bg-blue-800 text-white px-4 py-2 rounded-full font-medium mt-2">Join Now</button>
          </li>
          <li>
            <button className="w-full bg-red-700 text-white px-4 py-2 rounded-full font-medium mt-2">Subscribe</button>
          </li>
        </ul>
      </motion.div>
    </nav>
  );
};

export default Navbar;
