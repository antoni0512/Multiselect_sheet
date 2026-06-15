import React from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import { PageHeader } from "../components/dashboard/PageHeader";
import { KPICard } from "../components/dashboard/KPICard";
import { Panel } from "../components/dashboard/Panel";
import { StatusBadge } from "../components/dashboard/StatusBadge";
import { ChartTooltip } from "../components/dashboard/ChartTooltip";
import {
  KPI_OVERVIEW,
  TREND_DATA,
  MODULES,
  SEMANTIC_COLORS,
  REPORT_META,
  DEFECTS,
} from "../data/mockData";
import { CheckCircle2, AlertOctagon, Clock, ShieldCheck } from "lucide-react";

export const ExecutiveOverview = () => {
  const k = KPI_OVERVIEW;
  const passDelta = +(k.passRate - k.prevPassRate).toFixed(1);
  const critDelta = k.criticalDefects - k.prevCriticalDefects;
  const autoDelta = +(k.automationCoverage - k.prevAutomationCoverage).toFixed(1);
  const execDelta = k.avgExecutionMin - k.prevAvgExecutionMin;

  const donutData = [
    { name: "Passed", value: k.passed, color: SEMANTIC_COLORS.pass },
    { name: "Failed", value: k.failed, color: SEMANTIC_COLORS.fail },
    { name: "Skipped", value: k.skipped, color: SEMANTIC_COLORS.skip },
    { name: "Blocked", value: k.blocked, color: SEMANTIC_COLORS.blocked },
  ];

  const topRiskModules = [...MODULES]
    .map((m) => ({ ...m, failRate: (m.failed / m.total) * 100 }))
    .sort((a, b) => b.failRate - a.failRate)
    .slice(0, 6);

  const criticalDefects = DEFECTS.filter(
    (d) => d.severity === "Critical" || d.severity === "High"
  ).slice(0, 5);

  return (
    <div data-testid="view-executive-overview">
      <PageHeader
        eyebrow={`${REPORT_META.release} · ${REPORT_META.build}`}
        title="Executive Overview"
        description="A board-room view of the current regression cycle. North-star metrics, trends, and the issues that need leadership attention."
        actions={<StatusBadge>{REPORT_META.status}</StatusBadge>}
      />

      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        <KPICard
          testid="kpi-pass-rate"
          label="Overall Pass Rate"
          value={k.passRate.toFixed(1)}
          suffix="%"
          delta={passDelta}
          deltaSuffix="pp"
          accent={SEMANTIC_COLORS.pass}
        />
        <KPICard
          testid="kpi-total-tests"
          label="Total Tests"
          value={k.total.toLocaleString()}
        />
        <KPICard
          testid="kpi-passed"
          label="Passed"
          value={k.passed.toLocaleString()}
          accent={SEMANTIC_COLORS.pass}
        />
        <KPICard
          testid="kpi-failed"
          label="Failed"
          value={k.failed.toLocaleString()}
          accent={SEMANTIC_COLORS.fail}
        />
        <KPICard
          testid="kpi-critical-defects"
          label="Critical Defects"
          value={k.criticalDefects}
          delta={critDelta}
          invert
          accent={SEMANTIC_COLORS.fail}
        />
        <KPICard
          testid="kpi-automation"
          label="Automation"
          value={k.automationCoverage.toFixed(1)}
          suffix="%"
          delta={autoDelta}
          deltaSuffix="pp"
          accent={SEMANTIC_COLORS.brand}
        />
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Trend chart */}
        <Panel
          className="lg:col-span-2"
          title="Pass Rate Trend"
          subtitle="Last 12 builds across all environments"
          testid="panel-trend"
        >
          <div className="h-[300px] w-full">
            <ResponsiveContainer>
              <AreaChart
                data={TREND_DATA}
                margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="passGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="build" stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} domain={[80, 95]} />
                <Tooltip content={<ChartTooltip suffix="%" />} />
                <Area
                  type="monotone"
                  dataKey="passRate"
                  name="Pass Rate"
                  stroke="#10B981"
                  strokeWidth={2.5}
                  fill="url(#passGrad)"
                  activeDot={{ r: 5, strokeWidth: 0 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        {/* Donut */}
        <Panel title="Result Distribution" subtitle={`${k.total.toLocaleString()} tests`} testid="panel-distribution">
          <div className="h-[300px] w-full relative">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={donutData}
                  innerRadius={68}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                >
                  {donutData.map((d, i) => (
                    <Cell key={i} fill={d.color} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="font-heading text-3xl font-bold text-gray-900">
                {k.passRate.toFixed(1)}%
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mt-0.5">
                Pass Rate
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {donutData.map((d) => (
              <div key={d.name} className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-sm" style={{ background: d.color }} />
                <span className="text-xs text-gray-600">{d.name}</span>
                <span className="ml-auto text-xs font-semibold text-gray-900">
                  {d.value.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Panel
          className="lg:col-span-2"
          title="Top Risk Modules"
          subtitle="Ranked by fail rate this build"
          testid="panel-risk-modules"
        >
          <div className="h-[280px] w-full">
            <ResponsiveContainer>
              <BarChart
                data={topRiskModules}
                margin={{ top: 5, right: 10, left: -10, bottom: 5 }}
              >
                <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip content={<ChartTooltip />} cursor={{ fill: "#F3F4F6" }} />
                <Legend wrapperStyle={{ fontSize: 11 }} iconType="square" />
                <Bar dataKey="passed" name="Passed" stackId="a" fill="#10B981" radius={[0, 0, 0, 0]} />
                <Bar dataKey="failed" name="Failed" stackId="a" fill="#EF4444" />
                <Bar dataKey="skipped" name="Skipped" stackId="a" fill="#F59E0B" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel title="Critical & High Defects" subtitle="Needs leadership attention" testid="panel-critical">
          <div className="space-y-3">
            {criticalDefects.map((d) => (
              <div
                key={d.id}
                className="flex items-start gap-3 pb-3 border-b border-gray-100 last:border-0 last:pb-0"
              >
                <div
                  className={`w-1 self-stretch rounded-sm ${
                    d.severity === "Critical" ? "bg-red-600" : "bg-red-400"
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-[11px] text-gray-500">{d.id}</span>
                    <StatusBadge>{d.severity}</StatusBadge>
                  </div>
                  <div className="text-sm font-medium text-gray-900 leading-snug truncate">
                    {d.title}
                  </div>
                  <div className="text-[11px] text-gray-500 mt-1">
                    {d.module} · {d.assignee} · {d.age}d open
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* Highlights strip */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
        <HighlightCard icon={CheckCircle2} label="Smoke Suite" value="124 / 124" tone="good" />
        <HighlightCard icon={Clock} label="Avg Execution" value={`${k.avgExecutionMin}m`} sub={`${Math.abs(execDelta)}m faster`} tone="good" />
        <HighlightCard icon={ShieldCheck} label="Security Tests" value="312 / 312" tone="good" />
        <HighlightCard icon={AlertOctagon} label="Open Showstoppers" value={String(k.criticalDefects)} tone={k.criticalDefects > 0 ? "bad" : "good"} />
      </div>
    </div>
  );
};

const HighlightCard = ({ icon: Icon, label, value, sub, tone }) => {
  const toneCls =
    tone === "good"
      ? "text-emerald-700 bg-emerald-50 border-emerald-200"
      : "text-red-700 bg-red-50 border-red-200";
  return (
    <div className="bg-white border border-gray-200 rounded-sm p-4 flex items-center gap-4">
      <div className={`w-10 h-10 rounded-sm border flex items-center justify-center ${toneCls}`}>
        <Icon className="w-5 h-5" strokeWidth={2} />
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-semibold">
          {label}
        </div>
        <div className="font-heading font-bold text-lg text-gray-900">{value}</div>
        {sub && <div className="text-[11px] text-gray-500">{sub}</div>}
      </div>
    </div>
  );
};
