import React from "react";
import { Link } from "react-router-dom";

import logo from "../assets/logo.png";

const blogLinks = [
  {
    title: "The 50/30/20 rule, explained",
    href: "/blog/50-30-20-rule",
    meta: "Budgeting • 4 min read",
  },
  {
    title: "Category tracking that actually works",
    href: "/blog/category-tracking",
    meta: "Spending • 5 min read",
  },
  {
    title: "Bills checklist for a calmer month",
    href: "/blog/monthly-bills-checklist",
    meta: "Bills • 3 min read",
  },
  {
    title: "How to read your spending charts",
    href: "/blog/reading-charts",
    meta: "Reports • 6 min read",
  },
];

const resources = [
  { label: "Personal finance basics", href: "https://www.investopedia.com/personal-finance-4427765" },
  { label: "Budgeting guide", href: "https://www.nerdwallet.com/article/finance/how-to-budget" },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      {/* Brand routes to Dashboard (/) */}
      <Link to="/" className="brand brandLink">
        <img src={logo} alt="Ledgerly logo" className="brandLogo" />
        <div>
          <div className="brandName">Ledgerly</div>
          <div className="brandTag">Expense Tracker</div>
        </div>
      </Link>

      <div className="sideSectionTitle">Insights</div>
      <div className="blogList">
        {blogLinks.map((b) => (
          // ✅ Internal routing (same tab, no reload)
          <Link key={b.href} to={b.href} className="blogItem">
            <div className="blogTitleRow">
              <div className="blogTitle">{b.title}</div>
              {/* remove the ↗ icon since it's not a new tab anymore */}
            </div>
            <div className="blogMeta">{b.meta}</div>
          </Link>
        ))}
      </div>

      <div className="sideSectionTitle" style={{ marginTop: 14 }}>
        Resources
      </div>
      <div className="blogList">
        {resources.map((r) => (
          // ✅ External links should remain <a>
          <a key={r.href} href={r.href} target="_blank" rel="noreferrer" className="blogItem">
            <div className="blogTitleRow">
              <div className="blogTitle">{r.label}</div>
              <div className="blogOpen" aria-hidden="true">
                ↗
              </div>
            </div>
            <div className="blogMeta">External link</div>
          </a>
        ))}
      </div>

      <div className="sidebarFooter">
        <div className="tinyNote">Local data • No backend</div>
      </div>
    </aside>
  );
}
