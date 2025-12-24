export const seedTransactions = [
  { id: "t1", date: "2025-12-02", type: "expense", category: "Groceries", amount: 4200, note: "Weekly groceries" },
  { id: "t2", date: "2025-12-03", type: "expense", category: "Transport", amount: 900, note: "Ride + fuel" },
  { id: "t3", date: "2025-12-05", type: "expense", category: "Bills", amount: 8000, note: "Electricity partial" },
  { id: "t4", date: "2025-12-07", type: "income", category: "Salary", amount: 180000, note: "Monthly salary" },
  { id: "t5", date: "2025-12-09", type: "expense", category: "Eating Out", amount: 2200, note: "Dinner" },
  { id: "t6", date: "2025-12-10", type: "expense", category: "Shopping", amount: 6500, note: "Clothes" },
  { id: "t7", date: "2025-12-12", type: "expense", category: "Health", amount: 1500, note: "Pharmacy" },
];

export const seedBills = [
  { id: "b1", name: "Rent", amount: 45000, dueDay: 5, category: "Housing", paid: true },
  { id: "b2", name: "Internet", amount: 4500, dueDay: 12, category: "Utilities", paid: false },
  { id: "b3", name: "Phone", amount: 2000, dueDay: 18, category: "Utilities", paid: false },
  { id: "b4", name: "Gym", amount: 3500, dueDay: 22, category: "Health", paid: true },
];

export const categories = [
  "Groceries",
  "Transport",
  "Bills",
  "Eating Out",
  "Shopping",
  "Health",
  "Entertainment",
  "Education",
  "Savings",
  "Other",
  "Salary",
];
