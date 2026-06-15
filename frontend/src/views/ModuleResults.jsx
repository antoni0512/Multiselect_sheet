import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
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
import { MODULES } from "../data/mockData";

export const ModuleResults = () => {
  return (
    <div data-testid="view-module-results">
      <PageHeader
        eyebrow="Sheet 05"
        title="Module-wise Results"
        description="Each module's tests bucketed by outcome with ownership and pass-rate sparkline."
      />

      <Panel title="Pass / Fail / Skip per Module" subtitle="Stacked outcomes" className="mb-6" testid="panel-module-chart">
        <div className="h-[360px]">
          <ResponsiveContainer>
            <BarChart data={MODULES} margin={{ top: 10, right: 10, left: -10, bottom: 10 }}>
              <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" stroke="#9CA3AF" fontSize={10} tickLine={false} axisLine={false} angle={-20} textAnchor="end" height={70} />
              <YAxis stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip content={<ChartTooltip />} cursor={{ fill: "#F3F4F6" }} />
              <Legend wrapperStyle={{ fontSize: 11 }} iconType="square" />
              <Bar dataKey="passed" name="Passed" stackId="a" fill="#10B981" />
              <Bar dataKey="failed" name="Failed" stackId="a" fill="#EF4444" />
              <Bar dataKey="skipped" name="Skipped" stackId="a" fill="#F59E0B" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Panel>

      <Panel title="Module Roster" subtitle="Owners and outcome counts" testid="panel-module-table">
        <Table>
          <TableHeader>
            <TableRow className="border-gray-200">
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold">Module</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold">Owner</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold text-right">Total</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold text-right">Passed</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold text-right">Failed</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold text-right">Skipped</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold text-right">Health</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MODULES.map((m) => {
              const pct = ((m.passed / m.total) * 100).toFixed(1);
              return (
                <TableRow key={m.name} className="border-gray-100 hover:bg-gray-50">
                  <TableCell className="font-semibold text-gray-900">{m.name}</TableCell>
                  <TableCell className="text-gray-700">{m.owner}</TableCell>
                  <TableCell className="text-right font-mono">{m.total}</TableCell>
                  <TableCell className="text-right font-mono text-emerald-700 font-semibold">{m.passed}</TableCell>
                  <TableCell className="text-right font-mono text-red-700 font-semibold">{m.failed}</TableCell>
                  <TableCell className="text-right font-mono text-amber-700">{m.skipped}</TableCell>
                  <TableCell className="text-right">
                    <div className="inline-flex items-center gap-2">
                      <div className="w-24 h-1.5 bg-gray-100 rounded-sm overflow-hidden">
                        <div className="h-full bg-emerald-500" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="font-mono text-xs font-semibold text-gray-900">{pct}%</span>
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
