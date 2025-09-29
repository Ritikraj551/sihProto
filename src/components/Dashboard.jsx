import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { motion } from "framer-motion";
import {
  UsersIcon,
  BellAlertIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";
import dummyData from "../data/dummyData";
import RiskMeter from "../components/Services/RiskMeter"; // 👈 Import Risk Meter

export default function Dashboard() {
  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold text-gray-900"
          >
            Dashboard Overview
          </motion.h1>

          {/* Filters */}
          <div className="mt-4 md:mt-0 flex flex-wrap gap-3">
            <select className="px-3 py-2 border rounded-lg text-sm text-gray-700">
              <option>All Districts</option>
              <option>Block A</option>
              <option>Block B</option>
              <option>Block C</option>
            </select>
            <input
              type="date"
              className="px-3 py-2 border rounded-lg text-sm text-gray-700"
            />
            <input
              type="search"
              placeholder="Search cases..."
              className="px-3 py-2 border rounded-lg text-sm text-gray-700"
            />
          </div>
        </div>

        {/* Risk Meter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-lg shadow p-6 mb-12"
        >
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Health Risk Meter
          </h2>
          <RiskMeter compact={false} /> {/* Full interactive mode */}
        </motion.div>

        {/* Top Stats */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-12">
          {[
            {
              title: "Active Users",
              value: "4,230",
              icon: UsersIcon,
              color: "text-emerald-600 bg-emerald-50",
            },
            {
              title: "Alerts Sent",
              value: "1,560",
              icon: BellAlertIcon,
              color: "text-yellow-600 bg-yellow-50",
            },
            {
              title: "Issues Resolved",
              value: "980",
              icon: ShieldCheckIcon,
              color: "text-blue-600 bg-blue-50",
            },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.2 }}
              className="bg-white rounded-lg shadow p-6 flex items-center"
            >
              <div
                className={`w-12 h-12 flex items-center justify-center rounded-full ${stat.color}`}
              >
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-500">{stat.title}</p>
                <p className="text-xl font-semibold text-gray-900">
                  {stat.value}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main Charts */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Line Chart */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-lg shadow p-6"
          >
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Weekly Health Cases
            </h2>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={dummyData.weeklyHealth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="day" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="cases"
                  stroke="#10B981"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-lg shadow p-6"
          >
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Disaster Reports
            </h2>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={dummyData.disasters}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="type" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip />
                <Bar dataKey="count" fill="#3B82F6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Secondary Section */}
        <div className="grid gap-8 lg:grid-cols-2 mt-10">
          {/* Notifications */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Recent Notifications
            </h2>
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="p-3 bg-gray-50 rounded-lg">
                🚨 Flood alert in Block B – Move to safe zones immediately.
              </li>
              <li className="p-3 bg-gray-50 rounded-lg">
                💉 Vaccination camp in Block A tomorrow, 9am.
              </li>
              <li className="p-3 bg-gray-50 rounded-lg">
                🌡️ High fever cases rising in Block C.
              </li>
            </ul>
          </div>

          {/* Symptoms */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Top Reported Symptoms
            </h2>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex justify-between">
                <span>Fever</span> <span className="font-semibold">230</span>
              </li>
              <li className="flex justify-between">
                <span>Cough</span> <span className="font-semibold">180</span>
              </li>
              <li className="flex justify-between">
                <span>Headache</span> <span className="font-semibold">140</span>
              </li>
              <li className="flex justify-between">
                <span>Stomach Pain</span>{" "}
                <span className="font-semibold">90</span>
              </li>
              <li className="flex justify-between">
                <span>Skin Rash</span> <span className="font-semibold">75</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
