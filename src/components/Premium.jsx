import { motion } from "framer-motion"
import { CheckCircleIcon } from "@heroicons/react/24/solid"

const plans = [
  {
    name: "Free",
    price: "₹0",
    desc: "For individuals and small families who want basic support.",
    features: [
      "Basic health awareness alerts",
      "Chatbot access (limited responses)",
      "Disaster safety tips",
    ],
    button: "Start Free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "₹199 /month",
    desc: "For communities who want smarter health & disaster support.",
    features: [
      "Unlimited chatbot access",
      "Risk Meter guidance",
      "Custom notifications via WhatsApp/SMS",
      "Priority support",
    ],
    button: "Upgrade to Pro",
    highlighted: true,
  },
  {
    name: "NGO / CSR",
    price: "Custom",
    desc: "For NGOs & authorities to support large communities.",
    features: [
      "Dashboard for real-time monitoring",
      "Bulk notifications",
      "Outbreak & disaster data integration",
      "Dedicated support & collaboration",
    ],
    button: "Contact Us",
    highlighted: false,
  },
]

export default function Premium() {
  return (
    <div className="bg-gray-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-bold text-gray-900"
        >
          Choose Your Rakshak Plan
        </motion.h1>
        <p className="mt-4 text-base sm:text-lg text-gray-600">
          Flexible plans for individuals, communities, and NGOs.
        </p>
      </div>

      {/* Responsive Grid */}
      <div className="mt-16 grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {plans.map((plan, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.2 }}
            className={`flex flex-col justify-between rounded-2xl p-8 shadow-lg transition transform hover:scale-[1.02] ${
              plan.highlighted
                ? "bg-white border-2 border-emerald-600"
                : "bg-white border border-gray-200"
            }`}
          >
            <div>
              <h3 className="text-xl font-semibold text-gray-900">
                {plan.name}
              </h3>
              <p className="mt-2 text-gray-600 text-sm sm:text-base">
                {plan.desc}
              </p>
              <p className="mt-6 text-2xl sm:text-3xl font-bold text-emerald-600">
                {plan.price}
              </p>

              <ul className="mt-6 space-y-3 text-left">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircleIcon className="w-5 h-5 text-emerald-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-sm sm:text-base">
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <button
                className={`w-full py-3 rounded-lg font-medium shadow transition ${
                  plan.highlighted
                    ? "bg-emerald-600 text-white hover:bg-emerald-700"
                    : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                }`}
              >
                {plan.button}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
