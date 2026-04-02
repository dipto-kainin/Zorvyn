# FinFlow - Personal Finance Dashboard

FinFlow is a responsive finance dashboard built with React + Vite. It supports role-based behavior (Admin/Viewer), transaction management, budgeting, chart-driven insights, and persistent local state.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS v4 + custom CSS variables
- ECharts (`echarts-for-react`)
- `date-fns`
- `xlsx` (Excel/CSV import)
- Context API for global app state

## Current App Structure

```text
src/
├── components/
│   ├── common/        # Reusable UI (CustomSelect, CalendarPicker, ChartInfoHint, ExcelUpload)
│   ├── echarts/       # Dashboard cards/charts (RevenueBarChart, TrendLineChart, etc.)
│   ├── layout/        # Header/top nav + mobile drawer
│   └── transactions/  # Transaction table, filters, modal
├── context/           # AppContext (state, actions, persistence)
├── data/              # Mock data, category metadata
├── pages/             # Dashboard, Transactions, Budget pages
├── utils/             # Parsing/export/theme helpers
├── App.jsx            # Page shell + page switching
└── index.css          # Theme tokens and component styles
```

## Main Features

### Navigation & Layout
- Desktop top navbar with 3 pages: Dashboard, Transactions, Budget
- Mobile hamburger drawer (50% width, smooth slide/fade transition)
- Light/Dark mode toggle
- Role switcher visible on desktop and mobile

### Dashboard
- KPI cards: Total Balance, Income, Expense, Savings Percent
- Per-KPI month selector (`All` + `MMM yyyy`)
- Balance Trend:
  - Last 12 non-zero months
  - Header value updates by hovered month (or latest month by default)
  - Shows saved/overspent for active month
- Spending Breakdown:
  - `All + month` selector
  - Responsive controls (mobile-friendly two-row header)
- Daily Trend:
  - Month selector + report download
- Financial Health:
  - `All + month` selector
  - Savings/Expense/Fixed percentages
  - Formula explanation in `?` info popover
- Top Expenses and Top Income:
  - Separate cards
  - Each has its own `All + month` selector
- Chart `?` info popovers are portal-based and viewport-safe

### Transactions
- Search, filter, sort, pagination
- Date filters with validation:
  - no future dates
  - `from <= to`
- Add/Edit modal:
  - no future transaction date allowed
  - category list switches by type (income/expense)
- Admin can add/edit/delete transactions

### Budget
- Month selector converted to `CustomSelect`
- Budget modal category selector uses `CustomSelect`
- Dropdowns in modals render to body portal to avoid clipping

### Data Import/Export
- Excel/CSV import via SheetJS
- Download report buttons in charts are height-aligned

### Persistence & Reset
- App state persists in `localStorage` under key: `finflow_state_v2`
- Admin-only full reset action in header clears local data and restores defaults
- Viewer cannot trigger reset

## Roles

| Capability | Admin | Viewer |
|---|---:|---:|
| View dashboard/transactions/budget | Yes | Yes |
| Add/Edit/Delete transactions | Yes | No |
| Manage budgets | Yes | No |
| Reset local data | Yes | No |

## Notes

- The app includes generated mock transaction data for recent months.
- Some charts use month-based selectors in `MMM yyyy` format.
- If UI changes do not appear immediately during development, restart `npm run dev`.
