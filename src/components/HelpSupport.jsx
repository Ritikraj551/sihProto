import { useState } from "react";
import { motion } from "framer-motion";
import {
  ChatBubbleLeftRightIcon,
  PhoneIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline";

const faqs = [
  {
    q: "How does Rakshak work on WhatsApp/SMS?",
    a: "You can chat with Rakshak on WhatsApp or SMS to get health advice, disaster safety steps, and verified information in your local language.",
  },
  {
    q: "Is Rakshak free to use?",
    a: "Yes, basic services are free. For advanced features like real-time alerts and NGO dashboards, premium plans are available.",
  },
  {
    q: "What kind of medical support does it give?",
    a: "Rakshak provides awareness, preventive care tips, vaccination schedules, and risk guidance. It is not a replacement for a doctor.",
  },
  {
    q: "Can I access Rakshak without internet?",
    a: "Yes. Rakshak also works via SMS, so even low-connectivity areas can benefit.",
  },
];

export default function HelpSupport() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold text-gray-900 text-center"
        >
          Help & Support
        </motion.h1>
        <p className="mt-2 text-center text-gray-600">
          We’re here to answer your questions and support you 24/7.
        </p>

        {/* FAQ Section */}
        <div className="mt-12">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-white rounded-lg shadow p-4 cursor-pointer"
                onClick={() => toggleFAQ(i)}
              >
                <div className="flex justify-between items-center">
                  <p className="font-medium text-gray-800">{faq.q}</p>
                  <span className="text-gray-500">
                    {openIndex === i ? "−" : "+"}
                  </span>
                </div>
                {openIndex === i && (
                  <p className="mt-2 text-gray-600 text-sm">{faq.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div className="mt-16 grid lg:grid-cols-2 gap-10">
          {/* Form */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Contact Support
            </h2>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
              <textarea
                rows="4"
                placeholder="Your Message"
                className="w-full border rounded-lg px-3 py-2 text-sm"
              ></textarea>
              <button
                type="submit"
                className="w-full py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Quick Links */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Quick Support
            </h2>
            <ul className="space-y-4 text-sm text-gray-700">
              <li className="flex items-center">
                <ChatBubbleLeftRightIcon className="w-5 h-5 text-emerald-600 mr-2" />
                Chat with Rakshak on WhatsApp (coming soon)
              </li>
              <li className="flex items-center">
                <PhoneIcon className="w-5 h-5 text-blue-600 mr-2" />
                Disaster Helpline: <span className="ml-1 font-medium">108</span>
              </li>
              <li className="flex items-center">
                <EnvelopeIcon className="w-5 h-5 text-yellow-600 mr-2" />
                Email us at:{" "}
                <span className="ml-1 font-medium">support@rakshak.ai</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
