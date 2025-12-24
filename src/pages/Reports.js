import React, { useEffect, useMemo, useState } from "react";
import Card from "../components/Card";
import FiltersBar from "../components/FiltersBar";
import EmptyState from "../components/EmptyState";
import { loadAppData } from "../utils/storage";
import { formatPKR } from "../utils/money";
import { groupSum, isWithin, sumBy } from "../utils/stats";

import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export default function Reports() {
  useEffect(() => {
    document.title = "Reports - Ledgerly";
  }, []);

  const data = useMemo(() => loadAppData(), []);
  const [filters, setFilters] = useState({ q: "", category: "All", from: "", to: "" });

  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    return data.transactions
      .filter((t) => t.type === "expense")
      .filter((t) => isWithin(t.date, filters.from, filters.to))
      .filter((t) => (filters.category === "All" ? true : t.category === filters.category))
      .filter((t) => {
        if (!q) return true;
        return (t.note || "").toLowerCase().includes(q) || t.category.toLowerCase().includes(q);
      });
  }, [data.transactions, filters]);

  const total = useMemo(() => sumBy(filtered, (t) => t.amount), [filtered]);

  const bars = useMemo(() => {
    return groupSum(filtered, (t) => t.category, (t) => t.amount).sort((a, b) => b.value - a.value);
  }, [filtered]);

  return (
    <div className="page">
      <div className="pageHeader">
        <h1 className="h1">Reports</h1>
        <p className="sub">Filter expenses and visualize category totals.</p>
      </div>

      <Card title="Filters" right={<span className="pill">{formatPKR(total)} total</span>}>
        <FiltersBar filters={filters} setFilters={setFilters} />
      </Card>

      <Card title="Category totals">
        {bars.length === 0 ? (
          <EmptyState title="No report data" desc="Adjust filters or add more expense transactions." />
        ) : (
          <div className="chartWrap">
            <ResponsiveContainer width="100%" height={340}>
              <BarChart data={bars} margin={{ top: 10, right: 10, left: 0, bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-30} textAnchor="end" interval={0} height={80} />
                <YAxis tickFormatter={(v) => Math.round(v / 1000) + "k"} />
                <Tooltip formatter={(v) => formatPKR(v)} />
                <Bar dataKey="value" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </Card>
    </div>
  );
}
