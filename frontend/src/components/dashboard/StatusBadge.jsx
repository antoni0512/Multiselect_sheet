import React from "react";

const styles = {
  Pass: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Passed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Fail: "bg-red-50 text-red-700 border-red-200",
  Failed: "bg-red-50 text-red-700 border-red-200",
  Skip: "bg-amber-50 text-amber-700 border-amber-200",
  Skipped: "bg-amber-50 text-amber-700 border-amber-200",
  Blocked: "bg-slate-50 text-slate-700 border-slate-200",
  Open: "bg-red-50 text-red-700 border-red-200",
  "In Progress": "bg-blue-50 text-blue-700 border-blue-200",
  Resolved: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Critical: "bg-red-100 text-red-800 border-red-300",
  High: "bg-red-50 text-red-700 border-red-200",
  Medium: "bg-amber-50 text-amber-700 border-amber-200",
  Low: "bg-slate-50 text-slate-700 border-slate-200",
  P1: "bg-red-50 text-red-700 border-red-200",
  P2: "bg-amber-50 text-amber-700 border-amber-200",
  P3: "bg-slate-50 text-slate-700 border-slate-200",
  Breach: "bg-red-50 text-red-700 border-red-200",
  Warn: "bg-amber-50 text-amber-700 border-amber-200",
  OK: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Stable: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export const StatusBadge = ({ children, value }) => {
  const v = value || children;
  const cls = styles[v] || "bg-gray-50 text-gray-700 border-gray-200";
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-sm border text-[10.5px] font-semibold uppercase tracking-wider ${cls}`}
    >
      {children}
    </span>
  );
};
