// Centralized mock data for the Regression Executive Dashboard
// All 14 sheets/tabs derive data from this file.

export const REPORT_META = {
  project: "Atlas Banking Platform",
  release: "R-2026.02",
  build: "B-2026.02.14-rc3",
  generatedAt: "2026-02-14T18:30:00Z",
  owner: "QA Center of Excellence",
  status: "Stable",
};

export const RELEASES = [
  { id: "R-2026.02", label: "R-2026.02 (Current)" },
  { id: "R-2026.01", label: "R-2026.01" },
  { id: "R-2025.12", label: "R-2025.12" },
  { id: "R-2025.11", label: "R-2025.11" },
];

export const ENVIRONMENTS = ["Production", "Pre-Prod", "Staging", "QA", "Dev"];

export const KPI_OVERVIEW = {
  total: 4218,
  passed: 3814,
  failed: 248,
  skipped: 104,
  blocked: 52,
  passRate: 90.4,
  prevPassRate: 87.9,
  criticalDefects: 7,
  prevCriticalDefects: 12,
  automationCoverage: 78.2,
  prevAutomationCoverage: 74.6,
  avgExecutionMin: 142,
  prevAvgExecutionMin: 168,
};

// Pass/Fail trend across last 12 builds
export const TREND_DATA = [
  { build: "B01", passed: 3210, failed: 410, skipped: 180, passRate: 84.5 },
  { build: "B02", passed: 3290, failed: 380, skipped: 160, passRate: 85.9 },
  { build: "B03", passed: 3350, failed: 360, skipped: 150, passRate: 86.8 },
  { build: "B04", passed: 3422, failed: 332, skipped: 142, passRate: 87.8 },
  { build: "B05", passed: 3501, failed: 310, skipped: 132, passRate: 88.5 },
  { build: "B06", passed: 3580, failed: 290, skipped: 124, passRate: 89.2 },
  { build: "B07", passed: 3612, failed: 285, skipped: 121, passRate: 89.4 },
  { build: "B08", passed: 3688, failed: 268, skipped: 118, passRate: 89.8 },
  { build: "B09", passed: 3724, failed: 260, skipped: 116, passRate: 90.0 },
  { build: "B10", passed: 3760, failed: 256, skipped: 110, passRate: 90.2 },
  { build: "B11", passed: 3792, failed: 250, skipped: 108, passRate: 90.3 },
  { build: "B12", passed: 3814, failed: 248, skipped: 104, passRate: 90.4 },
];

export const MODULES = [
  { name: "Payments", total: 612, passed: 568, failed: 32, skipped: 12, owner: "Aarav Mehta" },
  { name: "Onboarding", total: 488, passed: 460, failed: 18, skipped: 10, owner: "Priya Shah" },
  { name: "Cards", total: 524, passed: 478, failed: 35, skipped: 11, owner: "Daniel Kim" },
  { name: "Loans", total: 396, passed: 354, failed: 30, skipped: 12, owner: "Sara Lopez" },
  { name: "Investments", total: 312, passed: 281, failed: 22, skipped: 9, owner: "Maya Iyer" },
  { name: "Fraud Engine", total: 348, passed: 312, failed: 28, skipped: 8, owner: "Hiroshi Tanaka" },
  { name: "Mobile Banking", total: 472, passed: 432, failed: 28, skipped: 12, owner: "Lucia Ferrari" },
  { name: "Internet Banking", total: 421, passed: 386, failed: 25, skipped: 10, owner: "Noah Williams" },
  { name: "Notifications", total: 218, passed: 208, failed: 6, skipped: 4, owner: "Ana García" },
  { name: "Reporting", total: 191, passed: 178, failed: 9, skipped: 4, owner: "Ravi Krishnan" },
  { name: "Customer Support", total: 156, passed: 140, failed: 10, skipped: 6, owner: "Emma Brown" },
  { name: "Compliance", total: 80, passed: 67, failed: 5, skipped: 6, owner: "Yusuf Demir" },
];

export const ENV_RESULTS = [
  { env: "Production", passed: 980, failed: 22, skipped: 18 },
  { env: "Pre-Prod", passed: 1124, failed: 58, skipped: 24 },
  { env: "Staging", passed: 870, failed: 72, skipped: 28 },
  { env: "QA", passed: 620, failed: 68, skipped: 22 },
  { env: "Dev", passed: 220, failed: 28, skipped: 12 },
];

