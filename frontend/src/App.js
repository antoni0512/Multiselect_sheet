import React, { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import { Sidebar } from "./components/dashboard/Sidebar";
import { Topbar } from "./components/dashboard/Topbar";

import { ExecutiveOverview } from "./views/ExecutiveOverview";
import { TestSummary } from "./views/TestSummary";
import { PassFailTrends } from "./views/PassFailTrends";
import { AutomationCoverage } from "./views/AutomationCoverage";
import { ModuleResults } from "./views/ModuleResults";
import { EnvironmentWise } from "./views/EnvironmentWise";
import { BrowserCompatibility } from "./views/BrowserCompatibility";
import { DefectSummary } from "./views/DefectSummary";
import { SeverityBreakdown } from "./views/SeverityBreakdown";
import { FailedTestAnalysis } from "./views/FailedTestAnalysis";
import { DetailedLogs } from "./views/DetailedLogs";
import { ReleaseComparison } from "./views/ReleaseComparison";
import { PerformanceTests } from "./views/PerformanceTests";
import { TestOwners } from "./views/TestOwners";

function App() {
  const [release, setRelease] = useState("R-2026.02");
  const [env, setEnv] = useState("all");

  return (
    <div className="App">
      <BrowserRouter>
        <Sidebar />
        <Topbar
          release={release}
          setRelease={setRelease}
          env={env}
          setEnv={setEnv}
        />
        <main className="ml-64 min-h-[calc(100vh-64px)] bg-[#F8F9FA]">
          <div className="px-8 py-8 fade-up" key={`${release}-${env}`}>
            <Routes>
              <Route
                path="/"
                element={<Navigate to="/executive-overview" replace />}
              />
              <Route
                path="/executive-overview"
                element={<ExecutiveOverview />}
              />
              <Route path="/test-summary" element={<TestSummary />} />
              <Route path="/pass-fail-trends" element={<PassFailTrends />} />
              <Route
                path="/automation-coverage"
                element={<AutomationCoverage />}
              />
              <Route path="/module-results" element={<ModuleResults />} />
              <Route path="/environment-wise" element={<EnvironmentWise />} />
              <Route
                path="/browser-compatibility"
                element={<BrowserCompatibility />}
              />
              <Route path="/defect-summary" element={<DefectSummary />} />
              <Route
                path="/severity-breakdown"
                element={<SeverityBreakdown />}
              />
              <Route
                path="/failed-test-analysis"
                element={<FailedTestAnalysis />}
              />
              <Route path="/detailed-logs" element={<DetailedLogs />} />
              <Route
                path="/release-comparison"
                element={<ReleaseComparison />}
              />
              <Route
                path="/performance-tests"
                element={<PerformanceTests />}
              />
              <Route path="/test-owners" element={<TestOwners />} />
              <Route
                path="*"
                element={<Navigate to="/executive-overview" replace />}
              />
            </Routes>
          </div>
        </main>
        <Toaster position="top-right" richColors />
      </BrowserRouter>
    </div>
  );
}

export default App;
