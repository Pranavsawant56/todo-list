"use client";

import React from "react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-gray-800  backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 h-18 flex items-center justify-between">
        {/* Left Side: Logo */}

        <div className="">
          <span className=" text-2xl font-extrabold tracking-tighter text-white hover:text-blue-500 cursor-pointer hover:opacity-80 transition-opacity"  >
            Todos
          </span>
        </div>

        {/* Right Side: Signup Button */} 

        <div className="">
          <button className="text-white text-sm font-bold bg-blue-400 p-2 rounded-lg hover:bg-blue-500 transition-colors">
            Signup
          </button>
        </div>
      </div> 
    </header>
  );
}