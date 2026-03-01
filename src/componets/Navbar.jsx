import React, { useState } from "react";
import logo from "../assets/logo.png";
import { Menu, X } from "lucide-react";
import { motion } from "motion/react";

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  return (
    <div>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 w-full z-50 bg-slate-800  transition-all duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <div className="flex items-center space-x-1 group cursor-pointer">
              <div>
                <img src={logo} alt="Logo" className="w-8 h-8 mr-2" />
              </div>
              <span className="text-lg sm:text-lg  md:text-2xl  font-medium ">
                <span>Code </span>
                <span>Roshan</span>
              </span>
            </div>

            <div className="hidden md:flex flex items-center space-x-6 lg:space-x-3 ">
              <a
                href="#Features"
                onClick={() => setMobileMenu(false)}
                className="text-gray-200 font-medium text-sm hover:text-white lg:text-base"
              >
                Features
              </a>
              <a
                href="#Pricing"
                onClick={() => setMobileMenu(false)}
                className="text-gray-200 font-medium text-sm  hover:text-white lg:text-base"
              >
                Pricing
              </a>
              <a
                href="#Testimonals"
                onClick={() => setMobileMenu(false)}
                className="text-gray-200 font-medium text-sm  hover:text-white lg:text-base"
              >
                Testimonals
              </a>
            </div>
            {mobileMenu ? (
              <button
                className="p-2 md:hidden text-gray-300 hover:text-white"
                onClick={() => setMobileMenu(false)}
              >
                <X className="w-5 h-5 sm:w-5 sm:h-6" />
              </button>
            ) : (
              <button
                className="p-2 md:hidden text-gray-300 hover:text-white"
                onClick={() => setMobileMenu(true)}
              >
                <Menu className="w-5 h-5 sm:w-5 sm:h-6" />
              </button>
            )}
          </div>
        </div>

        {mobileMenu && (
          <div className="md:hidden bg-slate-500/95 backdrop-blur-lg ">
            <div className="px-4 py-3 sm:py-5 sm:space-y-5 space-y-4 ">
              <a
                href=""
                className="block text-gray-200 font-medium text-sm hover:text-white lg:text-base"
              >
                Features
              </a>
              <a
                href=""
                className=" block text-gray-200 font-medium text-sm  hover:text-white lg:text-base"
              >
                Pricing
              </a>
              <a
                href=""
                className=" block text-gray-200 font-medium text-sm  hover:text-white lg:text-base"
              >
                Testimonals
              </a>
            </div>
          </div>
        )}
      </motion.nav>
    </div>
  );
};

export default Navbar;
