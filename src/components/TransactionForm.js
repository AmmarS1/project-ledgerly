import React, { useMemo, useState } from "react";
import { categories } from "../data/seed";
import { clampAmount } from "../utils/money";

export default function TransactionForm({ onSubmit }) {
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const [form, setForm] = useState({
    date: today,
    type: "expense",
    category: "Groceries",
    amount: 0,
    note: "",
  });

  function update(k, v) {
    setForm((p) => ({ ...p, [k]: v }));
  }

  return (
    <form
      className="formGrid"
      onSubmit={(e) => {
        e.preventDefault();
        const payload = {
          ...form,
          amount: clampAmount(form.amount),
          id: "t_" + Math.random().toString(16).slice(2),
        };
        onSubmit(payload);
      }}
    >
      <label className="field">
        <div className="label">Date</div>
        <input value={form.date} onChange={(e) => update("date", e.target.value)} type="date" />
      </label>

      <label className="field">
        <div className="label">Type</div>
        <select value={form.type} onChange={(e) => update("type", e.target.value)}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </label>

      <label className="field">
        <div className="label">Category</div>
        <select value={form.category} onChange={(e) => update("category", e.target.value)}>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <div className="label">Amount (PKR)</div>
        <input value={form.amount} onChange={(e) => update("amount", e.target.value)} type="number" min="0" />
      </label>

      <label className="field span2">
        <div className="label">Note</div>
        <input value={form.note} onChange={(e) => update("note", e.target.value)} placeholder="Optional note…" />
      </label>

      <div className="formActions span2">
        <button className="btn" type="submit">
          Add Transaction
        </button>
      </div>
    </form>
  );
}
