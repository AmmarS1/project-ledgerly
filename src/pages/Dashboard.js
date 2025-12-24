import React, { useEffect, useMemo, useState } from "react";
import Card from "../components/Card";
import EmptyState from "../components/EmptyState";
import { loadAppData, saveAppData } from "../utils/storage";
import { formatPKR } from "../utils/money";
import { groupSum, monthKey, sumBy } from "../utils/stats";

import {
  PieChart,
  Pie,
  ResponsiveContainer,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

export default function Dashboard() {
  useEffect(() => {
    document.title = "Home - Ledgerly";
  }, []);

  const [data, setData] = useState(() => loadAppData());

  useEffect(() => {
    saveAppData(data);
  }, [data]);

  // Prevent crashes if storage is empty/corrupt
  const tx = Array.isArray(data?.transactions) ? data.transactions : [];

  const thisMonth = useMemo(() => {
    const key = monthKey(new Date().toISOString().slice(0, 10));
    return tx.filter((t) => monthKey(t.date) === key);
  }, [tx]);

  const monthIncome = sumBy(
    thisMonth.filter((t) => t.type === "income"),
    (t) => t.amount
  );

  const monthExpense = sumBy(
    thisMonth.filter((t) => t.type === "expense"),
    (t) => t.amount
  );

  const net = monthIncome - monthExpense;

  const byCategory = useMemo(() => {
    const expenses = thisMonth.filter((t) => t.type === "expense");
    return groupSum(expenses, (t) => t.category, (t) => t.amount).sort(
      (a, b) => b.value - a.value
    );
  }, [thisMonth]);

  const byDay = useMemo(() => {
    const expenses = thisMonth.filter((t) => t.type === "expense");
    const map = new Map();

    for (const e of expenses) {
      map.set(e.date, (map.get(e.date) || 0) + e.amount);
    }

    return Array.from(map.entries())
      .map(([date, spent]) => ({ date: date.slice(8, 10), spent }))
      .sort((a, b) => Number(a.date) - Number(b.date));
  }, [thisMonth]);

  const recent = useMemo(() => {
    return [...tx].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6);
  }, [tx]);

  return (
    <div className="page">
      <div className="pageHeader">
        <h1 className="h1">Dashboard</h1>
        <p className="sub">Your financial snapshot for this month.</p>
      </div>

      <div className="grid3">
        <Card
          title="Income (this month)"
          right={
            <span className="pill good">+ {formatPKR(monthIncome)}</span>
          }
        >
          <div className="big">{formatPKR(monthIncome)}</div>
          <div className="muted">All income entries in the current month.</div>
        </Card>

        <Card
          title="Expenses (this month)"
          right={
            <span className="pill bad">- {formatPKR(monthExpense)}</span>
          }
        >
          <div className="big">{formatPKR(monthExpense)}</div>
          <div className="muted">All expense entries in the current month.</div>
        </Card>

        <Card
          title="Net (this month)"
          right={
            <span className={"pill " + (net >= 0 ? "good" : "bad")}>
              {formatPKR(net)}
            </span>
          }
        >
          <div className="big">{formatPKR(net)}</div>
          <div className="muted">Income minus expenses.</div>
        </Card>
      </div>

      <div className="grid2">
        <Card title="Expenses by category">
          {byCategory.length === 0 ? (
            <EmptyState
              title="No expenses yet"
              desc="Add some transactions to see category breakdown."
            />
          ) : (
            <div className="chartWrap">
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie
                    data={byCategory}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={60}
                    outerRadius={95}
                  />
                  <Tooltip formatter={(v) => formatPKR(v)} />
                </PieChart>
              </ResponsiveContainer>

              <div className="miniList">
                {byCategory.slice(0, 5).map((x) => (
                  <div key={x.name} className="miniRow">
                    <div className="miniLeft">{x.name}</div>
                    <div className="miniRight">{formatPKR(x.value)}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>

        <Card title="Spending trend (this month)">
          {byDay.length === 0 ? (
            <EmptyState
              title="No trend data"
              desc="Add expenses on different dates to see a trend line."
            />
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={byDay} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tickFormatter={(d) => String(d)} />
                <YAxis tickFormatter={(v) => Math.round(v / 1000) + "k"} />
                <Tooltip formatter={(v) => formatPKR(v)} />
                <Line type="monotone" dataKey="spent" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </Card>
      </div>

      <Card title="Recent activity">
        {recent.length === 0 ? (
          <EmptyState
            title="Nothing here yet"
            desc="Add a transaction and it will show up in your history."
          />
        ) : (
          <div className="table">
            <div className="tr head">
              <div>Date</div>
              <div>Category</div>
              <div>Note</div>
              <div className="right">Amount</div>
            </div>

            {recent.map((t) => (
              <div className="tr" key={t.id}>
                <div className="mono">{t.date}</div>
                <div>{t.category}</div>
                <div className="muted">{t.note || "—"}</div>
                <div className={"right " + (t.type === "income" ? "goodText" : "badText")}>
                  {t.type === "income" ? "+" : "-"} {formatPKR(t.amount)}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
