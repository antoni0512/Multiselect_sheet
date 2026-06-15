import React from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";
import { PageHeader } from "../components/dashboard/PageHeader";
import { Panel } from "../components/dashboard/Panel";
import { ChartTooltip } from "../components/dashboard/ChartTooltip";
import { SEVERITY_DIST, DEFECTS } from "../data/mockData";

export const SeverityBreakdown = () => {
  const byModule = Array.from(
    DEFECTS.reduce((map, d) => {
      const e = map.get(d.module) || { module: d.module, Critical: 0, High: 0, Medium: 0, Low: 0 };
      e[d.severity] = (e[d.severity] || 0) + 1;
      map.set(d.module, e);
      return map;
    }, new Map()).values()
  );

  return (
    <div data-testid="view-severity-breakdown">
      <PageHeader
        eyebrow="Sheet 09"
        title="Severity Breakdown"
        description="Where the worst defects are concentrated. Critical defects deserve immediate attention."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Panel title="Severity Mix" subtitle="All defects in cycle" testid="panel-severity-pie">
          <div className="h-[320px] relative">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={SEVERITY_DIST} dataKey="value" innerRadius={70} outerRadius={110} paddingAngle={2} stroke="none">
                  {SEVERITY_DIST.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="font-heading text-3xl font-bold text-gray-900">{SEVERITY_DIST.reduce((s, x) => s + x.value, 0)}</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mt-0.5">Defects</div>
            </div>
          </div>
          <div className="space-y-2 mt-3">
            {SEVERITY_DIST.map((d) => (
              <div key={d.name} className="flex items-center gap-2 text-sm">
                <span className="w-2 h-2 rounded-sm" style={{ background: d.color }} />
                <span className="text-gray-700">{d.name}</span>
                <span className="ml-auto font-semibold text-gray-900 font-mono">{d.value}</span>
              </div>
            ))}
          </div>
        </Panel>

        <Panel className="lg:col-span-2" title="Severity by Module" subtitle="Stacked count per module" testid="panel-severity-module">
          <div className="h-[420px]">
            <ResponsiveContainer>
              <BarChart data={byModule} margin={{ top: 10, right: 10, left: -10, bottom: 10 }}>
                <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="module" stroke="#9CA3AF" fontSize={10} tickLine={false} axisLine={false} angle={-20} textAnchor="end" height={70} />
                <YAxis stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip content={<ChartTooltip />} cursor={{ fill: "#F3F4F6" }} />
                <Legend wrapperStyle={{ fontSize: 11 }} iconType="square" />
                <Bar dataKey="Critical" stackId="a" fill="#B91C1C" />
                <Bar dataKey="High" stackId="a" fill="#EF4444" />
                <Bar dataKey="Medium" stackId="a" fill="#F59E0B" />
                <Bar dataKey="Low" stackId="a" fill="#64748B" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>
    </div>
  );
};
