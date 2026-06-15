import React, { useState } from "react";
import "./App.css";
import { Toaster } from "sonner";
import { Activity } from "lucide-react";
import { SHEETS } from "./data/mockData";
import { TabsBar } from "./components/dashboard/TabsBar";
import { SheetView } from "./components/dashboard/SheetView";

function App() {
  const [activeId, setActiveId] = useState(SHEETS[0].id);
  const activeSheet = SHEETS.find((s) => s.id === activeId) || SHEETS[0];

  return (
    <div className="App min-h-screen bg-[#F8F9FA]">
      {/* Top brand strip */}
      <header
        data-testid="app-header"
        className="h-[60px] bg-white border-b border-gray-200 sticky top-0 z-30"
      >
        <div className="h-full px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#002FA7] rounded-sm flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <div className="font-heading font-bold text-[15px] leading-tight tracking-tight text-gray-900">
                Regression Report Console
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-medium">
                Atlas Banking · R-2026.02 · B-2026.02.14-rc3
              </div>
            </div>
          </div>
          <div className="text-[11px] text-gray-500 font-mono">
            {SHEETS.length} sheets loaded
          </div>
        </div>
      </header>

      {/* Tabs */}
      <TabsBar sheets={SHEETS} activeId={activeId} onSelect={setActiveId} />

      {/* Sheet content */}
      <main className="px-8 py-8" key={activeSheet.id}>
        <SheetView sheet={activeSheet} />
      </main>

      <Toaster position="top-right" richColors />
    </div>
  );
}

export default App;
