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
import { FAILED_TESTS } from "../data/mockData";

export const FailedTestAnalysis = () => {
  return (
    <div data-testid="view-failed-test-analysis">
      <PageHeader
        eyebrow="Sheet 10"
        title="Failed Test Analysis"
        description="Every test that did not pass — what broke, where, and which defect it links to."
      />

      <Panel title="Failed Tests" subtitle={`${FAILED_TESTS.length} failures captured`} testid="panel-failed-tests">
        <Table>
          <TableHeader>
            <TableRow className="border-gray-200">
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold">Test ID</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold">Title</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold">Module</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold">Env</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold">Reason</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold">Defect</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold">Last Pass</TableHead>
              <TableHead className="text-[10.5px] uppercase tracking-wider text-gray-500 font-semibold text-right">Duration</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {FAILED_TESTS.map((t) => (
              <TableRow key={t.id} className="border-gray-100 hover:bg-gray-50">
                <TableCell className="font-mono text-xs text-[#002FA7] font-semibold py-3.5">{t.id}</TableCell>
                <TableCell className="text-gray-900 font-medium max-w-sm truncate">{t.title}</TableCell>
                <TableCell className="text-gray-700">{t.module}</TableCell>
                <TableCell><StatusBadge>{t.env}</StatusBadge></TableCell>
                <TableCell className="text-gray-700 max-w-xs truncate text-sm">{t.reason}</TableCell>
                <TableCell className="font-mono text-xs text-red-700 font-semibold">{t.linkedDefect}</TableCell>
                <TableCell className="font-mono text-xs text-gray-600">{t.lastPass}</TableCell>
                <TableCell className="text-right font-mono text-xs text-gray-600">{t.duration}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Panel>
    </div>
  );
};
