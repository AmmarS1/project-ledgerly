import React, { useEffect, useMemo, useState } from "react";
import Card from "../components/Card";
import Modal from "../components/Modal";
import BillForm from "../components/BillForm";
import EmptyState from "../components/EmptyState";
import { loadAppData, saveAppData } from "../utils/storage";
import { formatPKR } from "../utils/money";
import { sumBy } from "../utils/stats";

export default function Bills() {
  useEffect(() => {
    document.title = "Bills - Ledgerly";
  }, []);

  const [data, setData] = useState(() => loadAppData());
  const [open, setOpen] = useState(false);

  useEffect(() => saveAppData(data), [data]);

  const totals = useMemo(() => {
    const total = sumBy(data.bills, (b) => b.amount);
    const due = sumBy(data.bills.filter((b) => !b.paid), (b) => b.amount);
    return { total, due };
  }, [data.bills]);

  function addBill(bill) {
    setData((p) => ({ ...p, bills: [bill, ...p.bills] }));
    setOpen(false);
  }

  function togglePaid(id) {
    setData((p) => ({
      ...p,
      bills: p.bills.map((b) => (b.id === id ? { ...b, paid: !b.paid } : b)),
    }));
  }

  function delBill(id) {
    setData((p) => ({ ...p, bills: p.bills.filter((b) => b.id !== id) }));
  }

  return (
    <div className="page">
      <div className="pageHeader rowBetween">
        <div>
          <h1 className="h1">Monthly Bills</h1>
          <p className="sub">Track recurring payments and what’s still due.</p>
        </div>
        <button className="btn" onClick={() => setOpen(true)}>
          + Add Bill
        </button>
      </div>

      <div className="grid2">
        <Card title="Total monthly bills" right={<span className="pill">{formatPKR(totals.total)}</span>}>
          <div className="big">{formatPKR(totals.total)}</div>
          <div className="muted">All recurring bills combined.</div>
        </Card>
        <Card title="Due (unpaid)" right={<span className="pill bad">{formatPKR(totals.due)}</span>}>
          <div className="big">{formatPKR(totals.due)}</div>
          <div className="muted">Bills not marked as paid.</div>
        </Card>
      </div>

      <Card title="Your bills">
        {data.bills.length === 0 ? (
          <EmptyState title="No bills yet" desc="Add recurring bills like rent, internet, or subscriptions." />
        ) : (
          <div className="table">
            <div className="tr head">
              <div>Name</div>
              <div>Category</div>
              <div>Due day</div>
              <div className="right">Amount</div>
              <div className="right">Status</div>
              <div className="right">Action</div>
            </div>

            {data.bills.map((b) => (
              <div className="tr" key={b.id}>
                <div>{b.name}</div>
                <div className="muted">{b.category}</div>
                <div className="mono">{String(b.dueDay).padStart(2, "0")}</div>
                <div className="right">{formatPKR(b.amount)}</div>
                <div className="right">
                  <button className={"btn " + (b.paid ? "btnGood" : "btnGhost")} onClick={() => togglePaid(b.id)}>
                    {b.paid ? "Paid" : "Unpaid"}
                  </button>
                </div>
                <div className="right">
                  <button className="btn btnDanger" onClick={() => delBill(b.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Modal open={open} title="Add monthly bill" onClose={() => setOpen(false)}>
        <BillForm onSubmit={addBill} />
      </Modal>
    </div>
  );
}
