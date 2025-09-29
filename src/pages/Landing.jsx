import { useState } from "react";
import { motion } from "framer-motion";
import {
  ChatBubbleLeftRightIcon,
  ShieldCheckIcon,
  GlobeAltIcon,
  BellAlertIcon,
  ChartBarIcon,
  UsersIcon,
  HeartIcon,
  ClipboardDocumentListIcon,
  BellAlertIcon as ReminderIcon,
  BuildingOffice2Icon,
  QuestionMarkCircleIcon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import RiskMeter from "../components/Services/RiskMeter";

// FAQ content
const faqItems = [
  {
    q: "Can Rakshak work without internet?",
    a: "Yes. Rakshak is designed for rural & semi-urban areas and works through SMS and WhatsApp, ensuring accessibility without internet.",
  },
  {
    q: "What is the Risk Meter?",
    a: "It’s an AI tool that analyzes your symptoms and guides whether it’s safe to self-manage or you should consult a doctor immediately.",
  },
  {
    q: "How does Disaster Support help?",
    a: "During floods, fires, or accidents, Rakshak provides location-based first-aid and safety instructions until help arrives.",
  },
  {
    q: "Who can partner with Rakshak?",
    a: "We collaborate with government health departments, NGOs, and CSR-funded initiatives for credibility and sustainability.",
  },
];

export default function Landing() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="text-center py-20 px-6 bg-gradient-to-b from-emerald-50 to-white">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-bold text-gray-900"
        >
          Protecting Lives, One Message at a Time
        </motion.h1>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Rakshak is a multilingual AI chatbot for health & disaster support,
          available instantly on WhatsApp and SMS — even without internet.
        </p>
        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg shadow flex items-center gap-2"
          >
            <ChatBubbleLeftRightIcon className="w-5 h-5" /> Start on WhatsApp
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow flex items-center gap-2"
          >
            <ShieldCheckIcon className="w-5 h-5" /> Use SMS
          </motion.button>
        </div>
      </section>

      {/* Risk Meter Preview Section */}
      <section className="py-16 px-6 bg-white">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">
          Check Your Health Risk
        </h2>
        <p className="text-center text-gray-600 max-w-xl mx-auto mb-8">
          Quickly see your current health risk. Click below to get a detailed
          assessment and guidance.
        </p>

        <div className="flex justify-center">
          <Link to="/dashboard" className="block">
            <div className="cursor-pointer hover:scale-105 transition-transform">
              <RiskMeter compact={true} />
              <p className="text-sm text-blue-600 mt-3 text-center">
                Click to view full Risk Assessment
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* Problem Section */}
      <section className="max-w-6xl mx-auto py-16 px-6 grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ x: -30, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            The Reality in Rural India
          </h2>
          <p className="text-gray-600 mb-3">
            Imagine you’re in a village. You have a fever, or suddenly there’s a
            flood nearby. You don’t have reliable internet, and a doctor isn’t
            easily available.
          </p>
          <p className="text-gray-600">
            What do people often do? They take random medicines. Many times, it
            makes the situation worse. Every day, lack of timely health
            awareness and poor disaster management create huge risks.
          </p>
        </motion.div>
        <motion.img
          src="/Disaster illustration.png"
          alt="Disaster illustration"
          className="w-72 mx-auto"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        />
      </section>

      {/* Solution Section */}
      <section className="bg-gray-100 py-16 px-6">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">
          Rakshak: The Trusted Companion
        </h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
          Rakshak guides people with verified information during sickness and
          crisis. It’s simple, multilingual, and works even without internet.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {[
            {
              title: "Symptom Guidance",
              desc: "Check symptoms and get safe first-aid advice.",
              icon: ClipboardDocumentListIcon,
              color: "text-blue-600",
            },
            {
              title: "Risk Meter",
              desc: "Guides if it’s safe to self-manage or escalate to a doctor.",
              icon: ChartBarIcon,
              color: "text-purple-600",
              link: "/dashboard", // 👈 clickable
            },
            {
              title: "Preventive Awareness",
              desc: "Educates on hygiene, nutrition, and preventive care.",
              icon: HeartIcon,
              color: "text-red-600",
            },
            {
              title: "Vaccination Reminders",
              desc: "Stay updated with immunization schedules.",
              icon: ReminderIcon,
              color: "text-green-600",
            },
            {
              title: "Disaster Support",
              desc: "Step-by-step safety guidance during floods, fires, and more.",
              icon: BellAlertIcon,
              color: "text-orange-600",
            },
            {
              title: "Nearby Facilities",
              desc: "Connects with verified government health facilities.",
              icon: BuildingOffice2Icon,
              color: "text-emerald-600",
            },
          ].map((f, i) => {
            const Card = (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="bg-white p-6 rounded-lg shadow flex flex-col items-center text-center hover:shadow-md transition"
              >
                <f.icon className={`w-10 h-10 mb-3 ${f.color}`} />
                <h3 className="font-semibold text-gray-800">{f.title}</h3>
                <p className="text-sm text-gray-600 mt-2">{f.desc}</p>
              </motion.div>
            );
            return f.link ? (
              <Link to={f.link} key={i} className="block">
                {Card}
              </Link>
            ) : (
              Card
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          How It Works
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              step: "1",
              title: "Send HELP",
              desc: "Start on WhatsApp or SMS by typing 'HELP'.",
              color: "bg-emerald-600 text-white",
            },
            {
              step: "2",
              title: "Choose Language",
              desc: "Get instant support in Hindi, English, or regional languages.",
              color: "bg-blue-600 text-white",
            },
            {
              step: "3",
              title: "Get Guidance",
              desc: "Receive health tips or disaster safety steps instantly.",
              color: "bg-purple-600 text-white",
            },
          ].map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className={`rounded-lg shadow p-6 text-center ${s.color}`}
            >
              <div className="text-2xl font-bold mb-2">{s.step}</div>
              <h3 className="font-semibold">{s.title}</h3>
              <p className="text-sm mt-2">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="bg-gray-50 py-16 px-6">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">
          What Makes Rakshak Powerful?
        </h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
          Rakshak is more than a chatbot — it’s a complete safety and health
          companion for rural and semi-urban India.
        </p>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {[
            {
              title: "WhatsApp + SMS Access",
              desc: "Reach Rakshak even without internet or smartphone apps.",
              icon: ChatBubbleLeftRightIcon,
              color: "text-emerald-600",
            },
            {
              title: "Multilingual Support",
              desc: "Guidance in Hindi, English, and local languages.",
              icon: GlobeAltIcon,
              color: "text-blue-600",
            },
            {
              title: "Risk Meter",
              desc: "Choose symptoms and get instant guidance.",
              icon: ChartBarIcon,
              color: "text-purple-600",
            },
            {
              title: "Disaster Support",
              desc: "Emergency steps during floods, fires, or cyclones.",
              icon: BellAlertIcon,
              color: "text-red-600",
            },
            {
              title: "Preventive Education",
              desc: "Daily awareness on hygiene, nutrition, and disease prevention.",
              icon: HeartIcon,
              color: "text-orange-600",
            },
            {
              title: "Vaccination Reminders",
              desc: "Track immunization schedules for your family.",
              icon: ReminderIcon,
              color: "text-green-600",
            },
          ].map((cap, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-lg shadow flex flex-col items-center text-center hover:shadow-md transition"
            >
              <cap.icon className={`w-10 h-10 mb-3 ${cap.color}`} />
              <h3 className="font-semibold text-gray-800">{cap.title}</h3>
              <p className="text-sm text-gray-600 mt-2">{cap.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Impact Section */}
      <section className="bg-white py-16 px-6">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">
          Our Impact
        </h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[
            {
              title: "Health Awareness",
              value: "3x",
              desc: "increase in preventive practices in pilot regions.",
              icon: UsersIcon,
              color: "text-emerald-600",
            },
            {
              title: "Reduced Self-Medication",
              value: "-50%",
              desc: "drop in harmful self-treatment cases.",
              icon: ShieldCheckIcon,
              color: "text-blue-600",
            },
            {
              title: "Faster Disaster Response",
              value: "2x",
              desc: "quicker community action during floods & fires.",
              icon: BellAlertIcon,
              color: "text-red-600",
            },
          ].map((impact, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-100 p-6 rounded-lg shadow flex flex-col items-center text-center"
            >
              <impact.icon className={`w-10 h-10 mb-3 ${impact.color}`} />
              <h3 className="text-2xl font-bold text-gray-900">
                {impact.value}
              </h3>
              <p className="font-semibold text-gray-700">{impact.title}</p>
              <p className="text-sm text-gray-600 mt-2">{impact.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Partners Section */}
      <section className="bg-gray-100 py-12">
        <h2 className="text-lg text-center font-medium text-gray-700 mb-6">
          Trusted by Leading Health Organizations
        </h2>
        <div className="flex flex-wrap justify-center gap-8">
          <a
            href="https://www.who.int"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-600"
          >
            WHO
          </a>
          <a
            href="https://www.mohfw.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-600"
          >
            MoHFW
          </a>
          <a
            href="https://www.unicef.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-600"
          >
            UNICEF
          </a>
          <a
            href="https://idsp.nic.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-600"
          >
            IDSP
          </a>
          <a
            href="https://ndma.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-600"
          >
            NDMA
          </a>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-5xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqItems.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white shadow rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="flex justify-between items-center w-full px-4 py-3 text-left"
              >
                <span className="font-medium text-gray-800">{faq.q}</span>
                <QuestionMarkCircleIcon className="w-5 h-5 text-gray-500" />
              </button>
              {openFaq === idx && (
                <div className="px-4 pb-3 text-gray-600">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="text-center py-16 px-6 bg-gradient-to-b from-white to-emerald-50">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Join Rakshak in Saving Lives
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-6">
          Rakshak isn’t just a chatbot — it’s a trusted companion guiding
          communities through sickness and crisis.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg shadow">
            Start on WhatsApp
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow">
            Use SMS
          </button>
        </div>
      </section>
    </div>
  );
}
