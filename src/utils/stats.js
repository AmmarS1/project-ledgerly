export function sumBy(list, fn) {
  return list.reduce((acc, x) => acc + (fn(x) || 0), 0);
}

export function groupSum(list, keyFn, valFn) {
  const map = new Map();
  for (const item of list) {
    const k = keyFn(item);
    const v = valFn(item);
    map.set(k, (map.get(k) || 0) + (v || 0));
  }
  return Array.from(map.entries()).map(([name, value]) => ({ name, value }));
}

export function isWithin(dateStr, from, to) {
  const d = new Date(dateStr + "T00:00:00");
  const f = from ? new Date(from + "T00:00:00") : null;
  const t = to ? new Date(to + "T23:59:59") : null;
  if (f && d < f) return false;
  if (t && d > t) return false;
  return true;
}

export function monthKey(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
}
