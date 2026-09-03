import React from "react";

import { BrowserRouter, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./component/Navbar";
import Sidebar from "./component/sidebar";
import ProtectedRoute from "./component/ProtectedRoute";

// Pages
import Dashboard from "./pages/Dashboard";
import Repositories from "./pages/Repositories";
import RepositoryDetails from "./pages/RepositoryDetails";
import CodeAnalysis from "./pages/CodeAnalysis";
import AIInsights from "./pages/AIInsights";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  return (
    <BrowserRouter>

      {/* Navbar */}
      <Navbar />

      <div className="flex min-h-screen">

        {/* Sidebar */}
        <div className="flex min-h-screen">
          <Sidebar />

          <main className="flex-1 min-w-0 p-3 sm:p-4 md:p-6">
            <Routes>
              {/* routes */}
            </Routes>
          </main>
        </div>
        {/* Main Content */}
        <main className="flex-1 p-6">
          <Routes>

            {/* ================= DASHBOARD ================= */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            {/* ================= REPOSITORIES ================= */}
            <Route
              path="/repositories"
              element={
                <ProtectedRoute>
                  <Repositories />
                </ProtectedRoute>
              }
            />

            {/* ================= REPOSITORY DETAILS ================= */}
            <Route
              path="/repository/:id"
              element={
                <ProtectedRoute>
                  <RepositoryDetails />
                </ProtectedRoute>
              }
            />

            {/* ================= CODE ANALYSIS ================= */}

            {/* General Analysis page */}
            <Route
              path="/analysis"
              element={
                <ProtectedRoute>
                  <CodeAnalysis />
                </ProtectedRoute>
              }
            />

            {/* Analysis for particular repository */}
            <Route
              path="/analysis/:id"
              element={
                <ProtectedRoute>
                  <CodeAnalysis />
                </ProtectedRoute>
              }
            />

            {/* ================= AI INSIGHTS ================= */}

            {/* General AI Insights */}
            <Route
              path="/insights"
              element={
                <ProtectedRoute>
                  <AIInsights />
                </ProtectedRoute>
              }
            />

            {/* AI Insights for particular repository */}
            <Route
              path="/insights/:id"
              element={
                <ProtectedRoute>
                  <AIInsights />
                </ProtectedRoute>
              }
            />

            {/* ================= SETTINGS ================= */}
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              }
            />

            {/* ================= AUTH ================= */}

            <Route
              path="/login"
              element={<Login />}
            />

            <Route
              path="/signup"
              element={<Signup />}
            />

          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;