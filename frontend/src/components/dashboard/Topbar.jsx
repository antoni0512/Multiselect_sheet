import React from "react";
import { Download, Calendar, Search, Bell } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { toast } from "sonner";
import { RELEASES, ENVIRONMENTS } from "../../data/mockData";

export const Topbar = ({ release, setRelease, env, setEnv }) => {
  const handleExport = () => {
    toast.success("Report export queued", {
      description: "Executive PDF will be delivered to your inbox shortly.",
    });
  };

  return (
    <header
      data-testid="topbar"
      className="h-16 border-b border-gray-200 bg-white flex items-center justify-between px-8 ml-64 sticky top-0 z-30"
    >
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <Input
            data-testid="global-search"
            placeholder="Search test cases, defects, modules…"
            className="pl-9 w-[340px] h-9 rounded-sm border-gray-200 bg-gray-50 focus-visible:bg-white text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Select value={release} onValueChange={setRelease}>
          <SelectTrigger
            data-testid="release-selector"
            className="w-[180px] h-9 rounded-sm border-gray-200 text-sm"
          >
            <SelectValue placeholder="Release" />
          </SelectTrigger>
          <SelectContent>
            {RELEASES.map((r) => (
              <SelectItem key={r.id} value={r.id}>
                {r.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={env} onValueChange={setEnv}>
          <SelectTrigger
            data-testid="env-selector"
            className="w-[150px] h-9 rounded-sm border-gray-200 text-sm"
          >
            <SelectValue placeholder="Environment" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All environments</SelectItem>
            {ENVIRONMENTS.map((e) => (
              <SelectItem key={e} value={e}>
                {e}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button
          variant="outline"
          className="h-9 rounded-sm border-gray-200 text-sm gap-2 font-medium"
          data-testid="date-range-btn"
        >
          <Calendar className="w-4 h-4" />
          Feb 1 — Feb 14
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 rounded-sm relative"
          data-testid="notifications-btn"
        >
          <Bell className="w-[18px] h-[18px] text-gray-600" />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-[#EF4444] rounded-full" />
        </Button>

        <Button
          onClick={handleExport}
          className="h-9 rounded-sm bg-[#002FA7] hover:bg-[#002380] text-white text-sm font-medium gap-2"
          data-testid="export-pdf-btn"
        >
          <Download className="w-4 h-4" />
          Export
        </Button>
      </div>
    </header>
  );
};
