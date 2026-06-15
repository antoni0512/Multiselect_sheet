import React from "react";

export const ChartTooltip = ({ active, payload, label, suffix = "" }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-gray-900 text-white rounded-sm px-3 py-2 shadow-xl border border-gray-800">
      {label !== undefined && (
        <div className="text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-1.5 font-mono">
          {label}
        </div>
      )}
      <div className="space-y-1">
        {payload.map((p, i) => (
          <div key={i} className="flex items-center gap-2 text-xs">
            <span
              className="w-2 h-2 rounded-sm inline-block"
              style={{ backgroundColor: p.color || p.fill }}
            />
            <span className="text-gray-300">{p.name}</span>
            <span className="ml-auto font-semibold text-white">
              {typeof p.value === "number" ? p.value.toLocaleString() : p.value}
              {suffix}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
