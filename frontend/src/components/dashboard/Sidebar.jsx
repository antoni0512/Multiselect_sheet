import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  TrendingUp,
  Bot,
  Layers,
  Server,
  Globe,
  Bug,
  AlertTriangle,
  XCircle,
  FileText,
  GitCompare,
  Gauge,
  Users,
  Activity,
} from "lucide-react";
import { NAV_GROUPS, REPORT_META } from "../../data/mockData";

const ICONS = {
  LayoutDashboard,
  ClipboardList,
  TrendingUp,
  Bot,
  Layers,
  Server,
  Globe,
  Bug,
  AlertTriangle,
  XCircle,
  FileText,
  GitCompare,
  Gauge,
  Users,
};

export const Sidebar = () => {
  return (
    <aside
      data-testid="sidebar"
      className="w-64 fixed left-0 top-0 bottom-0 bg-white border-r border-gray-200 flex flex-col z-40"
    >
      {/* Brand */}
      <div className="h-16 flex items-center gap-3 px-6 border-b border-gray-200">
        <div className="w-9 h-9 bg-[#002FA7] rounded-sm flex items-center justify-center">
          <Activity className="w-5 h-5 text-white" strokeWidth={2.5} />
        </div>
        <div>
          <div className="font-heading font-bold text-[15px] leading-tight tracking-tight text-gray-900">
            QA Atlas
          </div>
          <div className="text-[10px] uppercase tracking-[0.18em] text-gray-500 font-medium">
            Regression Console
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        {NAV_GROUPS.map((group) => (
          <div key={group.name} className="mb-6">
            <div className="px-3 mb-2 text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
              {group.name}
            </div>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = ICONS[item.icon] || LayoutDashboard;
                return (
                  <NavLink
                    key={item.id}
                    to={`/${item.id}`}
                    data-testid={`nav-${item.id}`}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2 rounded-sm text-[13.5px] font-medium transition-colors ${
                        isActive
                          ? "bg-[#002FA7] text-white"
                          : "text-gray-700 hover:bg-gray-100"
                      }`
                    }
                  >
                    <Icon className="w-[15px] h-[15px]" strokeWidth={2} />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-gray-200 p-4">
        <div className="text-[10px] uppercase tracking-[0.18em] text-gray-400 font-semibold mb-1">
          Project
        </div>
        <div className="text-sm font-semibold text-gray-900 font-heading">
          {REPORT_META.project}
        </div>
        <div className="text-xs text-gray-500 mt-1 font-mono">
          {REPORT_META.build}
        </div>
      </div>
    </aside>
  );
};