export const BROWSERS = [
  { name: "Chrome 132", passed: 1240, failed: 48, skipped: 14, score: 95 },
  { name: "Edge 132", passed: 980, failed: 52, skipped: 12, score: 93 },
  { name: "Safari 18", passed: 720, failed: 71, skipped: 18, score: 88 },
  { name: "Firefox 134", passed: 610, failed: 44, skipped: 16, score: 91 },
  { name: "Mobile Safari", passed: 158, failed: 22, skipped: 22, score: 78 },
  { name: "Chrome Android", passed: 106, failed: 11, skipped: 22, score: 82 },
];

export const DEFECTS = [
  { id: "DEF-8821", title: "Payment gateway timeout on UPI > ₹5L", severity: "Critical", priority: "P1", module: "Payments", status: "Open", assignee: "Aarav Mehta", age: 3 },
  { id: "DEF-8815", title: "Card freeze toggle reverts after 30s", severity: "High", priority: "P1", module: "Cards", status: "In Progress", assignee: "Daniel Kim", age: 5 },
  { id: "DEF-8810", title: "Onboarding KYC OCR fails on Aadhaar v2", severity: "High", priority: "P2", module: "Onboarding", status: "Open", assignee: "Priya Shah", age: 7 },
  { id: "DEF-8802", title: "Loan EMI calculator rounding mismatch", severity: "Medium", priority: "P2", module: "Loans", status: "Open", assignee: "Sara Lopez", age: 4 },
  { id: "DEF-8798", title: "Fraud rule R-114 false positive surge", severity: "Critical", priority: "P1", module: "Fraud Engine", status: "In Progress", assignee: "Hiroshi Tanaka", age: 2 },
  { id: "DEF-8791", title: "Push notification dedupe fails iOS 18", severity: "Medium", priority: "P3", module: "Notifications", status: "Open", assignee: "Ana García", age: 9 },
  { id: "DEF-8782", title: "Investment portfolio rebalance UI flicker", severity: "Low", priority: "P3", module: "Investments", status: "Open", assignee: "Maya Iyer", age: 11 },
  { id: "DEF-8773", title: "Mobile banking session ends after biometric", severity: "High", priority: "P1", module: "Mobile Banking", status: "Open", assignee: "Lucia Ferrari", age: 6 },
  { id: "DEF-8765", title: "Compliance report export truncates rows > 50k", severity: "Medium", priority: "P2", module: "Compliance", status: "Open", assignee: "Yusuf Demir", age: 8 },
  { id: "DEF-8754", title: "Reporting dashboard timezone offset wrong", severity: "Low", priority: "P3", module: "Reporting", status: "Open", assignee: "Ravi Krishnan", age: 12 },
];

export const SEVERITY_DIST = [
  { name: "Critical", value: 7, color: "#B91C1C" },
  { name: "High", value: 38, color: "#EF4444" },
  { name: "Medium", value: 96, color: "#F59E0B" },
  { name: "Low", value: 107, color: "#64748B" },
];

export const FAILED_TESTS = [
  { id: "TC-44821", title: "Verify UPI P2M ₹5,00,001 transaction", module: "Payments", env: "Pre-Prod", duration: "2m 14s", reason: "Gateway 504 timeout", linkedDefect: "DEF-8821", lastPass: "B10", owner: "Aarav Mehta" },
  { id: "TC-44792", title: "Freeze card → spend attempt declined", module: "Cards", env: "Staging", duration: "48s", reason: "State revert after 30s", linkedDefect: "DEF-8815", lastPass: "B11", owner: "Daniel Kim" },
  { id: "TC-44755", title: "KYC OCR with new Aadhaar template", module: "Onboarding", env: "QA", duration: "1m 02s", reason: "OCR confidence < 0.7", linkedDefect: "DEF-8810", lastPass: "B09", owner: "Priya Shah" },
  { id: "TC-44712", title: "Fraud rule R-114 — legitimate card-not-present", module: "Fraud Engine", env: "Pre-Prod", duration: "37s", reason: "False positive trigger", linkedDefect: "DEF-8798", lastPass: "B11", owner: "Hiroshi Tanaka" },
  { id: "TC-44699", title: "iOS 18 push receipt dedupe", module: "Notifications", env: "Staging", duration: "1m 12s", reason: "Duplicate payload received", linkedDefect: "DEF-8791", lastPass: "B08", owner: "Ana García" },
  { id: "TC-44658", title: "EMI schedule rounding — 6.49% × 84 months", module: "Loans", env: "QA", duration: "22s", reason: "₹0.43 rounding diff", linkedDefect: "DEF-8802", lastPass: "B10", owner: "Sara Lopez" },
  { id: "TC-44641", title: "Biometric resume session > 60s background", module: "Mobile Banking", env: "Staging", duration: "1m 41s", reason: "Session token expired early", linkedDefect: "DEF-8773", lastPass: "B11", owner: "Lucia Ferrari" },
  { id: "TC-44598", title: "Export compliance report 60k rows CSV", module: "Compliance", env: "QA", duration: "4m 28s", reason: "CSV truncated at row 50,000", linkedDefect: "DEF-8765", lastPass: "B07", owner: "Yusuf Demir" },
];

