import { seedBills, seedTransactions } from "../data/seed";

const KEY = "ledgerly:v1";

export function loadAppData() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      const initial = { transactions: seedTransactions, bills: seedBills };
      localStorage.setItem(KEY, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw);
  } catch {
    return { transactions: seedTransactions, bills: seedBills };
  }
}

export function saveAppData(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function resetAppData() {
  localStorage.removeItem(KEY);
}
