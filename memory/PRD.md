# QA Atlas — Executive Regression Dashboard

## Problem Statement
> "I have to develop page like for example lets say we have a regression consolidated file where it has multiple sheets multiple reports data we design a page like this like on selecting other tabs it should show that report page I already have the backend i just want the modern design and userfriendly design where it is seen by top exeuctive"

## Architecture
- **Frontend**: React 19 + react-router-dom + Recharts + Tailwind + shadcn/ui + sonner
- **Backend**: Not used (user opted to wire to their existing backend later)
- **Data**: All 14 sheets sourced from `/app/frontend/src/data/mockData.js`
- **Design system**: Swiss & High-Contrast archetype, Cabinet Grotesk + IBM Plex Sans + JetBrains Mono, brand #002FA7, semantic pass/fail/skip/blocked color tokens
- **Routing**: `/<sheet-id>` for each of the 14 tabs

## User Personas
- **Top executives / C-suite** — primary audience; need at-a-glance KPI cards and trend lines
- **QA leadership** — needs module-level drill-down, owner accountability
- **Engineering managers** — defects, severity, failed-test forensics
- **Test engineers** — detailed logs and per-API performance

## Core Requirements (Static)
- 14 distinct report views/tabs
- Modern, premium, executive-grade UI
- Tab switching changes the report shown
- Mock data is fine (no real backend integration required for MVP)

## What's Implemented (as of 2026-02-15)
- [x] Sidebar with 4 grouped categories and 14 nav items
- [x] Sticky topbar with global search, release selector, env selector, date range, notifications, export
- [x] Sonner toast on export
- [x] Executive Overview: 6 KPI cards (with delta vs previous release), trend area chart, donut, top risk modules bar, critical defects panel, highlight strip
- [x] Test Summary, Module-wise Results, Environment-wise, Browser Compatibility
- [x] Pass/Fail Trends with 3 charts, Automation Coverage with horizontal bar, Release Comparison with table+chart
- [x] Defect Summary with searchable table, Severity Breakdown with pie+stacked bar, Failed Test Analysis table
- [x] Detailed Logs (dark terminal-style) with search filter, Performance Tests with SLA headroom bars, Test Owners scorecard
- [x] All data-testids per design guidelines
- [x] Smooth fade-up route transitions
- [x] 100% testing-agent pass rate (frontend, all 14 views verified, no console errors)

## Prioritized Backlog
### P1
- Wire to real backend APIs (replace mockData.js with axios/SWR fetchers)
- Persist filter selections (release/env/date) in URL query params
- Implement actual PDF/Excel export (currently mocked via toast)

### P2
- Drill-down: clicking a KPI card or module row navigates to its filtered detail view
- Date range picker (currently static label)
- Dark mode toggle for executive presentations
- Email digest scheduling

### P3
- Real-time build status websocket
- Annotation / commenting on charts for execs
- Compare-2-builds side-by-side view

## File Map
- `/app/frontend/src/App.js` — router shell
- `/app/frontend/src/data/mockData.js` — all 14 sheets' data
- `/app/frontend/src/components/dashboard/` — Sidebar, Topbar, KPICard, StatusBadge, Panel, PageHeader, ChartTooltip
- `/app/frontend/src/views/` — 14 view components
