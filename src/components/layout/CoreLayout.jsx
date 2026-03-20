// ============================================================================
// 💎 Core4.AI – CoreLayout (FINAL FIXED VERSION)
// - Logo navigates to /merchant (Decision Hub)
// - No implicit dashboard redirect
// - Bottom Nav preserved
// ============================================================================

import React from "react";
import { NavLink } from "react-router-dom";
import MainNav from "../navigation/MainNav";

export default function CoreLayout({ children }) {
  return (
    <div className="min-h-screen w-full flex flex-col bg-[#F8F8FA] text-black">
      
      {/* ============================================================= */}
      {/* TOP BAR */}
      {/* ============================================================= */}
      <header
        className="
          h-16 flex items-center justify-between
          px-6 border-b
          bg-white
          border-gray-200
        "
      >
        {/* ✅ LOGO → Decision Hub (NOT dashboard) */}
        <NavLink
          to="/merchant"
          className="font-extrabold text-xl tracking-wide flex items-center gap-1"
        >
          <span className="text-purple-700">Core4</span>
          <span className="text-green-600">.AI</span>
        </NavLink>

        {/* Avatar placeholder */}
        <div className="w-9 h-9 rounded-full bg-purple-300" />
      </header>

      {/* ============================================================= */}
      {/* MAIN CONTENT */}
      {/* ============================================================= */}
      <main className="flex-1 px-4 py-4 pb-20 overflow-y-auto">
        {children}
      </main>

      {/* ============================================================= */}
      {/* BOTTOM NAV */}
      {/* ============================================================= */}
      <MainNav />
    </div>
  );
}
