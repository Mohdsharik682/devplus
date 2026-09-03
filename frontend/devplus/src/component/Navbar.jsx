
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {

  const user = localStorage.getItem("User");

  return (
    <div className="navbar h-16 px-6 bg-slate-950/70 backdrop-blur-xl border-b border-white/10 shadow-lg">

      <div className="navbar-start">
        <Link className="text-2xl font-bold text-white tracking-wide" to="/">
          Dev<span className="text-indigo-400">Pulse</span>
        </Link>
      </div>

      <div className="navbar-end gap-2">

        {!user ? (
          <>
            <Link
              to="/login"
              className="btn btn-ghost text-white"
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="btn btn-ghost text-white"
            >
              Signup
            </Link>
          </>
        ) : (
          <button
            onClick={() => {
              localStorage.removeItem("User");
              window.location.href = "/login";
            }}
            className="btn btn-ghost text-white"
          >
            Logout
          </button>
        )}

        <a
            href="http://localhost:4000/user/github"
            className="btn bg-indigo-600 hover:bg-indigo-500 text-white border-none rounded-xl px-5 shadow-lg shadow-indigo-500/20 transition-all duration-200"
        >
         Connect GitHub
    </a>

      </div>

    </div>
  );
}

export default Navbar;