import React from "react";
import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "../components/ui/table";
import { PageHeader } from "../components/dashboard/PageHeader";
import { Panel } from "../components/dashboard/Panel";
import { StatusBadge } from "../components/dashboard/StatusBadge";
import { PERFORMANCE } from "../data/mockData";

export const PerformanceTests = () => {
  return (
    <div data-testid="view-performance-tests">
      <PageHeader
        eyebrow="Sheet 13"
        title="Performance Tests"
        description="Latency percentiles for critical APIs measured during the regression run."
      />

      <Panel title="API Latency vs SLA" subtitle="P50 / P95 / P99 in milliseconds" testid="panel-performance">
        <Table>
          <TableHeader>
            <TableRow className="border-gray-200">
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold">API Endpoint</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold text-right">P50</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold text-right">P95</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold text-right">P99</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold text-right">SLA</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold">Status</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold">Headroom</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {PERFORMANCE.map((p) => {
              const headroom = ((p.slaMs - p.p95) / p.slaMs) * 100;
              const pct = Math.max(0, Math.min(100, (p.p95 / p.slaMs) * 100));
              return (
                <TableRow key={p.api} className="border-gray-100 hover:bg-gray-50">
                  <TableCell className="font-mono text-xs text-gray-900 py-3.5">{p.api}</TableCell>
                  <TableCell className="text-right font-mono">{p.p50}ms</TableCell>
                  <TableCell className="text-right font-mono font-semibold">{p.p95}ms</TableCell>
                  <TableCell className="text-right font-mono text-gray-600">{p.p99}ms</TableCell>
                  <TableCell className="text-right font-mono text-gray-500">{p.slaMs}ms</TableCell>
                  <TableCell><StatusBadge>{p.status}</StatusBadge></TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 min-w-[180px]">
                      <div className="flex-1 h-1.5 bg-gray-100 rounded-sm overflow-hidden">
                        <div
                          className={`h-full ${pct >= 100 ? "bg-red-500" : pct >= 70 ? "bg-amber-500" : "bg-emerald-500"}`}
                          style={{ width: `${Math.min(100, pct)}%` }}
                        />
                      </div>
                      <span className={`text-xs font-mono font-semibold w-12 text-right ${headroom < 0 ? "text-red-700" : "text-emerald-700"}`}>
                        {headroom >= 0 ? "+" : ""}{headroom.toFixed(0)}%
                      </span>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Panel>
    </div>
  );
};
