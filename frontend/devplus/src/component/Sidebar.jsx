import React, { useState } from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* ================= MOBILE MENU BUTTON ================= */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="btn btn-square btn-ghost fixed top-4 left-4 z-50 md:hidden"
      >
        ☰
      </button>

      {/* ================= MOBILE OVERLAY ================= */}
      {isOpen && (
        <div
          onClick={closeMenu}
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
        ></div>
      )}

      {/* ================= SIDEBAR ================= */}
      <aside
        className={`
          fixed md:sticky
          top-0
          left-0
          z-50
          h-screen
          w-64
          bg-base-200
          border-r
          p-4

          transform
          transition-transform
          duration-300

          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >

        {/* Logo */}
        <div className="mb-8 px-3">
          <h1 className="text-2xl font-bold">
            DevPulse
          </h1>

          <p className="text-sm text-gray-500">
            Developer Dashboard
          </p>
        </div>


        {/* Navigation */}
        <ul className="menu w-full gap-2">

          <li>
            <Link
              to="/"
              onClick={closeMenu}
            >
               Dashboard
            </Link>
          </li>

          <li>
            <Link
              to="/repositories"
              onClick={closeMenu}
            >
              Repositories
            </Link>
          </li>

          <li>
            <Link
              to="/analysis"
              onClick={closeMenu}
            >
              Code Analysis
            </Link>
          </li>

          <li>
            <Link
              to="/insights"
              onClick={closeMenu}
            >
               AI Insights
            </Link>
          </li>

          <li>
            <Link
              to="/settings"
              onClick={closeMenu}
            >
               Settings
            </Link>
          </li>

        </ul>

      </aside>
    </>
  );
}

export default Sidebar;