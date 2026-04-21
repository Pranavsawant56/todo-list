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

        {/* Right Side: Sign-up Process */}
        {/*   <div className="flex items-center gap-4">
          <button className="text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
            Log in
          </button>
          <button className="px-6 py-2.5 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-lg shadow-indigo-200 dark:shadow-indigo-900/20 transition-all duration-300 hover:-translate-y-0.5 active:scale-95">
            Get Started Free
          </button>
        // </div>*/}

        <div className="">
          <button className="text-white text-sm font-bold bg-blue-400 p-2 rounded-lg hover:bg-blue-500 transition-colors">
            Signup
          </button>
        </div>
      </div> 
    </header>
  );
}