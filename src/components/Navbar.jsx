import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  translateTo,
  initTranslatePersistence,
} from "../utils/googleTranslate";

export default function Navbar() {
  const location = useLocation();
  const [lang, setLang] = useState(
    () => localStorage.getItem("rakshak_lang") || "en"
  );

  useEffect(() => {
    initTranslatePersistence();
  }, []);

  const handleLang = (e) => {
    const v = e.target.value;
    setLang(v);
    translateTo(v);
  };

  return (
    <nav className="fixed w-full top-0 z-50 bg-white shadow">
      <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <img
            src="/RakshakLogo.png"
            alt="Rakshak Logo"
            className="h-16 w-auto"
          />
          <span className="text-2xl font-bold text-emerald-600">Rakshak</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link
            to="/"
            className={`${
              location.pathname === "/"
                ? "text-emerald-600 font-semibold"
                : "text-gray-700"
            } hover:text-emerald-600`}
          >
            Home
          </Link>
          <Link
            to="/premium"
            className={`${
              location.pathname === "/premium"
                ? "text-emerald-600 font-semibold"
                : "text-gray-700"
            } hover:text-emerald-600`}
          >
            Premium
          </Link>
          <Link
            to="/dashboard"
            className={`${
              location.pathname === "/dashboard"
                ? "text-emerald-600 font-semibold"
                : "text-gray-700"
            } hover:text-emerald-600`}
          >
            Dashboard
          </Link>
          <Link
            to="/help"
            className={`${
              location.pathname === "/help"
                ? "text-emerald-600 font-semibold"
                : "text-gray-700"
            } hover:text-emerald-600`}
          >
            Help
          </Link>

          {/* Language Dropdown */}
          <select
            value={lang}
            onChange={handleLang}
            className="border border-gray-300 rounded-lg px-2 py-1 text-sm"
          >
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
            <option value="bn">বাংলা</option>
            <option value="or">ଓଡ଼ିଆ</option>
            <option value="mr">मराठी</option>
          </select>

          <Link
            to="/auth"
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-full shadow"
          >
            Sign up / Log in
          </Link>
        </div>
      </div>
    </nav>
  );
}
