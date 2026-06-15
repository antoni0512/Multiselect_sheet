import React, { useState, useMemo } from "react";
import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "../components/ui/table";
import { Input } from "../components/ui/input";
import { PageHeader } from "../components/dashboard/PageHeader";
import { Panel } from "../components/dashboard/Panel";
import { StatusBadge } from "../components/dashboard/StatusBadge";
import { KPICard } from "../components/dashboard/KPICard";
import { DEFECTS, SEMANTIC_COLORS } from "../data/mockData";
import { Search } from "lucide-react";

export const DefectSummary = () => {
  const [q, setQ] = useState("");
  const filtered = useMemo(
    () =>
      DEFECTS.filter((d) =>
        (d.title + d.id + d.module + d.assignee).toLowerCase().includes(q.toLowerCase())
      ),
    [q]
  );

  const open = DEFECTS.filter((d) => d.status !== "Resolved").length;
  const critical = DEFECTS.filter((d) => d.severity === "Critical").length;
  const p1 = DEFECTS.filter((d) => d.priority === "P1").length;

  return (
    <div data-testid="view-defect-summary">
      <PageHeader
        eyebrow="Sheet 08"
        title="Defect Summary"
        description="Every defect raised against this regression cycle, with priority, severity, and ownership."
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <KPICard label="Total Defects" value={String(DEFECTS.length)} accent={SEMANTIC_COLORS.brand} />
        <KPICard label="Open" value={String(open)} accent={SEMANTIC_COLORS.fail} />
        <KPICard label="Critical" value={String(critical)} accent={SEMANTIC_COLORS.fail} />
        <KPICard label="P1 Priority" value={String(p1)} accent={SEMANTIC_COLORS.skip} />
      </div>

      <Panel title="Defect Roster" subtitle={`${filtered.length} of ${DEFECTS.length}`} testid="panel-defect-table"
        actions={
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <Input
              data-testid="defect-search"
              placeholder="Search defects…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="pl-9 w-[260px] h-9 rounded-sm border-gray-200 text-sm"
            />
          </div>
        }
      >
        <Table>
          <TableHeader>
            <TableRow className="border-gray-200">
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold">Defect ID</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold">Title</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold">Module</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold">Severity</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold">Priority</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold">Status</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold">Assignee</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold text-right">Age</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((d) => (
              <TableRow key={d.id} className="border-gray-100 hover:bg-gray-50">
                <TableCell className="font-mono text-xs text-[#002FA7] font-semibold py-3.5">{d.id}</TableCell>
                <TableCell className="text-gray-900 font-medium max-w-md truncate">{d.title}</TableCell>
                <TableCell className="text-gray-700">{d.module}</TableCell>
                <TableCell><StatusBadge>{d.severity}</StatusBadge></TableCell>
                <TableCell><StatusBadge>{d.priority}</StatusBadge></TableCell>
                <TableCell><StatusBadge>{d.status}</StatusBadge></TableCell>
                <TableCell className="text-gray-700 text-sm">{d.assignee}</TableCell>
                <TableCell className="text-right font-mono text-xs text-gray-600">{d.age}d</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Panel>
    </div>
  );
};
