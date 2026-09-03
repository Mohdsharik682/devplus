
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:4000/user/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        alert("Login successful");

        // User ko browser me save karna
        localStorage.setItem(
          "User",
          JSON.stringify(result.user)
        );

        console.log(result.user);

        // Login ke baad Dashboard par jaana
        navigate("/");
      } else {
        alert(result.message);
      }

    } catch (error) {
      console.log(error);
      alert("Server error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">

      <div className="w-full max-w-md bg-slate-900 border border-white/10 rounded-2xl p-8 shadow-xl">

        <h1 className="text-3xl font-bold text-white text-center">
          Welcome Back
        </h1>

        <p className="text-slate-400 text-center mt-2">
          Login to your DevPulse account
        </p>

        <form onSubmit={handleLogin}>

          <div className="mt-6">

            <label className="text-white">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="input w-full mt-2 bg-slate-800 text-white border-white/10"
              required
            />

          </div>

          <div className="mt-4">

            <label className="text-white">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="input w-full mt-2 bg-slate-800 text-white border-white/10"
              required
            />

          </div>

          <button
            type="submit"
            className="btn w-full mt-6 bg-indigo-600 hover:bg-indigo-500 border-none text-white"
          >
            Login
          </button>

        </form>

        <p className="text-center text-slate-400 mt-5">
          Don't have an account?

          <a
            href="/signup"
            className="text-indigo-400 ml-1"
          >
            Signup
          </a>

        </p>

      </div>

    </div>
  );
}

export default Login;
