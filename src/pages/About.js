import React, { useEffect } from "react";
import Card from "../components/Card";
import logo from "../assets/logo.png";

function Illustration({ title = "Illustration" }) {
  return (
    <svg role="img" aria-label={title} viewBox="0 0 520 320" style={{ width: "100%", height: "auto" }}>
      <defs>
        <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="rgba(20,184,166,.35)" />
          <stop offset="1" stopColor="rgba(34,197,94,.22)" />
        </linearGradient>
      </defs>

      <rect
        x="16"
        y="16"
        width="488"
        height="288"
        rx="28"
        fill="rgba(255,255,255,.75)"
        stroke="rgba(2,6,23,.08)"
      />
      <rect x="38" y="44" width="210" height="16" rx="8" fill="rgba(2,6,23,.08)" />
      <rect x="38" y="72" width="160" height="12" rx="6" fill="rgba(2,6,23,.06)" />

      {/* Chart card */}
      <rect x="38" y="110" width="280" height="170" rx="18" fill="url(#g1)" stroke="rgba(2,6,23,.08)" />
      <rect x="60" y="135" width="65" height="120" rx="12" fill="rgba(255,255,255,.55)" />
      <rect x="140" y="160" width="65" height="95" rx="12" fill="rgba(255,255,255,.55)" />
      <rect x="220" y="145" width="65" height="110" rx="12" fill="rgba(255,255,255,.55)" />

      {/* Small side summary */}
      <rect
        x="336"
        y="110"
        width="146"
        height="56"
        rx="18"
        fill="rgba(255,255,255,.85)"
        stroke="rgba(2,6,23,.08)"
      />
      <circle cx="362" cy="138" r="10" fill="rgba(20,184,166,.85)" />
      <rect x="382" y="130" width="80" height="10" rx="5" fill="rgba(2,6,23,.10)" />

      <rect
        x="336"
        y="178"
        width="146"
        height="102"
        rx="18"
        fill="rgba(255,255,255,.85)"
        stroke="rgba(2,6,23,.08)"
      />
      <circle cx="362" cy="206" r="10" fill="rgba(34,197,94,.85)" />
      <rect x="382" y="198" width="80" height="10" rx="5" fill="rgba(2,6,23,.10)" />
      <circle cx="362" cy="242" r="10" fill="rgba(59,130,246,.75)" />
      <rect x="382" y="234" width="80" height="10" rx="5" fill="rgba(2,6,23,.10)" />
    </svg>
  );
}

function Stat({ label, value }) {
  return (
    <div className="stat">
      <div className="statValue">{value}</div>
      <div className="statLabel">{label}</div>
    </div>
  );
}

function Feature({ title, desc }) {
  return (
    <div className="feature">
      <div className="featureTitle">{title}</div>
      <div className="featureDesc">{desc}</div>
    </div>
  );
}

export default function About() {
  useEffect(() => {
    document.title = "About - Ledgerly";
  }, []);

  return (
    <div className="page about">
      {/* HERO */}
      <div className="aboutHero">
        <div className="aboutHeroLeft">
          <div className="aboutBadge">About Ledgerly</div>
          <h1 className="h1">A friendly way to understand your money</h1>
          <p className="sub aboutLead">
            Ledgerly is a clean expense tracker that helps you spot patterns, keep monthly bills under control, and make
            better decisions with simple charts and fast filtering.
          </p>

          <div className="aboutStats">
            <Stat label="Pages" value="5" />
            <Stat label="Charts" value="3+" />
            <Stat label="Offline-ready" value="Yes" />
            <Stat label="Storage" value="Local" />
          </div>

          <div className="aboutMiniCTA">
            <div className="aboutMiniCTATitle">Built for clarity</div>
            <div className="aboutMiniCTAText">
              No complicated setup, no login required — your data stays in your browser using{" "}
              <span className="mono">localStorage</span>.
            </div>
          </div>
        </div>

        <div className="aboutHeroRight">
          <div className="aboutMock">
            <div className="aboutMockTop">
              <img src={logo} alt="Ledgerly logo" className="aboutLogo" />
              <div>
                <div className="aboutMockTitle">Ledgerly</div>
                <div className="aboutMockSub">Expense Tracker</div>
              </div>
            </div>
            <Illustration title="Ledgerly product illustration" />
          </div>
        </div>
      </div>

      {/* STORY + PRINCIPLES */}
      <div className="grid2">
        <Card title="The idea">
          <p className="p">
            Most finance apps either feel too “accountant-y” or too “toy-ish”. Ledgerly aims for the middle: a
            professional interface that’s still easy to use. Add transactions, tag categories, review bills, and get
            instant summaries — that’s the loop.
          </p>
          <p className="p" style={{ marginTop: 10 }}>
            It’s designed like a real product: consistent layout, reusable components, charts, filters, and data
            aggregation.
          </p>
        </Card>

        <Card title="Design principles">
          <div className="featureGrid">
            <Feature title="Fast input" desc="Add transactions in seconds with sensible defaults and clean forms." />
            <Feature title="Readable insights" desc="Simple charts + category summaries show the “why” behind spending." />
            <Feature title="Trust & control" desc="Your data stays local. Reset demo data anytime." />
            <Feature title="Scales nicely" desc="Easy to extend with budgets, exports, or cloud sync later." />
          </div>
        </Card>
      </div>

      {/* WHAT'S INSIDE */}
      <Card title="What’s inside Ledgerly">
        <div className="aboutChecklist">
          <div className="checkItem">
            <span className="checkDot" />
            <div>
              <div className="checkTitle">Dashboard overview</div>
              <div className="checkDesc">Monthly income, expenses, net balance, recent activity, and quick charts.</div>
            </div>
          </div>

          <div className="checkItem">
            <span className="checkDot" />
            <div>
              <div className="checkTitle">Transactions with filters</div>
              <div className="checkDesc">
                Search by note/category, filter by date range, and see totals update instantly.
              </div>
            </div>
          </div>

          <div className="checkItem">
            <span className="checkDot" />
            <div>
              <div className="checkTitle">Monthly bills</div>
              <div className="checkDesc">Track recurring costs and mark paid/unpaid so “due” is always obvious.</div>
            </div>
          </div>

          <div className="checkItem">
            <span className="checkDot" />
            <div>
              <div className="checkTitle">Reports</div>
              <div className="checkDesc">Category aggregation into clean charts for quick decision-making.</div>
            </div>
          </div>
        </div>
      </Card>

      {/* ROADMAP */}
      <Card title="Roadmap ideas (optional upgrades)">
        <div className="roadmap">
          <div className="roadmapItem">
            <div className="roadmapTitle">Budgets per category</div>
            <div className="roadmapDesc">
              Set a monthly cap (e.g., Groceries 20k) and show progress bars + alerts.
            </div>
          </div>

          <div className="roadmapItem">
            <div className="roadmapTitle">Export / Import (CSV)</div>
            <div className="roadmapDesc">Download transactions or upload from a spreadsheet.</div>
          </div>

          <div className="roadmapItem">
            <div className="roadmapTitle">Cloud sync</div>
            <div className="roadmapDesc">Sign in and sync across devices (Firebase or Supabase).</div>
          </div>

          <div className="roadmapItem">
            <div className="roadmapTitle">Budgets + bills engine</div>
            <div className="roadmapDesc">Auto-create monthly bill transactions &amp; show expected vs actual.</div>
          </div>
        </div>
      </Card>

      <div className="aboutFooterNote">
        <span className="mono">Ledgerly</span> is a demo-style project built to look and behave like a professional
        finance tracker.
      </div>
    </div>
  );
}
