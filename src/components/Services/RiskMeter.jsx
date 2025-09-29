import { useState } from "react";
import { motion } from "framer-motion";

// Dummy care center data
const CARE_CENTERS = [
  { name: "Community Health Center, Block A", contact: "+91-9876543210" },
  { name: "Primary Health Clinic, Block B", contact: "+91-9123456780" },
  { name: "District Hospital, Block C", contact: "+91-9988776655" },
];

// Gauge component
function RiskGauge({ level }) {
  const levels = { Low: 30, Medium: 60, High: 90 };
  const colors = {
    Low: "text-green-600",
    Medium: "text-yellow-500",
    High: "text-red-600",
  };
  const bgColors = {
    Low: "bg-green-100",
    Medium: "bg-yellow-100",
    High: "bg-red-100",
  };

  return (
    <div className="flex flex-col items-center mt-6">
      <motion.div
        initial={{ rotate: 0 }}
        animate={{ rotate: levels[level] }}
        transition={{ duration: 1 }}
        className="w-32 h-32 rounded-full border-8 border-gray-200 relative"
      >
        <div
          className={`absolute inset-0 flex items-center justify-center font-bold text-lg ${colors[level]}`}
        >
          {level} Risk
        </div>
      </motion.div>
      <div className={`mt-4 px-4 py-2 rounded-lg ${bgColors[level]} ${colors[level]} font-semibold`}>
        {level}
      </div>
    </div>
  );
}

const QUESTIONS = [
  { id: "gender", type: "choice", label: "What is your gender?", options: ["Male", "Female", "Other"] },
  { id: "age", type: "number", label: "Enter your age:", placeholder: "e.g. 32" },
  { id: "pregnancy", type: "choice", label: "Are you pregnant?", options: ["Yes", "No"], condition: (a) => a.gender === "Female" && a.age >= 12 && a.age <= 50 },
  { id: "temperature", type: "number", label: "Enter your body temperature (°C):", placeholder: "e.g. 37.5" },
  { id: "chronic", type: "multi", label: "Do you have any chronic conditions?", options: ["Diabetes", "Hypertension", "TB", "Asthma", "None"] },
  { id: "symptoms", type: "multi", label: "Are you experiencing any of these?", options: ["Chest pain", "Shortness of breath", "Persistent vomiting", "Severe dehydration"] },
];

export default function RiskMeter() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const q = QUESTIONS[step];

  function handleAnswer(value) {
    const updated = { ...answers, [q.id]: value };
    setAnswers(updated);

    // skip conditional questions
    let nextStep = step + 1;
    while (nextStep < QUESTIONS.length && QUESTIONS[nextStep].condition && !QUESTIONS[nextStep].condition(updated)) {
      nextStep++;
    }

    if (nextStep < QUESTIONS.length) {
      setStep(nextStep);
    } else {
      evaluateRisk(updated);
    }
  }

  function toggleMulti(option) {
    const current = answers[q.id] || [];
    const updated = current.includes(option)
      ? current.filter((o) => o !== option)
      : [...current, option];
    setAnswers((prev) => ({ ...prev, [q.id]: updated }));
  }

  function nextMulti() {
    handleAnswer(answers[q.id] || []);
  }

  function evaluateRisk(data) {
    let score = 0;

    // age factor
    if (data.age >= 60) score += 2;

    // fever
    const temp = parseFloat(data.temperature);
    if (temp >= 38) score += 2;
    else if (temp >= 37.5) score += 1;

    // pregnancy
    if (data.pregnancy === "Yes") score += 2;

    // chronic conditions
    if (data.chronic && data.chronic.length && !data.chronic.includes("None")) {
      score += data.chronic.length;
    }

    // severe symptoms
    if (data.symptoms && data.symptoms.length > 0) {
      score += data.symptoms.length * 2;
    }

    // risk result
    let level, advice, center;
    if (score <= 2) {
      level = "Low";
      advice = "Monitor at home, stay hydrated, and rest.";
    } else if (score <= 5) {
      level = "Medium";
      advice = "Consult a local health worker or clinic if symptoms persist.";
      center = CARE_CENTERS[0]; // show first dummy center
    } else {
      level = "High";
      advice = "Seek urgent medical care immediately.";
      center = CARE_CENTERS[Math.floor(Math.random() * CARE_CENTERS.length)];
    }

    setResult({ level, advice, center });
  }

  function restart() {
    setStep(0);
    setAnswers({});
    setResult(null);
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h3 className="font-semibold text-lg mb-4">Health Risk Assessment</h3>

      {!result ? (
        <div>
          <p className="text-gray-800 mb-4">{q.label}</p>

          {q.type === "choice" && (
            <div className="flex flex-col gap-3">
              {q.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleAnswer(opt)}
                  className="px-4 py-2 border rounded-lg hover:bg-gray-100"
                >
                  {opt}
                </button>
              ))}
            </div>
          )}

          {q.type === "number" && (
            <div className="flex flex-col gap-3">
              <input
                type="number"
                placeholder={q.placeholder}
                className="px-3 py-2 border rounded-lg"
                value={answers[q.id] || ""}
                onChange={(e) =>
                  setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                }
              />
              <button
                onClick={() => handleAnswer(answers[q.id])}
                className="px-4 py-2 bg-emerald-600 text-white rounded-lg"
              >
                Next
              </button>
            </div>
          )}

          {q.type === "multi" && (
            <div className="flex flex-col gap-3">
              {q.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => toggleMulti(opt)}
                  className={`px-4 py-2 border rounded-lg ${
                    answers[q.id]?.includes(opt)
                      ? "bg-emerald-50 border-emerald-300"
                      : "hover:bg-gray-100"
                  }`}
                >
                  {opt}
                </button>
              ))}
              <button
                onClick={nextMulti}
                className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-lg"
              >
                Next
              </button>
            </div>
          )}

          <p className="mt-4 text-sm text-gray-500">
            Question {step + 1} of {QUESTIONS.length}
          </p>
        </div>
      ) : (
        <div className="text-center">
          <RiskGauge level={result.level} />
          <p className="mt-6 text-gray-700">{result.advice}</p>

          {result.center && (
            <div className="mt-6 bg-gray-50 border rounded-lg p-4 text-left">
              <p className="font-semibold text-gray-800">Nearest Care Center:</p>
              <p className="text-gray-700">{result.center.name}</p>
              <p className="text-gray-600 text-sm">📞 {result.center.contact}</p>
            </div>
          )}

          <button
            onClick={restart}
            className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            Restart Assessment
          </button>
        </div>
      )}
    </div>
  );
}