export const LOGS = [
  { ts: "2026-02-14T18:24:11Z", level: "ERROR", test: "TC-44821", msg: "GatewayTimeoutException: upstream did not respond within 30000ms" },
  { ts: "2026-02-14T18:24:08Z", level: "INFO", test: "TC-44821", msg: "POST /v3/upi/p2m → 504 (request_id=a13f-77c2)" },
  { ts: "2026-02-14T18:21:45Z", level: "WARN", test: "TC-44792", msg: "Card freeze state diverged: expected=FROZEN, actual=ACTIVE after 30032ms" },
  { ts: "2026-02-14T18:19:02Z", level: "ERROR", test: "TC-44755", msg: "OCR confidence 0.61 below threshold 0.70 — Aadhaar template v2" },
  { ts: "2026-02-14T18:14:51Z", level: "ERROR", test: "TC-44712", msg: "FraudRuleR114 fired on legitimate txn (score=0.81, threshold=0.75)" },
  { ts: "2026-02-14T18:11:23Z", level: "WARN", test: "TC-44699", msg: "APNs duplicate payload — collapse-id mismatch" },
  { ts: "2026-02-14T18:07:18Z", level: "INFO", test: "TC-44658", msg: "Computed EMI 18,432.57 vs expected 18,432.14 (Δ=0.43)" },
  { ts: "2026-02-14T18:02:47Z", level: "ERROR", test: "TC-44641", msg: "JWT exp=1739545200 < now=1739545361 — token rotated late" },
  { ts: "2026-02-14T17:58:31Z", level: "ERROR", test: "TC-44598", msg: "CSV writer aborted at row=50000 — buffer overflow" },
  { ts: "2026-02-14T17:54:09Z", level: "INFO", test: "Suite-Smoke", msg: "Smoke suite completed: 124/124 passed in 8m 12s" },
  { ts: "2026-02-14T17:48:00Z", level: "INFO", test: "Runner", msg: "Build B-2026.02.14-rc3 started across 6 parallel runners" },
];

export const AUTOMATION = [
  { module: "Payments", automated: 540, manual: 72, coverage: 88.2 },
  { module: "Onboarding", automated: 410, manual: 78, coverage: 84.0 },
  { module: "Cards", automated: 442, manual: 82, coverage: 84.4 },
  { module: "Loans", automated: 308, manual: 88, coverage: 77.8 },
  { module: "Investments", automated: 226, manual: 86, coverage: 72.4 },
  { module: "Fraud Engine", automated: 271, manual: 77, coverage: 77.9 },
  { module: "Mobile Banking", automated: 372, manual: 100, coverage: 78.8 },
  { module: "Internet Banking", automated: 321, manual: 100, coverage: 76.2 },
  { module: "Notifications", automated: 162, manual: 56, coverage: 74.3 },
  { module: "Reporting", automated: 124, manual: 67, coverage: 64.9 },
  { module: "Customer Support", automated: 88, manual: 68, coverage: 56.4 },
  { module: "Compliance", automated: 36, manual: 44, coverage: 45.0 },
];

export const RELEASE_COMPARISON = [
  { release: "R-2025.11", total: 3812, passRate: 84.2, critical: 18, automation: 68.1 },
  { release: "R-2025.12", total: 3984, passRate: 86.5, critical: 14, automation: 71.4 },
  { release: "R-2026.01", total: 4102, passRate: 87.9, critical: 12, automation: 74.6 },
  { release: "R-2026.02", total: 4218, passRate: 90.4, critical: 7, automation: 78.2 },
];

