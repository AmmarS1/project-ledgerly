import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Card from "../components/Card";

const posts = [
  {
    slug: "50-30-20-rule",
    title: "The 50/30/20 rule, explained",
    tag: "Budgeting",
    minutes: 4,
    image:
      "https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "category-tracking",
    title: "Category tracking that actually works",
    tag: "Spending",
    minutes: 5,
    image:
      "https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "monthly-bills-checklist",
    title: "Bills checklist for a calmer month",
    tag: "Bills",
    minutes: 3,
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "reading-charts",
    title: "How to read your spending charts",
    tag: "Reports",
    minutes: 6,
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=80",
  },
];

export default function Blog() {
  useEffect(() => {
    document.title = "Blog – Ledgerly";
  }, []);

  return (
    <div className="page">
      <div className="pageHeader">
        <h1 className="h1">Insights</h1>
        <p className="sub">
          Short guides that explain the “why” behind good money habits.
        </p>
      </div>

      <Card title="Latest posts">
        <div className="blogGrid">
          {posts.map((p) => (
            <Link key={p.slug} className="blogCard" to={`/blog/${p.slug}`}>
              <div className="blogThumb">
                <img src={p.image} alt={p.title} />
              </div>

              <div className="blogCardTag">{p.tag}</div>
              <div className="blogCardTitle">{p.title}</div>
              <div className="blogCardMeta">{p.minutes} min read</div>
            </Link>
          ))}
        </div>
      </Card>
    </div>
  );
}
