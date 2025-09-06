import React from "react";
import logoImg from "../assets/logo.png"; // ✨ حطي صورة الشخص هنا

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-[#0B0C2A] text-white px-10 py-5 flex justify-between items-center z-50">
      {/* Logo */}
      <div className="flex items-center">
        <img 
          src={logoImg} 
          alt="Logo" 
          className="w-20 h-20 object-cover rounded-full" // ✨ هنا الحجم
        />
      </div>

      {/* Links */}
      <ul className="flex space-x-8 text-lg font-medium">
        <li className="hover:text-purple-400 cursor-pointer">About me</li>
        <li className="hover:text-purple-400 cursor-pointer">Skills&Tools</li>
        <li className="hover:text-purple-400 cursor-pointer">Experience</li>
        <li className="hover:text-purple-400 cursor-pointer">Projects</li>
      </ul>
    </nav>
  );
};

export default Navbar;
