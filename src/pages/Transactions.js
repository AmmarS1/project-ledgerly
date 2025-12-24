import React, { useEffect, useMemo, useState } from "react";
import Card from "../components/Card";
import Modal from "../components/Modal";
import TransactionForm from "../components/TransactionForm";
import FiltersBar from "../components/FiltersBar";
import EmptyState from "../components/EmptyState";
import { loadAppData, saveAppData } from "../utils/storage";
import { formatPKR } from "../utils/money";
import { isWithin, sumBy } from "../utils/stats";

export default function Transactions() {
  useEffect(() => {
    document.title = "Transactions - Ledgerly";
  }, []);

  const [data, setData] = useState(() => loadAppData());
  const [open, setOpen] = useState(false);
  const [filters, setFilters] = useState({ q: "", category: "All", from: "", to: "" });

  useEffect(() => saveAppData(data), [data]);

  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    return data.transactions
      .filter((t) => isWithin(t.date, filters.from, filters.to))
      .filter((t) => (filters.category === "All" ? true : t.category === filters.category))
      .filter((t) => {
        if (!q) return true;
        return (t.note || "").toLowerCase().includes(q) || t.category.toLowerCase().includes(q) || t.type.toLowerCase().includes(q);
      })
      .sort((a, b) => (a.date < b.date ? 1 : -1));
  }, [data.transactions, filters]);

  const totals = useMemo(() => {
    const income = sumBy(filtered.filter((t) => t.type === "income"), (t) => t.amount);
    const expense = sumBy(filtered.filter((t) => t.type === "expense"), (t) => t.amount);
    return { income, expense, net: income - expense };
  }, [filtered]);

  function addTx(tx) {
    setData((p) => ({ ...p, transactions: [tx, ...p.transactions] }));
    setOpen(false);
  }

  function delTx(id) {
    setData((p) => ({ ...p, transactions: p.transactions.filter((t) => t.id !== id) }));
  }

  return (
    <div className="page">
      <div className="pageHeader rowBetween">
        <div>
          <h1 className="h1">Transactions</h1>
          <p className="sub">Add income/expenses, filter history, and see aggregated totals.</p>
        </div>
        <button className="btn" onClick={() => setOpen(true)}>
          + Add Transaction
        </button>
      </div>

      <div className="grid3">
        <Card title="Income (filtered)" right={<span className="pill good">{formatPKR(totals.income)}</span>}>
          <div className="big">{formatPKR(totals.income)}</div>
        </Card>
        <Card title="Expenses (filtered)" right={<span className="pill bad">{formatPKR(totals.expense)}</span>}>
          <div className="big">{formatPKR(totals.expense)}</div>
        </Card>
        <Card title="Net (filtered)" right={<span className={"pill " + (totals.net >= 0 ? "good" : "bad")}>{formatPKR(totals.net)}</span>}>
          <div className="big">{formatPKR(totals.net)}</div>
        </Card>
      </div>

      <Card title="Filters" right={<span className="tinyNote">{filtered.length} items</span>}>
        <FiltersBar filters={filters} setFilters={setFilters} />
      </Card>

      <Card title="History">
        {filtered.length === 0 ? (
          <EmptyState title="No matches" desc="Try clearing filters or add a new transaction." />
        ) : (
          <div className="table">
            <div className="tr head">
              <div>Date</div>
              <div>Type</div>
              <div>Category</div>
              <div>Note</div>
              <div className="right">Amount</div>
              <div className="right">Action</div>
            </div>

            {filtered.map((t) => (
              <div className="tr" key={t.id}>
                <div className="mono">{t.date}</div>
                <div>
                  <span className={"chip " + (t.type === "income" ? "chipGood" : "chipBad")}>{t.type}</span>
                </div>
                <div>{t.category}</div>
                <div className="muted">{t.note || "—"}</div>
                <div className={"right " + (t.type === "income" ? "goodText" : "badText")}>
                  {t.type === "income" ? "+" : "-"} {formatPKR(t.amount)}
                </div>
                <div className="right">
                  <button className="btn btnDanger" onClick={() => delTx(t.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Modal open={open} title="Add transaction" onClose={() => setOpen(false)}>
        <TransactionForm onSubmit={addTx} />
      </Modal>
    </div>
  );
}
