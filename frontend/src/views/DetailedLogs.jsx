import React, { useState } from "react";
import { PageHeader } from "../components/dashboard/PageHeader";
import { Panel } from "../components/dashboard/Panel";
import { LOGS } from "../data/mockData";
import { Input } from "../components/ui/input";
import { Search } from "lucide-react";

const LEVEL_STYLES = {
  ERROR: "text-red-400 bg-red-950/50 border-red-900",
  WARN: "text-amber-300 bg-amber-950/40 border-amber-900",
  INFO: "text-sky-300 bg-sky-950/40 border-sky-900",
};

export const DetailedLogs = () => {
  const [q, setQ] = useState("");
  const filtered = LOGS.filter((l) =>
    (l.msg + l.test + l.level).toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div data-testid="view-detailed-logs">
      <PageHeader
        eyebrow="Sheet 11"
        title="Detailed Logs"
        description="Raw runner output for forensics — every line emitted during this build."
      />

      <Panel
        title="Run Log"
        subtitle={`${filtered.length} of ${LOGS.length} lines`}
        className="bg-[#0B0F19] border-gray-800 [&>div:first-child]:border-gray-800 [&_h3]:text-gray-100 [&_p]:text-gray-400"
        testid="panel-logs"
        actions={
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <Input
              data-testid="log-search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Filter logs…"
              className="pl-9 w-[240px] h-9 rounded-sm bg-gray-900 border-gray-800 text-gray-100 placeholder:text-gray-500 focus-visible:ring-gray-700"
            />
          </div>
        }
      >
        <div className="font-mono text-[12px] leading-relaxed">
          {filtered.map((l, i) => (
            <div
              key={i}
              className="flex items-start gap-3 px-2 py-2 border-b border-gray-800 hover:bg-gray-900/40 transition-colors"
            >
              <span className="text-gray-500 whitespace-nowrap">
                {new Date(l.ts).toISOString().replace("T", " ").replace("Z", "")}
              </span>
              <span
                className={`inline-flex items-center px-1.5 py-0 rounded-sm border text-[10px] font-semibold uppercase tracking-wider ${LEVEL_STYLES[l.level] || "text-gray-300 bg-gray-900 border-gray-800"}`}
              >
                {l.level}
              </span>
              <span className="text-gray-400 whitespace-nowrap">{l.test}</span>
              <span className="text-gray-200">{l.msg}</span>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
};
