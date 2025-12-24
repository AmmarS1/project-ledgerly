import React, { useEffect, useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import { loadAppData, resetAppData, saveAppData } from "../utils/storage";

const navItems = [
  { label: "Dashboard", to: "/" },
  { label: "Transactions", to: "/transactions" },
  { label: "Bills", to: "/bills" },
  { label: "Reports", to: "/reports" },
  { label: "Blogs", to: "/blog" },
  { label: "About", to: "/about" },
];

export default function Topbar() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000 * 30);
    return () => clearInterval(id);
  }, []);

  const niceDate = useMemo(
    () => now.toLocaleString("en-PK", { dateStyle: "medium" }),
    [now]
  );

  return (
    <header className="topbar">
      <div className="topbarLeft">
        <div className="topbarContext">
          <div className="topbarSub">Today: {niceDate}</div>
        </div>

        <nav className="topnav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `topnavLink ${isActive ? "active" : ""}`
              }
              end={item.to === "/"}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="topbarActions">
        <button
          className="btn btnGhost"
          onClick={() => {
            resetAppData();
            const data = loadAppData();
            saveAppData(data);
            window.location.reload();
          }}
          title="Restore demo data"
        >
          Reset Demo Data
        </button>
      </div>
    </header>
  );
}
