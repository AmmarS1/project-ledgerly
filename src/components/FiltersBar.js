import React from "react";
import { categories } from "../data/seed";

export default function FiltersBar({ filters, setFilters, showCategory = true }) {
  return (
    <div className="filters">
      <input
        className="input"
        placeholder="Search note/category…"
        value={filters.q}
        onChange={(e) => setFilters((p) => ({ ...p, q: e.target.value }))}
      />

      {showCategory && (
        <select
          className="input"
          value={filters.category}
          onChange={(e) => setFilters((p) => ({ ...p, category: e.target.value }))}
        >
          <option value="All">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      )}

      <input
        className="input"
        type="date"
        value={filters.from}
        onChange={(e) => setFilters((p) => ({ ...p, from: e.target.value }))}
        title="From date"
      />
      <input
        className="input"
        type="date"
        value={filters.to}
        onChange={(e) => setFilters((p) => ({ ...p, to: e.target.value }))}
        title="To date"
      />

      <button className="btn btnGhost" onClick={() => setFilters({ q: "", category: "All", from: "", to: "" })}>
        Clear
      </button>
    </div>
  );
}
