import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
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
import { ChartTooltip } from "../components/dashboard/ChartTooltip";
import { RELEASE_COMPARISON } from "../data/mockData";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export const ReleaseComparison = () => {
  return (
    <div data-testid="view-release-comparison">
      <PageHeader
        eyebrow="Sheet 12"
        title="Release Comparison"
        description="How quality has compounded across the last four releases."
      />

      <Panel title="Release Trajectory" subtitle="Pass rate & automation" className="mb-6" testid="panel-release-chart">
        <div className="h-[340px]">
          <ResponsiveContainer>
            <LineChart data={RELEASE_COMPARISON} margin={{ top: 10, right: 10, left: -10 }}>
              <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="release" stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} domain={[60, 100]} />
              <Tooltip content={<ChartTooltip suffix="%" />} />
              <Legend wrapperStyle={{ fontSize: 11 }} iconType="square" />
              <Line type="monotone" dataKey="passRate" stroke="#10B981" strokeWidth={2.5} dot={{ r: 4 }} name="Pass Rate" />
              <Line type="monotone" dataKey="automation" stroke="#002FA7" strokeWidth={2.5} dot={{ r: 4 }} name="Automation %" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Panel>

      <Panel title="Release-by-Release" subtitle="Key metrics" testid="panel-release-table">
        <Table>
          <TableHeader>
            <TableRow className="border-gray-200">
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold">Release</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold text-right">Total Tests</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold text-right">Pass Rate</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold text-right">Critical Defects</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold text-right">Automation</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold text-right">Δ Pass Rate</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {RELEASE_COMPARISON.map((r, i) => {
              const prev = RELEASE_COMPARISON[i - 1];
              const delta = prev ? +(r.passRate - prev.passRate).toFixed(1) : 0;
              return (
                <TableRow key={r.release} className="border-gray-100 hover:bg-gray-50">
                  <TableCell className="font-mono text-sm font-semibold text-gray-900 py-3.5">{r.release}</TableCell>
                  <TableCell className="text-right font-mono">{r.total.toLocaleString()}</TableCell>
                  <TableCell className="text-right font-mono font-semibold text-emerald-700">{r.passRate}%</TableCell>
                  <TableCell className="text-right font-mono font-semibold text-red-700">{r.critical}</TableCell>
                  <TableCell className="text-right font-mono text-[#002FA7] font-semibold">{r.automation}%</TableCell>
                  <TableCell className="text-right">
                    {prev ? (
                      <span className={`inline-flex items-center gap-1 text-xs font-semibold ${delta >= 0 ? "text-emerald-700" : "text-red-700"}`}>
                        {delta >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                        {Math.abs(delta)}pp
                      </span>
                    ) : (
                      <span className="text-gray-400 text-xs">—</span>
                    )}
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
