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
import { PageHeader } from "../components/dashboard/PageHeader";
import { Panel } from "../components/dashboard/Panel";
import { ChartTooltip } from "../components/dashboard/ChartTooltip";
import { ENV_RESULTS } from "../data/mockData";
import { Server } from "lucide-react";

export const EnvironmentWise = () => {
  return (
    <div data-testid="view-environment-wise">
      <PageHeader
        eyebrow="Sheet 06"
        title="Environment-wise Results"
        description="How tests behaved across each deployed environment in the pipeline."
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-6">
        {ENV_RESULTS.map((e) => {
          const total = e.passed + e.failed + e.skipped;
          const pct = ((e.passed / total) * 100).toFixed(1);
          return (
            <div key={e.env} className="bg-white border border-gray-200 rounded-sm p-5 hover-lift" data-testid={`env-card-${e.env.toLowerCase()}`}>
              <div className="flex items-center gap-2 mb-3">
                <Server className="w-3.5 h-3.5 text-[#002FA7]" />
                <div className="text-[10.5px] uppercase tracking-[0.22em] text-gray-500 font-semibold">{e.env}</div>
              </div>
              <div className="font-heading font-bold text-3xl text-gray-900 tracking-tight">{pct}%</div>
              <div className="text-xs text-gray-500 mt-1">{total.toLocaleString()} tests</div>
              <div className="mt-3 h-1.5 bg-gray-100 rounded-sm overflow-hidden flex">
                <div style={{ width: `${(e.passed / total) * 100}%` }} className="bg-emerald-500" />
                <div style={{ width: `${(e.failed / total) * 100}%` }} className="bg-red-500" />
                <div style={{ width: `${(e.skipped / total) * 100}%` }} className="bg-amber-400" />
              </div>
              <div className="grid grid-cols-3 gap-2 mt-3 text-[11px]">
                <div><span className="text-emerald-700 font-semibold">{e.passed}</span><div className="text-gray-500">passed</div></div>
                <div><span className="text-red-700 font-semibold">{e.failed}</span><div className="text-gray-500">failed</div></div>
                <div><span className="text-amber-700 font-semibold">{e.skipped}</span><div className="text-gray-500">skipped</div></div>
              </div>
            </div>
          );
        })}
      </div>

      <Panel title="Environment Outcomes" subtitle="Stacked view" testid="panel-env-chart">
        <div className="h-[360px]">
          <ResponsiveContainer>
            <BarChart data={ENV_RESULTS} margin={{ top: 10, right: 10, left: -10, bottom: 10 }}>
              <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="env" stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} />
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
    </div>
  );
};
