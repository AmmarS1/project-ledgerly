export function formatPKR(n) {
  const val = Number(n || 0);
  return val.toLocaleString("en-PK", { style: "currency", currency: "PKR", maximumFractionDigits: 0 });
}

export function clampAmount(v) {
  const num = Number(v);
  if (!Number.isFinite(num)) return 0;
  return Math.max(0, Math.round(num));
}
