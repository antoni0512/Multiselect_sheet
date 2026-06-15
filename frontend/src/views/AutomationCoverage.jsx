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
import { KPICard } from "../components/dashboard/KPICard";
import { ChartTooltip } from "../components/dashboard/ChartTooltip";
import { AUTOMATION, KPI_OVERVIEW, SEMANTIC_COLORS } from "../data/mockData";

export const AutomationCoverage = () => {
  const totalAuto = AUTOMATION.reduce((s, x) => s + x.automated, 0);
  const totalManual = AUTOMATION.reduce((s, x) => s + x.manual, 0);
  const overall = ((totalAuto / (totalAuto + totalManual)) * 100).toFixed(1);

  return (
    <div data-testid="view-automation-coverage">
      <PageHeader
        eyebrow="Sheet 04"
        title="Automation Coverage"
        description="Module-level split between automated and manual tests, and how it is trending."
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <KPICard label="Overall Coverage" value={overall} suffix="%" accent={SEMANTIC_COLORS.brand} delta={+(KPI_OVERVIEW.automationCoverage - KPI_OVERVIEW.prevAutomationCoverage).toFixed(1)} deltaSuffix="pp" />
        <KPICard label="Automated" value={totalAuto.toLocaleString()} accent={SEMANTIC_COLORS.pass} />
        <KPICard label="Manual" value={totalManual.toLocaleString()} accent={SEMANTIC_COLORS.skip} />
        <KPICard label="Modules Tracked" value={String(AUTOMATION.length)} />
      </div>

      <Panel title="Coverage by Module" subtitle="Automated vs Manual" testid="panel-automation-bar">
        <div className="h-[420px]">
          <ResponsiveContainer>
            <BarChart data={AUTOMATION} layout="vertical" margin={{ top: 10, right: 30, left: 30, bottom: 10 }}>
              <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis dataKey="module" type="category" stroke="#374151" fontSize={11} tickLine={false} axisLine={false} width={130} />
              <Tooltip content={<ChartTooltip />} cursor={{ fill: "#F3F4F6" }} />
              <Legend wrapperStyle={{ fontSize: 11 }} iconType="square" />
              <Bar dataKey="automated" name="Automated" stackId="a" fill="#002FA7" />
              <Bar dataKey="manual" name="Manual" stackId="a" fill="#F59E0B" radius={[0, 2, 2, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Panel>
    </div>
  );
};
