import React from 'react'
import { NavLink } from "react-router-dom";

const Navbar=()=>{
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex gap-6 items-center">
      <NavLink to="/" className="hover:text-yellow-300">
        Home
      </NavLink>

      <NavLink to="/products" className="hover:text-yellow-300">
        Products
      </NavLink>
    </nav>
  );
}

export default Navbar;