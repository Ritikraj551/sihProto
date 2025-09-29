import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Auth() {
  const [tab, setTab] = useState("login");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6">
      {/* Logo */}
      <Link to="/" className="text-3xl font-bold text-emerald-600 mb-8">
        Rakshak
      </Link>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white shadow-lg rounded-xl w-full max-w-md p-8"
      >
        {/* Tabs */}
        <div className="flex justify-around mb-6 border-b">
          <button
            onClick={() => setTab("login")}
            className={`pb-2 w-1/2 ${
              tab === "login"
                ? "border-b-2 border-emerald-600 text-emerald-600 font-semibold"
                : "text-gray-600"
            }`}
          >
            Log in
          </button>
          <button
            onClick={() => setTab("signup")}
            className={`pb-2 w-1/2 ${
              tab === "signup"
                ? "border-b-2 border-emerald-600 text-emerald-600 font-semibold"
                : "text-gray-600"
            }`}
          >
            Sign up
          </button>
        </div>

        {/* Social Login */}
        <div className="space-y-3 mb-6">
          <button className="w-full border flex items-center justify-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-50">
            <img src="https://img.icons8.com/color/24/google-logo.png" alt="" />
            Continue with Google
          </button>
          <button className="w-full border flex items-center justify-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-50">
            <img src="https://img.icons8.com/ios-filled/24/github.png" alt="" />
            Continue with GitHub
          </button>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <div className="h-px flex-1 bg-gray-300"></div>
          <span className="text-sm text-gray-500">or</span>
          <div className="h-px flex-1 bg-gray-300"></div>
        </div>

        {/* Forms */}
        {tab === "login" ? (
          <form className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              className="w-full border rounded-lg px-3 py-2"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full border rounded-lg px-3 py-2"
            />
            <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg">
              Log in
            </button>
          </form>
        ) : (
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full border rounded-lg px-3 py-2"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full border rounded-lg px-3 py-2"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full border rounded-lg px-3 py-2"
            />
            <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg">
              Sign up
            </button>
          </form>
        )}
      </motion.div>

      {/* Footer Links */}
      <p className="mt-6 text-sm text-gray-500">
        By continuing, you agree to our{" "}
        <a href="#" className="text-emerald-600 hover:underline">
          Terms of Service
        </a>{" "}
        and{" "}
        <a href="#" className="text-emerald-600 hover:underline">
          Privacy Policy
        </a>
        .
      </p>
    </div>
  );
}
