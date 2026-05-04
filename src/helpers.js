export function timeAgo(dateStr) {
  if (!dateStr) return "–";
  const d = new Date(dateStr);
  if (isNaN(d)) return dateStr;
  const sec = Math.floor((Date.now() - d) / 1000);
  if (sec < 60) return "just now";
  if (sec < 3600) return `${Math.floor(sec / 60)}m ago`;
  if (sec < 86400) return `${Math.floor(sec / 3600)}h ago`;
  return `${Math.floor(sec / 86400)}d ago`;
}

export function verdictClass(v) {
  if (!v) return "vu";
  const up = v.toString().toUpperCase();
  if (up === "FAKE" || up === "FALSE") return "vf";
  if (up === "REAL" || up === "TRUE") return "vt";
  return "vu";
}

export function verdictLabel(v) {
  if (!v) return "UNVERF.";
  const up = v.toString().toUpperCase();
  if (up === "FAKE" || up === "FALSE") return "FAKE";
  if (up === "REAL" || up === "TRUE") return "REAL";
  return "UNVERF.";
}

export function colorClass(v) {
  const lbl = verdictLabel(v);
  if (lbl === "FAKE") return "red";
  if (lbl === "REAL") return "grn";
  return "amb";
}
