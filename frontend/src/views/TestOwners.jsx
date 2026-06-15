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
import { OWNERS } from "../data/mockData";

const initials = (n) =>
  n
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

export const TestOwners = () => {
  return (
    <div data-testid="view-test-owners">
      <PageHeader
        eyebrow="Sheet 14"
        title="Test Owners"
        description="Who owns what — and how their suite is performing this cycle."
      />

      <Panel title="Owner Scorecard" subtitle="Ranked by pass rate" testid="panel-owner-table">
        <Table>
          <TableHeader>
            <TableRow className="border-gray-200">
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold">Owner</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold">Module</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold text-right">Owned</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold text-right">Passed</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold text-right">Failed</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold">Pass Rate</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[...OWNERS]
              .sort((a, b) => b.passRate - a.passRate)
              .map((o) => (
                <TableRow key={o.name} className="border-gray-100 hover:bg-gray-50">
                  <TableCell className="py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-sm bg-[#002FA7] text-white flex items-center justify-center text-xs font-bold font-heading">
                        {initials(o.name)}
                      </div>
                      <div className="font-semibold text-gray-900">{o.name}</div>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-700">{o.module}</TableCell>
                  <TableCell className="text-right font-mono">{o.owned}</TableCell>
                  <TableCell className="text-right font-mono text-emerald-700 font-semibold">{o.passed}</TableCell>
                  <TableCell className="text-right font-mono text-red-700 font-semibold">{o.failed}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 min-w-[200px]">
                      <div className="flex-1 h-1.5 bg-gray-100 rounded-sm overflow-hidden">
                        <div className="h-full bg-emerald-500" style={{ width: `${o.passRate}%` }} />
                      </div>
                      <span className="font-mono text-xs font-semibold text-gray-900 w-12 text-right">{o.passRate}%</span>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </Panel>
    </div>
  );
};
