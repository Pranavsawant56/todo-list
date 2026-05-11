"use client";

import React from "react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full glass border-b border-slate-200/50 dark:border-slate-800/50 transition-all duration-300">
      <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Left Side: Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <span className="text-white font-bold text-xl">T</span>
          </div>
          <span className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400">
            FlowTodo
          </span>
        </div>

        {/* Right Side: Navigation/Actions */}
        <div className="flex items-center gap-4">
          <button className="text-slate-600 dark:text-slate-400 font-medium hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors px-4 py-2">
            Login
          </button>
          <button className="bg-indigo-600 text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/20 transition-all active:scale-95">
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
}