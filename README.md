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
│   └── mockData.js          # 80+ mock transactions
├── utils/
│   ├── formatters.js        # Currency / date / aggregation helpers
│   ├── excelParser.js       # SheetJS-based Excel/CSV parser + CSV/JSON export
│   └── themeColors.js       # Theme definitions
├── components/
│   ├── layout/              # Structural components (Sidebar, Header, Topbar)
│   ├── common/              # Reusable UI primitives (CustomSelect, ExcelUpload, EmptyState)
│   ├── dashboard/           # Dashboard page components
│   ├── echarts/             # ECharts wrapper components (HealthCircles, TrendLineChart, etc.)
│   └── transactions/        # Transaction page components (Tables, Filters, Modals)
├── pages/
│   ├── DashboardPage.jsx    # Dashboard view wrapper
│   ├── Dashboard.jsx        # Dashboard implementation
│   ├── TransactionsPage.jsx # Transactions view wrapper
│   └── Transactions.jsx     # Transactions implementation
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
| echarts (echarts-for-react) | Area, Bar, Pie, Line, Radar charts |
| xlsx (SheetJS)    | Excel/CSV parsing             |
| date-fns          | Date utilities                |
| Tailwind CSS v4 + Vanilla CSS | Hybrid styling system         |

---

## ✅ Assignment Checklist

- [x] Dashboard overview with summary cards
- [x] Time-based visualization (balance trend)
- [x] Categorical visualization (spending pie chart)
- [x] Transaction list with date, amount, category, type
- [x] Simple filtering (search, category, type, date range)
- [x] Sorting (date, amount, category)
- [x] Role-based UI (Admin / Viewer)
- [x] State management (Context + useReducer)
- [x] Dark mode ✨
- [x] Data persistence (localStorage) ✨
- [x] Export functionality (CSV + JSON) ✨
- [x] Animations & transitions ✨
- [x] Excel input ✨
