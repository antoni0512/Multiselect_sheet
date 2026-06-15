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
  BarChart,
  Bar,
} from "recharts";
import { PageHeader } from "../components/dashboard/PageHeader";
import { Panel } from "../components/dashboard/Panel";
import { ChartTooltip } from "../components/dashboard/ChartTooltip";
import { TREND_DATA } from "../data/mockData";

export const PassFailTrends = () => {
  return (
    <div data-testid="view-pass-fail-trends">
      <PageHeader
        eyebrow="Sheet 03"
        title="Pass / Fail Trends"
        description="How quality has moved across the last 12 builds. A pass-rate gradient should tilt upward."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Panel title="Pass Rate %" subtitle="Across 12 builds" testid="panel-pass-rate">
          <div className="h-[340px]">
            <ResponsiveContainer>
              <LineChart data={TREND_DATA} margin={{ top: 10, right: 10, left: -10 }}>
                <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="build" stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} domain={[80, 95]} />
                <Tooltip content={<ChartTooltip suffix="%" />} />
                <Line type="monotone" dataKey="passRate" stroke="#002FA7" strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 6 }} name="Pass Rate" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel title="Failure Volume" subtitle="Failed + Skipped tests per build" testid="panel-failure-volume">
          <div className="h-[340px]">
            <ResponsiveContainer>
              <BarChart data={TREND_DATA} margin={{ top: 10, right: 10, left: -10 }}>
                <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="build" stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip content={<ChartTooltip />} cursor={{ fill: "#F3F4F6" }} />
                <Legend wrapperStyle={{ fontSize: 11 }} iconType="square" />
                <Bar dataKey="failed" name="Failed" stackId="a" fill="#EF4444" />
                <Bar dataKey="skipped" name="Skipped" stackId="a" fill="#F59E0B" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel className="lg:col-span-2" title="Test Volume Growth" subtitle="Pass vs Fail evolution" testid="panel-volume-growth">
          <div className="h-[340px]">
            <ResponsiveContainer>
              <LineChart data={TREND_DATA} margin={{ top: 10, right: 10, left: -10 }}>
                <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="build" stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} iconType="square" />
                <Line type="monotone" dataKey="passed" stroke="#10B981" strokeWidth={2.5} dot={false} name="Passed" />
                <Line type="monotone" dataKey="failed" stroke="#EF4444" strokeWidth={2.5} dot={false} name="Failed" />
                <Line type="monotone" dataKey="skipped" stroke="#F59E0B" strokeWidth={2} dot={false} name="Skipped" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>
    </div>
  );
};
