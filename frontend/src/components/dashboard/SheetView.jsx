import React, { useMemo, useState } from "react";
import { Search, Download, FileSpreadsheet } from "lucide-react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { StatusBadge } from "./StatusBadge";

const toneTextClass = {
  pass: "text-emerald-700 font-semibold",
  fail: "text-red-700 font-semibold",
  skip: "text-amber-700 font-semibold",
};

const isBadgeValue = (v) => {
  if (typeof v !== "string") return false;
  return [
    "Pass", "Passed", "Fail", "Failed", "Skip", "Skipped",
    "Blocked", "Critical", "High", "Medium", "Low",
    "Open", "In Progress", "Resolved",
    "P1", "P2", "P3",
    "OK", "Warn", "Breach", "Stable", "Watch", "Risk",
    "ERROR", "WARN", "INFO",
    "Production", "Pre-Prod", "Staging", "QA", "Dev",
  ].includes(v);
};

export const SheetView = ({ sheet }) => {
  const [query, setQuery] = useState("");

  const rows = useMemo(() => {
    if (!query.trim()) return sheet.rows;
    const q = query.toLowerCase();
    return sheet.rows.filter((r) =>
      sheet.columns.some((c) => String(r[c.key] ?? "").toLowerCase().includes(q))
    );
  }, [sheet, query]);

  const handleExport = () => {
    const headers = sheet.columns.map((c) => c.header).join(",");
    const lines = rows.map((r) =>
      sheet.columns
        .map((c) => {
          const v = String(r[c.key] ?? "");
          return v.includes(",") || v.includes('"') ? `"${v.replace(/"/g, '""')}"` : v;
        })
        .join(",")
    );
    const csv = [headers, ...lines].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${sheet.id}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success(`Exported ${sheet.label}`, {
      description: `${rows.length} rows downloaded as CSV.`,
    });
  };

  return (
    <section data-testid={`sheet-view-${sheet.id}`} className="fade-up">
      {/* Header */}
      <header className="flex items-end justify-between gap-6 mb-6 pb-6 border-b border-gray-200">
        <div>
          <div className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.24em] text-[#002FA7] font-semibold mb-2">
            <FileSpreadsheet className="w-3.5 h-3.5" />
            Sheet · {sheet.id}
          </div>
          <h1 className="font-heading font-bold text-[32px] leading-tight tracking-tight text-gray-900">
            {sheet.label}
          </h1>
          {sheet.description && (
            <p className="text-sm text-gray-600 mt-2 max-w-2xl">{sheet.description}</p>
          )}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <Input
              data-testid="sheet-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search this sheet…"
              className="pl-9 w-[280px] h-9 rounded-sm border-gray-200 bg-gray-50 focus-visible:bg-white text-sm"
            />
          </div>
          <Button
            onClick={handleExport}
            data-testid="export-csv-btn"
            className="h-9 rounded-sm bg-[#002FA7] hover:bg-[#002380] text-white text-sm font-medium gap-2"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </Button>
        </div>
      </header>

      {/* Row count strip */}
      <div className="flex items-center justify-between mb-4 text-xs text-gray-500">
        <div>
          Showing <span className="font-mono font-semibold text-gray-900">{rows.length}</span>
          {" "}of{" "}
          <span className="font-mono font-semibold text-gray-900">{sheet.rows.length}</span> rows
          · <span className="font-mono font-semibold text-gray-900">{sheet.columns.length}</span> columns
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-4 py-3 text-left text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold w-12 sticky left-0 bg-gray-50 z-10">
                  #
                </th>
                {sheet.columns.map((c) => (
                  <th
                    key={c.key}
                    className={`px-4 py-3 text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold whitespace-nowrap ${
                      c.align === "right" ? "text-right" : "text-left"
                    }`}
                  >
                    {c.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 && (
                <tr>
                  <td
                    colSpan={sheet.columns.length + 1}
                    className="px-4 py-16 text-center text-sm text-gray-500"
                  >
                    No rows match <span className="font-mono font-semibold text-gray-900">"{query}"</span>
                  </td>
                </tr>
              )}
              {rows.map((row, i) => (
                <tr
                  key={i}
                  className="border-b border-gray-100 last:border-0 hover:bg-gray-50/80 transition-colors"
                >
                  <td className="px-4 py-3 text-xs text-gray-400 font-mono sticky left-0 bg-white group-hover:bg-gray-50/80 z-10">
                    {String(i + 1).padStart(2, "0")}
                  </td>
                  {sheet.columns.map((c) => {
                    const v = row[c.key];
                    const align = c.align === "right" ? "text-right" : "text-left";
                    const mono = c.mono ? "font-mono text-[12.5px]" : "";

                    if (isBadgeValue(v)) {
                      return (
                        <td key={c.key} className={`px-4 py-3 ${align}`}>
                          <StatusBadge>{v}</StatusBadge>
                        </td>
                      );
                    }

                    const toneCls = c.tone ? toneTextClass[c.tone] : "text-gray-800";
                    return (
                      <td
                        key={c.key}
                        className={`px-4 py-3 ${align} ${mono} ${toneCls} whitespace-nowrap`}
                      >
                        {v}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
