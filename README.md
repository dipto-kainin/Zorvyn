# FinFlow — Finance Dashboard UI

A clean, interactive, and visually polished finance dashboard built with **React + Vite**. Accepts Excel/CSV files as data input and supports role-based UI switching, dark/light theming, and full state persistence.

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Then open **http://localhost:5173** in your browser.

---

## 🗂️ Project Structure

```
src/
├── context/
│   └── AppContext.jsx       # Global state (useReducer + localStorage)
├── data/
│   └── mockData.js          # 80+ mock transactions (Oct 2025 – Mar 2026)
├── utils/
│   ├── formatters.js        # Currency / date / aggregation helpers
│   └── excelParser.js       # SheetJS-based Excel/CSV parser + CSV/JSON export
├── components/
│   ├── layout/
│   │   ├── Sidebar.jsx      # Collapsible navigation + role switcher + theme toggle
│   │   └── Topbar.jsx       # Page header + Excel import button
│   ├── common/
│   │   ├── ExcelUpload.jsx  # Drag-and-drop Excel upload modal
│   │   └── EmptyState.jsx   # Reusable empty state
│   ├── dashboard/
│   │   ├── SummaryCard.jsx  # Animated stat card
│   │   ├── BalanceTrendChart.jsx  # Area chart (balance over time)
│   │   ├── SpendingPieChart.jsx   # Donut chart (spend by category)
│   │   └── MonthlyBarChart.jsx    # Bar chart (income vs expense)
│   ├── transactions/
│   │   ├── TransactionFilters.jsx # Search + filter + sort controls
│   │   ├── TransactionTable.jsx   # Paginated, sortable table
│   │   ├── TransactionRow.jsx     # Single table row
│   │   └── TransactionModal.jsx   # Add/Edit form modal
│   └── insights/
│       ├── InsightCard.jsx        # KPI metric card
│       └── CategoryRankList.jsx   # Ranked category bars
├── pages/
│   ├── Dashboard.jsx        # Overview with 4 cards + 4 charts
│   ├── Transactions.jsx     # Full transaction list management
│   └── Insights.jsx         # 6 KPI cards + radar + savings charts
├── App.jsx                  # Router + layout shell
└── index.css                # Full design system (CSS variables, dark/light)
```

---

## 📊 Features

### Dashboard Overview
- 4 animated summary cards: **Total Balance, Income, Expenses, Savings Rate**
- Month-over-month trend indicators (↑ / ↓)
- **Balance Trend** — cumulative area chart
- **Monthly Overview** — grouped bar chart (income vs expenses)
- **Spending Breakdown** — donut pie chart by category
- **Recent Activity** — latest 6 transactions

### Transactions
- Full list of all transactions with pagination (10/page)
- **Search** by description or category
- **Filter** by category, type (income/expense), and date range
- **Sort** by date, amount, or category (asc/desc)
- **Export** visible transactions to CSV or JSON
- **Admin only**: Add / Edit / Delete transactions via modal form

### Insights
- Highest spending category
- Best savings month
- Overspent months alert
- Month-over-month income & expense change (%)
- Savings goal progress bar (target: 30% of income)
- Monthly savings line chart
- Spending radar (top 6 categories)
- Ranked expense category list
- Ranked income source list

### Role-Based UI
| Feature                    | Admin | Viewer |
|----------------------------|:-----:|:------:|
| View all data              |  ✅  |  ✅   |
| Add transaction            |  ✅  |  ❌   |
| Edit transaction           |  ✅  |  ❌   |
| Delete transaction         |  ✅  |  ❌   |
| Export CSV/JSON            |  ✅  |  ✅   |
| Upload Excel               |  ✅  |  ✅   |

Switch roles using the **dropdown in the sidebar** or the collapsed toggle button.

---

## 📥 Excel / CSV Input

Click **"Import Excel"** in the top-right of any page to upload a spreadsheet.

**Expected columns** (case-insensitive, order doesn't matter):

| Column      | Required | Example              |
|-------------|----------|----------------------|
| Date        | ✅       | 2026-03-15 or 15/3/26|
| Amount      | ✅       | 5000                 |
| Category    | ✅       | Food & Dining        |
| Type        | ✅       | income / expense     |
| Description | optional | Grocery shopping     |

- The uploader validates every row and reports parse errors
- Invalid rows are skipped; valid rows are imported
- A preview of the first 3 rows is shown before confirming

---

## 🎨 Design Highlights

- **Dark theme by default**, with a full light theme toggle
- **Glassmorphism** cards and surfaces
- **Gradient accent colors** per card/category
- **Inter** typeface + **JetBrains Mono** for numbers
- Smooth **entrance animations** (staggered fade-in-up)
- Micro-interactions on hover (lift effect on cards)
- Fully **responsive** — sidebar collapses on tablets, hidden on mobile

---

## 💾 State Persistence

All state is saved to `localStorage` under the key `finDashState`:
- Transaction list (including any additions/edits)
- Selected role
- Theme preference
- Active filters (search excluded)

Refresh the page — everything is exactly as you left it.

---

## 🛠️ Tech Stack

| Library           | Purpose                      |
|-------------------|------------------------------|
| React 19          | UI framework                 |
| Vite              | Build tool / dev server       |
| react-router-dom  | Client-side routing           |
| recharts          | Area, Bar, Pie, Line, Radar charts |
| xlsx (SheetJS)    | Excel/CSV parsing             |
| date-fns          | Date utilities                |
| Vanilla CSS       | Styling (no Tailwind/MUI)     |

---

## ✅ Assignment Checklist

- [x] Dashboard overview with summary cards
- [x] Time-based visualization (balance trend)
- [x] Categorical visualization (spending pie chart)
- [x] Transaction list with date, amount, category, type
- [x] Simple filtering (search, category, type, date range)
- [x] Sorting (date, amount, category)
- [x] Role-based UI (Admin / Viewer)
- [x] Insights section (highest category, monthly comparison, etc.)
- [x] State management (Context + useReducer)
- [x] Dark mode ✨
- [x] Data persistence (localStorage) ✨
- [x] Export functionality (CSV + JSON) ✨
- [x] Animations & transitions ✨
- [x] Excel input ✨
