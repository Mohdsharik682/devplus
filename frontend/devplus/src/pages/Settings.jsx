import React from "react";
import { useNavigate } from "react-router-dom";

function Settings() {
  const navigate = useNavigate();

  // Get logged-in user from localStorage
  const user = JSON.parse(localStorage.getItem("User")) || {};

  const handleLogout = () => {
    localStorage.removeItem("User");
    navigate("/");
  };

  return (
    <div className="max-w-4xl mx-auto">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Settings
        </h1>

        <p className="text-gray-500 mt-2">
          Manage your DevPulse account and preferences.
        </p>
      </div>


      {/* ================= PROFILE ================= */}
      <div className="card bg-base-200 shadow-md mb-6">
        <div className="card-body">

          <h2 className="card-title mb-4">
            Profile
          </h2>

          {/* User Information */}
          <div className="flex items-center gap-4 mb-6">

            {/* Avatar */}
           <div className="avatar placeholder">
           <div className="bg-primary text-primary-content w-16 h-16 rounded-full flex items-center justify-center">
           <span className="text-2xl font-bold">
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
        </span>
          </div>
         </div>


            {/* Name + Email */}
            <div>

              <h3 className="text-xl font-semibold">
                {user?.name || "User"}
              </h3>

              <p className="text-gray-500">
                {user?.email || "No email available"}
              </p>

            </div>

          </div>


          {/* Name and Email */}
          <div className="grid md:grid-cols-2 gap-4">

            {/* Full Name */}
            <div>

              <label className="label">
                <span className="label-text">
                  Full Name
                </span>
              </label>

              <input
                type="text"
                value={user?.name || ""}
                readOnly
                className="input input-bordered w-full"
              />

            </div>


            {/* Email */}
            <div>

              <label className="label">
                <span className="label-text">
                  Email
                </span>
              </label>

              <input
                type="email"
                value={user?.email || ""}
                readOnly
                className="input input-bordered w-full"
              />

            </div>

          </div>

        </div>
      </div>



      {/* ================= GITHUB ================= */}
      <div className="card bg-base-200 shadow-md mb-6">

        <div className="card-body">

          <h2 className="card-title">
            GitHub Connection
          </h2>

          <p className="text-gray-500">
            Connect your GitHub account to analyze your repositories.
          </p>


          {/* GitHub Status */}
          <div className="flex items-center justify-between mt-4 p-4 bg-base-100 rounded-lg">

            <div>

              <h3 className="font-semibold">
                GitHub Account
              </h3>

              <p className="text-sm text-gray-500">
                GitHub authentication is used to access your repositories.
              </p>

            </div>


            <div className="badge badge-success gap-2">
              Connected
            </div>

          </div>


          {/* Connect GitHub Button */}
          <button
            onClick={() => {
              window.location.href =
                "http://localhost:4000/user/github";
            }}
            className="btn btn-outline mt-4 w-fit"
          >
            Connect GitHub
          </button>

        </div>

      </div>



      {/* ================= PREFERENCES ================= */}
      <div className="card bg-base-200 shadow-md mb-6">

        <div className="card-body">

          <h2 className="card-title">
            Preferences
          </h2>


          <div className="flex items-center justify-between mt-4">

            <div>

              <h3 className="font-semibold">
                Theme
              </h3>

              <p className="text-sm text-gray-500">
                Change the appearance of DevPulse.
              </p>

            </div>


            {/* Theme Button */}
            <button
              onClick={() => {

                const currentTheme =
                  document.documentElement.getAttribute(
                    "data-theme"
                  );

                const newTheme =
                  currentTheme === "dark"
                    ? "light"
                    : "dark";

                document.documentElement.setAttribute(
                  "data-theme",
                  newTheme
                );

                localStorage.setItem(
                  "theme",
                  newTheme
                );

              }}
              className="btn btn-outline"
            >
              Toggle Theme
            </button>

          </div>

        </div>

      </div>



      {/* ================= ACCOUNT ================= */}
      <div className="card bg-base-200 shadow-md">

        <div className="card-body">

          <h2 className="card-title text-error">
            Account
          </h2>

          <p className="text-gray-500">
            Sign out from your DevPulse account.
          </p>


          {/* Logout */}
          <button
            onClick={handleLogout}
            className="btn btn-error w-fit mt-4"
          >
            Logout
          </button>

        </div>

      </div>

    </div>
  );
}

export default Settings;