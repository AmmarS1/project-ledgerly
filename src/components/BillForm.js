import React, { useState } from "react";
import { clampAmount } from "../utils/money";

export default function BillForm({ onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    amount: 0,
    dueDay: 10,
    category: "Utilities",
    paid: false,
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
          dueDay: Math.max(1, Math.min(31, Number(form.dueDay) || 1)),
          id: "b_" + Math.random().toString(16).slice(2),
        };
        onSubmit(payload);
      }}
    >
      <label className="field span2">
        <div className="label">Bill name</div>
        <input value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="e.g. Rent" required />
      </label>

      <label className="field">
        <div className="label">Amount (PKR)</div>
        <input value={form.amount} onChange={(e) => update("amount", e.target.value)} type="number" min="0" />
      </label>

      <label className="field">
        <div className="label">Due day</div>
        <input value={form.dueDay} onChange={(e) => update("dueDay", e.target.value)} type="number" min="1" max="31" />
      </label>

      <label className="field span2">
        <div className="label">Category</div>
        <input value={form.category} onChange={(e) => update("category", e.target.value)} placeholder="Utilities" />
      </label>

      <div className="formActions span2">
        <button className="btn" type="submit">
          Add Bill
        </button>
      </div>
    </form>
  );
}
