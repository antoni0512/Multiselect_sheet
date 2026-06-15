import React from "react";
import { ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";

export const KPICard = ({
  label,
  value,
  suffix = "",
  delta,
  deltaSuffix = "",
  invert = false, // true means "lower is better" (e.g. failed tests)
  accent = null, // e.g. "#10B981" colored top bar
  testid,
}) => {
  const hasDelta = typeof delta === "number";
  let trend = "flat";
  if (hasDelta && delta !== 0) {
    const up = delta > 0;
    const good = invert ? !up : up;
    trend = good ? "good" : "bad";
  }
  const trendColor =
    trend === "good"
      ? "text-emerald-700 bg-emerald-50 border-emerald-200"
      : trend === "bad"
        ? "text-red-700 bg-red-50 border-red-200"
        : "text-gray-600 bg-gray-50 border-gray-200";
  const Arrow =
    trend === "flat" ? Minus : delta > 0 ? ArrowUpRight : ArrowDownRight;

  return (
    <div
      data-testid={testid}
      className="bg-white border border-gray-200 rounded-sm p-5 flex flex-col justify-between relative overflow-hidden hover-lift"
    >
      {accent && (
        <div
          className="absolute top-0 left-0 right-0 h-[3px]"
          style={{ backgroundColor: accent }}
        />
      )}
      <div className="text-[10.5px] uppercase tracking-[0.22em] text-gray-500 font-semibold mb-3">
        {label}
      </div>
      <div className="flex items-baseline gap-2">
        <div className="font-heading font-bold text-[34px] leading-none tracking-tight text-gray-900">
          {value}
        </div>
        {suffix && (
          <span className="text-sm text-gray-500 font-medium">{suffix}</span>
        )}
      </div>
      {hasDelta && (
        <div className="mt-3 flex items-center gap-2">
          <div
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-sm border text-[11px] font-semibold ${trendColor}`}
          >
            <Arrow className="w-3 h-3" strokeWidth={2.5} />
            {Math.abs(delta).toFixed(1)}
            {deltaSuffix}
          </div>
          <span className="text-[11px] text-gray-500">vs prev release</span>
        </div>
      )}
    </div>
  );
};
