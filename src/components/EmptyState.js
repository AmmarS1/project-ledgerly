import React from "react";

export default function EmptyState({ title, desc }) {
  return (
    <div className="empty">
      <div className="emptyTitle">{title}</div>
      <div className="emptyDesc">{desc}</div>
    </div>
  );
}
