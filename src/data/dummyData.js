export const dummyMessages = [
  {
    id: 1,
    from: "bot",
    text: "Namaste — main aapki sahayata ke liye hoon. Kaise madad kar sakta/ sakti hoon?",
  },
  { id: 2, from: "user", text: "Mujhe bukhar hai" },
];

export const dummyIncidents = [
  {
    id: 1,
    type: "Flood",
    location: "Block A",
    severity: "High",
    time: "2025-09-20",
  },
  {
    id: 2,
    type: "Health",
    location: "Block B",
    severity: "Medium",
    time: "2025-09-22",
  },
];

export const dummyAlerts = [
  {
    id: 1,
    title: "Dengue Advisory",
    message: "Wear mosquito nets. Report fevers.",
    read: false,
  },
  {
    id: 2,
    title: "Flood Watch",
    message: "River levels rising near Block A.",
    read: false,
  },
];

export const dummyAwareness = [
  {
    id: 1,
    title: "When to see a doctor for fever",
    content: "If fever > 102°F or lasts more than 3 days...",
  },
  {
    id: 2,
    title: "Importance of vaccination",
    content: "Vaccines protect children and elderly...",
  },
];

const dummyData = {
  weeklyHealth: [
    { day: "Mon", cases: 40 },
    { day: "Tue", cases: 35 },
    { day: "Wed", cases: 50 },
    { day: "Thu", cases: 30 },
    { day: "Fri", cases: 45 },
    { day: "Sat", cases: 60 },
    { day: "Sun", cases: 38 },
  ],
  disasters: [
    { type: "Floods", count: 120 },
    { type: "Fires", count: 80 },
    { type: "Accidents", count: 150 },
    { type: "Others", count: 40 },
  ],
  vaccineAwareness: [
    { region: "North", value: 400 },
    { region: "South", value: 300 },
    { region: "East", value: 250 },
    { region: "West", value: 200 },
  ],
};

export default dummyData;
