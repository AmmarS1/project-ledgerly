// src/pages/BlogPost.js
import React, { useEffect, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import Card from "../components/Card";

const content = {
  "50-30-20-rule": {
    title: "The 50/30/20 rule: a practical guide to budgeting without stress",
    hero:
      "https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&w=1600&q=80",
    sections: [
      {
        heading: "Why budgeting feels hard for most people",
        image:
          "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1400&q=80",
        body: [
          "Many people associate budgeting with restriction, spreadsheets, and constant guilt. Traditional budgets often fail because they demand too much precision and discipline from the very beginning.",
          "When every small expense must be tracked perfectly, most people give up after a few weeks. The problem isn’t lack of motivation — it’s that the system itself is too complex.",
          "The 50/30/20 rule replaces micromanagement with structure. Instead of tracking everything in detail, you focus on balance and direction.",
          "It’s budgeting for humans: simple categories, simple decisions, and a process you can actually keep doing.",
          "If a money system only works when life is perfect, it’s not a system — it’s a fantasy.",
        ],
      },
      {
        heading: "What exactly is the 50/30/20 rule?",
        image:
          "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1400&q=80",
        body: [
          "The 50/30/20 rule is a simple budgeting framework that divides your monthly income into three broad categories: needs, wants, and savings.",
          "Fifty percent goes toward needs (essentials). Thirty percent goes toward wants (lifestyle choices). Twenty percent goes toward savings and financial goals.",
          "Instead of asking “Can I afford this?”, you ask “Which bucket does this belong to?” That small shift makes budgeting feel far more manageable.",
          "You’re not trying to predict every expense. You’re building guardrails so your spending stays aligned with your life.",
          "Think of it like lanes on a road: you can move within them, but you don’t drift into chaos.",
        ],
      },
      {
        heading: "Understanding the 'needs' category (50%)",
        image:
          "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&w=1400&q=80",
        body: [
          "Needs are expenses that are difficult or impossible to avoid. These usually include rent, basic groceries, utilities, transport costs, insurance, and minimum debt payments.",
          "A common mistake is labeling comfort expenses as needs. Basic internet might be a need; a premium plan might be a want. This isn’t about judgment — it’s about clarity.",
          "If your needs are above 50%, it doesn’t mean you failed. It means fixed costs or income need attention, which is valuable information.",
          "Needs are the foundation. When they’re too high, you feel squeezed no matter how “disciplined” you try to be.",
          "The goal is to understand reality first — then decide what to adjust.",
        ],
      },
      {
        heading: "Understanding the 'wants' category (30%)",
        image:
          "https://images.unsplash.com/photo-1521747116042-5a810fda9664?auto=format&fit=crop&w=1400&q=80",
        body: [
          "Wants are non-essential expenses that make life enjoyable: eating out, shopping, entertainment, subscriptions, hobbies, travel, and “nice-to-have” upgrades.",
          "Wants aren’t automatically wasteful. In fact, removing all wants makes a budget unsustainable. A budget you can stick to beats a perfect budget you abandon.",
          "The 30% bucket allows guilt-free spending — as long as you keep it within bounds.",
          "If you feel deprived, you’ll rebel later. The wants category is the pressure valve that keeps the system stable.",
          "When your wants are planned, they stop feeling like “mistakes” and start feeling like choices.",
        ],
      },
      {
        heading: "Understanding the 'savings' category (20%)",
        image:
          "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1400&q=80",
        body: [
          "Savings include emergency funds, long-term investing, retirement contributions, and extra debt payments beyond the minimum.",
          "This bucket creates future flexibility. Even small, consistent contributions can matter a lot over time because of compounding.",
          "If 20% feels unrealistic, start smaller. The rule is a target, not a law. Progress matters more than perfection.",
          "Saving is how you buy future calm. It turns random surprises into manageable events.",
          "A small savings habit today often beats a “big plan” you never start.",
        ],
      },
      {
        heading: "Common mistakes when applying the rule",
        image:
          "https://images.unsplash.com/photo-1523952578875-e6bb18b26645?auto=format&fit=crop&w=1400&q=80",
        body: [
          "Mistake #1: forcing expenses into the wrong bucket just to “match the rule.” If something is a need, call it a need.",
          "Mistake #2: treating the percentages as rigid. Real life changes — income fluctuates, emergencies happen, bills move around.",
          "Mistake #3: not reviewing data. A budgeting framework only works if you check what happened and adjust.",
          "Mistake #4: making the budget a punishment. A budget is a tool for clarity, not a tool for shame.",
          "The rule works best when you treat it as navigation: check your position, then steer.",
        ],
      },
      {
        heading: "How Ledgerly helps you apply the 50/30/20 rule",
        image:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
        body: [
          "Ledgerly makes the rule practical by organizing transactions into categories and showing totals quickly.",
          "Use date filters to look at one month, then check your category totals and reports to estimate how your spending splits across needs/wants/savings.",
          "Instead of guessing whether you’re on track, you get feedback fast — which makes small course corrections easy.",
          "A budget that updates itself (as you log spending) stays alive. A budget you never check becomes a myth.",
          "The goal is simple: know what’s happening and make one better decision at a time.",
        ],
      },
      {
        heading: "Final thoughts: simplicity beats perfection",
        image:
          "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
        body: [
          "The 50/30/20 rule works because it respects how humans behave. It favors structure over control and awareness over guilt.",
          "Used consistently, it becomes less about budgeting and more about alignment — making sure your money supports your present life and future goals.",
          "Ledgerly is designed with that mindset: clear categories, readable insights, and tools that help you improve over time.",
          "If you only remember one thing: you don’t need a perfect plan — you need a plan you’ll keep using.",
          "Small steady improvements beat dramatic resets, every single time.",
        ],
      },
    ],
  },

  "reading-charts": {
    title: "How to read your spending charts (and actually use them)",
    hero:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1600&q=80",
    sections: [
      {
        heading: "Why charts matter more than raw transactions",
        image:
          "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1400&q=80",
        body: [
          "A list of transactions is accurate but exhausting. Your brain doesn’t naturally see patterns in a long list of numbers and dates.",
          "Charts compress information. They turn dozens of purchases into a small number of meaningful signals: what categories dominate, where spikes occur, and whether habits are changing over time.",
          "Charts aren’t a moral scorecard — they’re visibility. Visibility is the first step to control.",
          "If you can’t see the pattern, you’ll keep repeating it by accident.",
          "A good chart answers: “What changed?” and “What should I pay attention to?”",
        ],
      },
      {
        heading: "Reading category breakdowns without overthinking",
        image:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
        body: [
          "Category charts show where most of your money goes. The biggest slice is your biggest lever.",
          "Large categories aren’t automatically bad. Rent is often huge — that’s normal. The point is learning what’s normal for you.",
          "Look for surprise categories: the ones you didn’t expect to be so big. Those are usually the “silent budget eaters.”",
          "A useful habit: pick the top 1–2 categories and ask, “Is this intentional, and is it stable month to month?”",
          "If a category is rising slowly over time, that’s a habit forming — and habits are easier to fix early.",
        ],
      },
      {
        heading: "Spikes, outliers, and the story behind them",
        image:
          "https://images.unsplash.com/photo-1543286386-2e659306cd6c?auto=format&fit=crop&w=1400&q=80",
        body: [
          "A spike is a clue. It usually means a one-time event (repairs, travel, health) or a new recurring expense you forgot about.",
          "Don’t panic over one weird month. Real life is lumpy. The trick is learning which lumps repeat.",
          "Try this: when you see a spike, open the transactions for that period and label the cause in one sentence.",
          "The goal is not blame — it’s making future-you less surprised by past-you.",
          "Ledgerly helps by letting you zoom in with filters so you can connect the chart to real transactions.",
        ],
      },
      {
        heading: "Trends are more useful than snapshots",
        image:
          "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=80",
        body: [
          "Single-month charts can mislead you. A 3–6 month view shows what’s actually happening.",
          "Trends reveal whether you’re improving, drifting, or oscillating between extremes.",
          "If you want one practical rule: measure progress by the direction of your trend, not the perfection of a month.",
          "Small improvements compound. A 2% change repeated beats a 20% change that lasts one week.",
          "Charts are your feedback loop — and feedback loops are how humans actually change.",
        ],
      },
      {
        heading: "Turning insight into action (the part that matters)",
        image:
          "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1400&q=80",
        body: [
          "After reading your charts, you only need one next step. Not ten.",
          "Pick one category to nudge: reduce it slightly, cap it, or swap one habit inside it.",
          "Then check again next month. Did the trend respond? If yes, keep going. If no, adjust the lever.",
          "Ledgerly is most powerful when you treat it like a dashboard: glance, steer, repeat.",
          "The simplest plan is usually the one you’ll actually follow.",
        ],
      },
    ],
  },

  "category-tracking": {
    title: "Category tracking that actually works (without turning into accounting)",
    hero:
      "https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=1600&q=80",
    sections: [
      {
        heading: "Why most category systems fall apart",
        image:
          "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1400&q=80",
        body: [
          "Most people start with too many categories and too many rules.",
          "When categorizing becomes a daily chore, consistency dies first — and the whole system collapses soon after.",
          "A category system should reduce effort, not create it.",
          "If it feels like accounting homework, you won’t keep doing it — and that’s not a character flaw, that’s design failure.",
          "The best system is the one that survives normal weeks, not just motivated weeks.",
        ],
      },
      {
        heading: "The sweet spot: meaningful, not microscopic",
        image:
          "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
        body: [
          "Good categories answer real questions: “Where can I cut?” “What matters most?” “What is steadily growing?”",
          "Too-broad categories hide the truth. Too-specific categories bury the truth.",
          "Aim for categories that map to decisions: food, transport, bills, subscriptions, health, education, entertainment, savings.",
          "You can always add detail later — but starting simple helps you build the habit first.",
          "Clarity is the goal. Precision is optional.",
        ],
      },
      {
        heading: "How to categorize tricky expenses",
        image:
          "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80",
        body: [
          "Some expenses sit on the border: a café lunch could be food (need) or entertainment (want).",
          "Pick one rule and stick to it. Consistency matters more than “perfect truth.”",
          "If you’re using the 50/30/20 framework, you can tag categories as needs or wants and review the totals monthly.",
          "For mixed purchases (like a supermarket trip with snacks + essentials), don’t overthink it. Put it where it helps you make better decisions.",
          "Your categories are a mirror, not a legal document.",
        ],
      },
      {
        heading: "Monthly review: the secret ingredient",
        image:
          "https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&w=1400&q=80",
        body: [
          "Category tracking works when you review it. Without review, it’s just data storage.",
          "Once a month, look for: your biggest category, your fastest-growing category, and one surprise.",
          "Then set one small goal for the next month based on what you learned.",
          "Ledgerly makes this easier by keeping totals readable and letting you filter by time range.",
          "A 10-minute monthly review beats a 2-hour “reset” you do twice a year.",
        ],
      },
      {
        heading: "Making the system feel effortless with Ledgerly",
        image:
          "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1400&q=80",
        body: [
          "Ledgerly is built to keep categorization lightweight: add transactions, assign a category, and move on.",
          "Over time, the categories become a history of your priorities — and a map of where to improve.",
          "When your categories are stable, your charts become more meaningful too.",
          "The end game is not perfect categorization. The end game is better decisions with less stress.",
          "Tracking should feel like turning on a light, not pushing a boulder uphill.",
        ],
      },
    ],
  },

  "monthly-bills-checklist": {
    title: "Bills checklist for a calmer month",
    hero:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1600&q=80",
    sections: [
      {
        heading: "Why bills cause stress (even when you can afford them)",
        image:
          "https://images.unsplash.com/photo-1523952578875-e6bb18b26645?auto=format&fit=crop&w=1400&q=80",
        body: [
          "Bills aren’t usually stressful because they’re surprising — they’re stressful because they’re easy to forget.",
          "Uncertainty taxes your brain. You carry a mental list of “things I must remember,” and it quietly drains your energy.",
          "A checklist removes that load. When it’s written down, your brain stops treating it as an emergency.",
          "The goal is not to obsess over bills. The goal is to make them boring.",
          "Boring bills are a sign of a calm system working in the background.",
        ],
      },
      {
        heading: "Build a simple monthly checklist (that you’ll actually use)",
        image:
          "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80",
        body: [
          "Start with the obvious recurring bills: rent, utilities, internet, phone, subscriptions, insurance, and minimum debt payments.",
          "Add due dates (or approximate weeks) so you’re never surprised by timing.",
          "Then add one buffer item: “unexpected bill / irregular expense.” Life loves those.",
          "Your checklist should be short enough that you don’t avoid it.",
          "If it’s too long, you’ll procrastinate — so keep it simple and expandable.",
        ],
      },
      {
        heading: "Two habits that reduce late fees and stress",
        image:
          "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=80",
        body: [
          "Habit one: weekly glance. Once a week, check what’s due in the next 7 days.",
          "Habit two: monthly preview. At the start of the month, review the whole list once so you know what’s coming.",
          "That’s it. You don’t need daily tracking. You need regular visibility.",
          "When you see bills coming, you naturally spend a little more carefully — without forcing it.",
          "A calm money system is mostly just good timing and good awareness.",
        ],
      },
      {
        heading: "How Ledgerly helps keep bills under control",
        image:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
        body: [
          "Ledgerly helps you spot recurring expenses and track them over time.",
          "With filters, you can isolate a month and confirm whether your bills landed where you expected.",
          "This makes it easier to plan, avoid surprises, and catch “subscription creep” early.",
          "Bills don’t become calm because you ignore them. They become calm because you can see them clearly.",
          "The best financial peace is quiet confidence: you know what’s coming, and you’re ready.",
        ],
      },
      {
        heading: "Final thoughts: make bills boring",
        image:
          "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
        body: [
          "A bills checklist is not about control — it’s about reducing cognitive load.",
          "When bills are organized, you stop feeling chased by your own calendar.",
          "Start small, keep it simple, and review consistently.",
          "If your checklist survives a chaotic month, you’ve built a real system.",
          "And when your money system is calm, the rest of life gets a little easier too.",
        ],
      },
    ],
  },
};

export default function BlogPost() {
  const { slug } = useParams();
  const post = useMemo(() => content[slug], [slug]);

  useEffect(() => {
    document.title = post?.title ? `${post.title} – Ledgerly` : "Post – Ledgerly";
  }, [post]);

  if (!post) {
    return (
      <div className="page">
        <Card title="Post not found">
          <p className="p">This article doesn’t exist (or the slug is wrong).</p>
          <div style={{ marginTop: 12 }}>
            <Link to="/blog">← Back to Blog</Link>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="page">
      {/* Inline CSS so you don't have to hunt down a stylesheet.
          This reduces the image heights and crops nicely (no squish). */}
      <style>
        {`
          .blogHero img {
            width: 100%;
            height: 260px;
            object-fit: cover;
            border-radius: 12px;
            display: block;
          }

          .blogImage {
            width: 100%;
            height: 220px;
            object-fit: cover;
            border-radius: 12px;
            display: block;
            margin: 12px 0 14px;
          }

          @media (max-width: 600px) {
            .blogHero img { height: 200px; }
            .blogImage { height: 160px; }
          }
        `}
      </style>

      <div className="pageHeader">
        <h1 className="h1">{post.title}</h1>
        <p className="sub">Readable money insights, designed to be used.</p>
        <div style={{ marginTop: 8 }}>
          <Link to="/blog">← Back to Blog</Link>
        </div>
      </div>

      <Card title={post.title}>
        <div className="blogHero">
          <img src={post.hero} alt={post.title} />
        </div>

        <div className="blogContent">
          {post.sections.map((section, i) => (
            <div key={i} className="blogSection">
              <h2 className="blogHeading">{section.heading}</h2>
              <img src={section.image} alt={section.heading} className="blogImage" />
              {section.body.map((para, j) => (
                <p key={j} className="p blogParagraph">
                  {para}
                </p>
              ))}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