export const PERFORMANCE = [
  { api: "POST /v3/upi/p2m", p50: 142, p95: 412, p99: 1820, slaMs: 800, status: "Breach" },
  { api: "GET /v2/accounts/:id/balance", p50: 38, p95: 92, p99: 168, slaMs: 250, status: "OK" },
  { api: "POST /v2/cards/:id/freeze", p50: 76, p95: 184, p99: 286, slaMs: 300, status: "OK" },
  { api: "POST /v1/onboarding/kyc-ocr", p50: 612, p95: 1240, p99: 2104, slaMs: 1500, status: "Warn" },
  { api: "POST /v1/loans/emi-calc", p50: 24, p95: 58, p99: 91, slaMs: 200, status: "OK" },
  { api: "GET /v2/fraud/score", p50: 88, p95: 178, p99: 312, slaMs: 250, status: "Warn" },
  { api: "POST /v1/notifications/push", p50: 41, p95: 102, p99: 188, slaMs: 200, status: "OK" },
  { api: "GET /v1/reports/export", p50: 1820, p95: 4210, p99: 8120, slaMs: 5000, status: "Warn" },
];

export const OWNERS = [
  { name: "Aarav Mehta", module: "Payments", owned: 612, passed: 568, failed: 32, passRate: 92.8 },
  { name: "Priya Shah", module: "Onboarding", owned: 488, passed: 460, failed: 18, passRate: 94.3 },
  { name: "Daniel Kim", module: "Cards", owned: 524, passed: 478, failed: 35, passRate: 91.2 },
  { name: "Sara Lopez", module: "Loans", owned: 396, passed: 354, failed: 30, passRate: 89.4 },
  { name: "Maya Iyer", module: "Investments", owned: 312, passed: 281, failed: 22, passRate: 90.1 },
  { name: "Hiroshi Tanaka", module: "Fraud Engine", owned: 348, passed: 312, failed: 28, passRate: 89.7 },
  { name: "Lucia Ferrari", module: "Mobile Banking", owned: 472, passed: 432, failed: 28, passRate: 91.5 },
  { name: "Noah Williams", module: "Internet Banking", owned: 421, passed: 386, failed: 25, passRate: 91.7 },
  { name: "Ana García", module: "Notifications", owned: 218, passed: 208, failed: 6, passRate: 95.4 },
  { name: "Ravi Krishnan", module: "Reporting", owned: 191, passed: 178, failed: 9, passRate: 93.2 },
  { name: "Emma Brown", module: "Customer Support", owned: 156, passed: 140, failed: 10, passRate: 89.7 },
  { name: "Yusuf Demir", module: "Compliance", owned: 80, passed: 67, failed: 5, passRate: 83.8 },
];

export const SEMANTIC_COLORS = {
  pass: "#10B981",
  fail: "#EF4444",
  skip: "#F59E0B",
  blocked: "#64748B",
  brand: "#002FA7",
};

export const NAV_GROUPS = [
  {
    name: "Overview & Summaries",
    items: [
      { id: "executive-overview", label: "Executive Overview", icon: "LayoutDashboard" },
      { id: "test-summary", label: "Test Summary", icon: "ClipboardList" },
      { id: "pass-fail-trends", label: "Pass/Fail Trends", icon: "TrendingUp" },
      { id: "automation-coverage", label: "Automation Coverage", icon: "Bot" },
    ],
  },
  {
    name: "Modules & Environments",
    items: [
      { id: "module-results", label: "Module-wise Results", icon: "Layers" },
      { id: "environment-wise", label: "Environment-wise", icon: "Server" },
      { id: "browser-compatibility", label: "Browser Compatibility", icon: "Globe" },
    ],
  },
  {
    name: "Defects & Failures",
    items: [
      { id: "defect-summary", label: "Defect Summary", icon: "Bug" },
      { id: "severity-breakdown", label: "Severity Breakdown", icon: "AlertTriangle" },
      { id: "failed-test-analysis", label: "Failed Test Analysis", icon: "XCircle" },
      { id: "detailed-logs", label: "Detailed Logs", icon: "FileText" },
    ],
  },
  {
    name: "Operations & Metadata",
    items: [
      { id: "release-comparison", label: "Release Comparison", icon: "GitCompare" },
      { id: "performance-tests", label: "Performance Tests", icon: "Gauge" },
      { id: "test-owners", label: "Test Owners", icon: "Users" },
    ],
  },
];
