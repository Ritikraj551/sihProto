import { Link } from "react-router-dom";
import { EnvelopeIcon, PhoneIcon } from "@heroicons/react/24/outline";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-12">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white">Rakshak</h2>
          <p className="mt-3 text-sm text-gray-400">
            Protecting lives, one message at a time. Health & disaster support
            through WhatsApp and SMS.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-emerald-400">
                Home
              </Link>
            </li>
            <li>
              <Link to="/premium" className="hover:text-emerald-400">
                Premium
              </Link>
            </li>
            <li>
              <Link to="/dashboard" className="hover:text-emerald-400">
                Dashboard
              </Link>
            </li>
            <li>
              <Link to="/help" className="hover:text-emerald-400">
                Help & Support
              </Link>
            </li>
            <li>
              <Link to="/auth" className="hover:text-emerald-400">
                Sign up / Log in
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact Us</h3>
          <p className="flex items-center gap-2 text-sm">
            <EnvelopeIcon className="w-5 h-5 text-emerald-400" />
            support@rakshak.org
          </p>
          <p className="flex items-center gap-2 text-sm mt-2">
            <PhoneIcon className="w-5 h-5 text-emerald-400" />
            +91 98765 43210
          </p>
          <div className="flex gap-4 mt-4 items-center">
            <a href="#" className="hover:opacity-75 transition-opacity">
              <img src="/instagram.svg" alt="Instagram" className="h-6 w-6" />
            </a>
            <a href="#" className="hover:opacity-75 transition-opacity">
              <img src="/twitter.svg" alt="Twitter" className="h-6 w-6" />
            </a>
            <a
              href="support@rakshak.org"
              className="hover:opacity-75 transition-opacity"
            >
              <img src="/email.svg" alt="Email" className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 text-center py-4 text-sm text-gray-500">
        © {new Date().getFullYear()} Rakshak. All rights reserved.
      </div>
    </footer>
  );
}
