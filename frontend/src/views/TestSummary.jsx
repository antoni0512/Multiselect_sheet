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
import { KPICard } from "../components/dashboard/KPICard";
import {
  KPI_OVERVIEW,
  MODULES,
  SEMANTIC_COLORS,
} from "../data/mockData";

export const TestSummary = () => {
  const k = KPI_OVERVIEW;
  return (
    <div data-testid="view-test-summary">
      <PageHeader
        eyebrow="Sheet 02"
        title="Test Summary"
        description="Aggregate counts and outcomes across every suite executed in the current build."
      />

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        <KPICard label="Total" value={k.total.toLocaleString()} accent={SEMANTIC_COLORS.brand} />
        <KPICard label="Passed" value={k.passed.toLocaleString()} accent={SEMANTIC_COLORS.pass} />
        <KPICard label="Failed" value={k.failed.toLocaleString()} accent={SEMANTIC_COLORS.fail} />
        <KPICard label="Skipped" value={k.skipped.toLocaleString()} accent={SEMANTIC_COLORS.skip} />
        <KPICard label="Blocked" value={k.blocked.toLocaleString()} accent={SEMANTIC_COLORS.blocked} />
      </div>

      <Panel title="Suite Breakdown" subtitle="Per-module roll-up" testid="panel-suite-breakdown">
        <Table>
          <TableHeader>
            <TableRow className="border-gray-200">
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold">Module</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold text-right">Total</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold text-right">Passed</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold text-right">Failed</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold text-right">Skipped</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold text-right">Pass %</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MODULES.map((m) => {
              const pct = ((m.passed / m.total) * 100).toFixed(1);
              const status = pct >= 95 ? "Pass" : pct >= 85 ? "Warn" : "Fail";
              return (
                <TableRow key={m.name} className="border-gray-100 hover:bg-gray-50">
                  <TableCell className="font-semibold text-gray-900 py-3.5">{m.name}</TableCell>
                  <TableCell className="text-right text-gray-700 font-mono">{m.total}</TableCell>
                  <TableCell className="text-right text-emerald-700 font-mono font-semibold">{m.passed}</TableCell>
                  <TableCell className="text-right text-red-700 font-mono font-semibold">{m.failed}</TableCell>
                  <TableCell className="text-right text-amber-700 font-mono">{m.skipped}</TableCell>
                  <TableCell className="text-right">
                    <div className="inline-flex items-center gap-2">
                      <div className="w-20 h-1.5 bg-gray-100 rounded-sm overflow-hidden">
                        <div
                          className="h-full bg-emerald-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="font-mono text-xs font-semibold text-gray-900 w-12 text-right">
                        {pct}%
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <StatusBadge>{status === "Warn" ? "Skip" : status}</StatusBadge>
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
