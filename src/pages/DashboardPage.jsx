import SummaryCards from '../components/dashboard/SummaryCards';
import RevenueBarChart from '../components/echarts/RevenueBarChart';
import OrderDonutChart from '../components/echarts/OrderDonutChart';
import HealthCircles from '../components/echarts/HealthCircles';
import TopTransactions from '../components/echarts/TopTransactions';
import TrendLineChart from '../components/echarts/TrendLineChart';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-[1400px] mx-auto">
      {/* 1. Summary Cards (Top Metrics) */}
      <SummaryCards />

      {/* 2. Middle Row: Bar Chart & Donut Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex min-h-[400px]">
          <RevenueBarChart />
        </div>
        <div className="lg:col-span-1 flex min-h-[400px]">
          <OrderDonutChart />
        </div>
      </div>

      {/* 3. Bottom Row: Circles, Transaction List, Line Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2  flex min-h-[380px]">
          <TrendLineChart />
        </div>

        <div className="flex min-h-[380px]">
          <HealthCircles />
        </div>
      </div>

      {/* 4. Top transactions split by type */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="flex min-h-[380px]">
          <TopTransactions type="expense" />
        </div>
        <div className="flex min-h-[380px]">
          <TopTransactions type="income" />
        </div>
      </div>
    </div>
  );
}
