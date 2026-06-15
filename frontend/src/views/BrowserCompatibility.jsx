import React from "react";
import { PageHeader } from "../components/dashboard/PageHeader";
import { Panel } from "../components/dashboard/Panel";
import { BROWSERS } from "../data/mockData";
import { Chrome, Globe } from "lucide-react";

export const BrowserCompatibility = () => {
  return (
    <div data-testid="view-browser-compatibility">
      <PageHeader
        eyebrow="Sheet 07"
        title="Browser Compatibility"
        description="Where the regression suite ran across browser & device combinations, and the compatibility score."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {BROWSERS.map((b) => {
          const total = b.passed + b.failed + b.skipped;
          const pct = ((b.passed / total) * 100).toFixed(1);
          const toneCls =
            b.score >= 90
              ? "text-emerald-700 bg-emerald-50 border-emerald-200"
              : b.score >= 80
                ? "text-amber-700 bg-amber-50 border-amber-200"
                : "text-red-700 bg-red-50 border-red-200";
          return (
            <div key={b.name} className="bg-white border border-gray-200 rounded-sm p-5 hover-lift" data-testid={`browser-${b.name.replace(/\s/g, '-').toLowerCase()}`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-sm bg-gray-50 border border-gray-200 flex items-center justify-center">
                    {b.name.toLowerCase().includes("chrome") ? (
                      <Chrome className="w-5 h-5 text-gray-700" />
                    ) : (
                      <Globe className="w-5 h-5 text-gray-700" />
                    )}
                  </div>
                  <div>
                    <div className="font-heading font-bold text-base tracking-tight text-gray-900">{b.name}</div>
                    <div className="text-xs text-gray-500 font-mono">{total.toLocaleString()} tests</div>
                  </div>
                </div>
                <div className={`px-2 py-0.5 rounded-sm text-[11px] font-semibold border ${toneCls}`}>
                  Score {b.score}
                </div>
              </div>

              <div className="flex items-baseline gap-2 mb-2">
                <div className="font-heading font-bold text-2xl text-gray-900 tracking-tight">{pct}%</div>
                <div className="text-xs text-gray-500">pass</div>
              </div>

              <div className="h-1.5 bg-gray-100 rounded-sm overflow-hidden flex">
                <div className="bg-emerald-500" style={{ width: `${(b.passed / total) * 100}%` }} />
                <div className="bg-red-500" style={{ width: `${(b.failed / total) * 100}%` }} />
                <div className="bg-amber-400" style={{ width: `${(b.skipped / total) * 100}%` }} />
              </div>

              <div className="grid grid-cols-3 gap-2 mt-3 text-[11px]">
                <div><span className="text-emerald-700 font-semibold">{b.passed}</span> <span className="text-gray-500">pass</span></div>
                <div><span className="text-red-700 font-semibold">{b.failed}</span> <span className="text-gray-500">fail</span></div>
                <div><span className="text-amber-700 font-semibold">{b.skipped}</span> <span className="text-gray-500">skip</span></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
