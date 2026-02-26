import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-12 py-5 bg-[#1a3d64]">
      <h2 className="text-xl md:text-2xl font-semibold">
        Media Search
      </h2>

      <div className="flex gap-6 mt-4 md:mt-0">
        <Link to="/" className="hover:text-blue-400">
          Search
        </Link>
        <Link to="/collection" className="hover:text-blue-400">
          Collection
        </Link>
      </div>
    </div>
  );
};

export default Navbar;