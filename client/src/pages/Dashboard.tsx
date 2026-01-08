import { useBankData } from '@/hooks/useBankData';
import Chart from 'react-apexcharts';
import { KPICard } from '@/components/KPICard';
import { Card } from '@/components/ui/card';
import { TrendingUp, DollarSign, Building2, BarChart3 } from 'lucide-react';

export default function Dashboard() {
  const { data, loading, error } = useBankData();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading financial data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center text-red-600">
          <p className="font-semibold">Error loading data</p>
          <p className="text-sm">{error}</p>
        </div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <p className="text-slate-600">No data available</p>
      </div>
    );
  }

  // Calculate trends and metrics
  const latestData = data[data.length - 1];
  const previousData = data[data.length - 2];

  const revenueTrend = ((latestData['Total Revenue'] - previousData['Total Revenue']) / previousData['Total Revenue']) * 100;
  const netIncomeTrend = ((latestData['Net Income'] - previousData['Net Income']) / previousData['Net Income']) * 100;
  const assetsTrend = ((latestData['Total Assets'] - previousData['Total Assets']) / previousData['Total Assets']) * 100;
  const roeTrend = latestData.ROE - previousData.ROE;

  // Prepare chart data
  const periods = data.map(d => d.Period);
  const revenues = data.map(d => d['Total Revenue']);
  const expenses = data.map(d => d['Total Expenses']);
  const netIncomes = data.map(d => d['Net Income']);
  const roa = data.map(d => d.ROA);
  const roe = data.map(d => d.ROE);
  const nim = data.map(d => d['Net Interest Margin']);

  // Revenue & Expenses Chart
  const revenueExpensesOptions = {
    chart: { type: 'area' as const, toolbar: { show: true }, sparkline: { enabled: false } },
    colors: ['#00D9FF', '#1F3A5F'],
    fill: { type: 'gradient' as const, gradient: { shadeIntensity: 1, opacityFrom: 0.45, opacityTo: 0.05 } },
    stroke: { curve: 'smooth' as const, width: 2 },
    xaxis: { categories: periods, labels: { style: { colors: '#64748B' } } },
    yaxis: { labels: { style: { colors: '#64748B' } } },
    tooltip: { theme: 'light' as const },
    legend: { position: 'top' as const },
    grid: { borderColor: '#E2E8F0' },
  };

  const revenueExpensesData = [
    { name: 'Total Revenue', data: revenues },
    { name: 'Total Expenses', data: expenses },
  ];

  // Net Income Chart
  const netIncomeOptions = {
    chart: { type: 'line' as const, toolbar: { show: true }, sparkline: { enabled: false } },
    colors: ['#00D9FF'],
    stroke: { curve: 'smooth' as const, width: 3 },
    xaxis: { categories: periods, labels: { style: { colors: '#64748B' } } },
    yaxis: { labels: { style: { colors: '#64748B' } } },
    tooltip: { theme: 'light' as const },
    grid: { borderColor: '#E2E8F0' },
    fill: { type: 'gradient' as const, gradient: { shadeIntensity: 1, opacityFrom: 0.1, opacityTo: 0.05 } },
  };

  const netIncomeData = [
    { name: 'Net Income', data: netIncomes },
  ];

  // Financial Ratios Chart
  const ratiosOptions = {
    chart: { type: 'line' as const, toolbar: { show: true }, sparkline: { enabled: false } },
    colors: ['#00D9FF', '#1F3A5F', '#A855F7'],
    stroke: { curve: 'smooth' as const, width: 2 },
    xaxis: { categories: periods, labels: { style: { colors: '#64748B' } } },
    yaxis: { labels: { style: { colors: '#64748B' } } },
    tooltip: { theme: 'light' as const },
    grid: { borderColor: '#E2E8F0' },
    legend: { position: 'top' as const },
  };

  const ratiosData = [
    { name: 'ROA (%)', data: roa },
    { name: 'ROE (%)', data: roe },
    { name: 'NIM (%)', data: nim },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-slate-900">Bank Financial Dashboard</h1>
          <p className="text-slate-600 mt-2">Quarterly financial performance from 2020 to 2025</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KPICard
            title="Total Revenue"
            value={latestData['Total Revenue']}
            unit="K"
            format="currency"
            trend={revenueTrend}
            icon={<DollarSign size={32} />}
          />
          <KPICard
            title="Net Income"
            value={latestData['Net Income']}
            unit="K"
            format="currency"
            trend={netIncomeTrend}
            icon={<TrendingUp size={32} />}
          />
          <KPICard
            title="Total Assets"
            value={latestData['Total Assets']}
            unit="K"
            format="currency"
            trend={assetsTrend}
            icon={<Building2 size={32} />}
          />
          <KPICard
            title="ROE"
            value={latestData.ROE}
            unit="%"
            format="percent"
            trend={roeTrend}
            icon={<BarChart3 size={32} />}
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Revenue & Expenses */}
          <Card className="p-6 bg-white border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Revenue & Expenses Trend</h2>
            <Chart
              options={revenueExpensesOptions}
              series={revenueExpensesData}
              type="area"
              height={300}
            />
          </Card>

          {/* Net Income */}
          <Card className="p-6 bg-white border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Net Income Progression</h2>
            <Chart
              options={netIncomeOptions}
              series={netIncomeData}
              type="line"
              height={300}
            />
          </Card>
        </div>

        {/* Financial Ratios */}
        <Card className="p-6 bg-white border-slate-200 mb-8">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Key Financial Ratios</h2>
          <Chart
            options={ratiosOptions}
            series={ratiosData}
            type="line"
            height={350}
          />
        </Card>

        {/* Detailed Metrics Table */}
        <Card className="p-6 bg-white border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Quarterly Breakdown</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 font-semibold text-slate-900">Period</th>
                  <th className="text-right py-3 px-4 font-semibold text-slate-900">Revenue</th>
                  <th className="text-right py-3 px-4 font-semibold text-slate-900">Expenses</th>
                  <th className="text-right py-3 px-4 font-semibold text-slate-900">Net Income</th>
                  <th className="text-right py-3 px-4 font-semibold text-slate-900">ROA</th>
                  <th className="text-right py-3 px-4 font-semibold text-slate-900">ROE</th>
                  <th className="text-right py-3 px-4 font-semibold text-slate-900">NIM</th>
                </tr>
              </thead>
              <tbody>
                {data.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}>
                    <td className="py-3 px-4 text-slate-900 font-medium">{row.Period}</td>
                    <td className="text-right py-3 px-4 text-slate-700">${(row['Total Revenue'] / 1000).toFixed(1)}K</td>
                    <td className="text-right py-3 px-4 text-slate-700">${(row['Total Expenses'] / 1000).toFixed(1)}K</td>
                    <td className="text-right py-3 px-4 text-teal-600 font-semibold">${(row['Net Income'] / 1000).toFixed(1)}K</td>
                    <td className="text-right py-3 px-4 text-slate-700">{row.ROA.toFixed(2)}%</td>
                    <td className="text-right py-3 px-4 text-slate-700">{row.ROE.toFixed(2)}%</td>
                    <td className="text-right py-3 px-4 text-slate-700">{row['Net Interest Margin'].toFixed(2)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
