import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Outlet } from "react-router-dom";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
    <header className="bg-[#0a1f44] text-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">

        
        <h1 className="text-xl font-bold">Admin Panel</h1>

      
        <div className="hidden md:flex items-center gap-4">
          <Link to="/">
  <button className="border border-white px-4 py-1 rounded hover:bg-white hover:text-[#0a1f44] transition">
    Login
  </button>
</Link>

          <Link to="/signup">
  <button className="bg-white text-[#0a1f44] px-4 py-1 rounded font-semibold hover:bg-gray-200 transition">
    Sign Up
  </button>
</Link>
        </div>

        {/* Mobile Menu Icon */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col items-center gap-3 pb-4">
          <button className="border border-white px-4 py-1 rounded w-32">
            Login
          </button>

          <button className="bg-white text-[#0a1f44] px-4 py-1 rounded w-32 font-semibold">
            Sign Up
          </button>
        </div>
      )}
    </header>
    <Outlet />
    </>
   
  );
}

export default Header;