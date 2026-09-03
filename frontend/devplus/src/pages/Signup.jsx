
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:4000/user/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        alert("Signup successful");

        setName("");
        setEmail("");
        setPassword("");

        // Signup ke baad Login page
        navigate("/login");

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
          Create Account
        </h1>

        <p className="text-slate-400 text-center mt-2">
          Create your DevPulse account
        </p>

        <form onSubmit={handleSignup}>

          <div className="mt-6">
            <label className="text-white">
              Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="input w-full mt-2 bg-slate-800 text-white border-white/10"
              required
            />
          </div>

          <div className="mt-4">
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
            Signup
          </button>

        </form>

        <p className="text-center text-slate-400 mt-5">
          Already have an account?

          <a
            href="/login"
            className="text-indigo-400 ml-1"
          >
            Login
          </a>
        </p>

      </div>

    </div>
  );
}

export default Signup;
