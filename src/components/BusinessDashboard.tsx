import React, { useState, useMemo } from 'react';
import { Lightbulb, TrendingUp, ArrowDown, ArrowUp, Info, Store, PiggyBank, PlusCircle, MinusCircle, Receipt, X, Activity } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { FinancialRecord } from '../types';

interface BusinessDashboardProps {
  financialRecords: FinancialRecord[];
  onAddRecord: (record: Omit<FinancialRecord, 'id' | 'date'>) => void;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: any[];
  label?: string;
  metricType: 'daily' | 'cumulative';
}

const ChartCustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload, metricType }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-[#FAF7F2] border border-[#E8E2D5] p-3 rounded-xl shadow-lg text-xs space-y-1.5 z-50 min-w-[160px]">
        <p className="font-bold text-[#1B4D3E] text-xs pb-1 border-b border-[#E8E2D5]">
          {data.dateStr} {data.isToday ? '(Today)' : ''}
        </p>
        <div className="space-y-1">
          <div className="flex justify-between items-center gap-3">
            <span className="text-[#5A554E]">Daily Profit:</span>
            <span className="font-bold text-[#1B4D3E]">₦{data.dailyProfit.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center gap-3">
            <span className="text-[#5A554E]">Income:</span>
            <span className="font-medium text-[#2A9D8F]">₦{data.income.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center gap-3">
            <span className="text-[#5A554E]">Expense:</span>
            <span className="font-medium text-[#C85A32]">₦{data.expense.toLocaleString()}</span>
          </div>
          {metricType === 'cumulative' && (
            <div className="flex justify-between items-center gap-3 pt-1 border-t border-[#E8E2D5]/60">
              <span className="text-[#5A554E] font-semibold">Cumulative:</span>
              <span className="font-bold text-[#1B4D3E]">₦{data.cumulativeProfit.toLocaleString()}</span>
            </div>
          )}
        </div>
      </div>
    );
  }
  return null;
};

export const BusinessDashboard: React.FC<BusinessDashboardProps> = ({
  financialRecords,
  onAddRecord
}) => {
  const [showAddModal, setShowAddModal] = useState<'income' | 'expense' | null>(null);
  const [amountInput, setAmountInput] = useState('');
  const [categoryInput, setCategoryInput] = useState('');
  const [descInput, setDescInput] = useState('');
  const [savedGoalAmount, setSavedGoalAmount] = useState(650000);
  const [chartMetric, setChartMetric] = useState<'daily' | 'cumulative'>('daily');

  // Calculate totals from live records
  const totalIncome = financialRecords
    .filter((r) => r.type === 'income')
    .reduce((sum, r) => sum + r.amount, 0);

  const totalExpense = financialRecords
    .filter((r) => r.type === 'expense')
    .reduce((sum, r) => sum + r.amount, 0);

  const estimatedProfit = 145000 + (totalIncome - totalExpense);

  // Generate 30-day profit trends based on historical baseline and live financialRecords
  const chartData = useMemo(() => {
    const baseProfits = [
      3200, 3800, 4100, 3500, 4600, 4200, 5000, 4800, 5200, 4900,
      5500, 5100, 5800, 6000, 5400, 6200, 5900, 6500, 6100, 6800,
      6400, 7100, 6900, 7300, 7000, 7500, 7200, 7800, 7400, 4800
    ];

    const baseIncomes = [
      7500, 8200, 9000, 8000, 9500, 8800, 10200, 9800, 10500, 10000,
      11000, 10400, 11500, 12000, 11200, 12500, 12100, 13000, 12400, 13500,
      12800, 14000, 13600, 14200, 13800, 14800, 14200, 15000, 14500, 9800
    ];

    const days = [];
    const now = new Date();
    let cumulative = 0;

    for (let i = 29; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const dayIndex = 29 - i;

      const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      const isToday = i === 0;

      let dailyInc = baseIncomes[dayIndex];
      let dailyExp = dailyInc - baseProfits[dayIndex];

      // If today, incorporate live financialRecords
      if (isToday) {
        financialRecords.forEach((rec) => {
          if (rec.type === 'income') {
            dailyInc += rec.amount;
          } else if (rec.type === 'expense') {
            dailyExp += rec.amount;
          }
        });
      }

      const netProfit = dailyInc - dailyExp;
      cumulative += netProfit;

      days.push({
        dayLabel: isToday ? 'Today' : dateStr,
        dateStr,
        dailyProfit: netProfit,
        cumulativeProfit: cumulative,
        income: dailyInc,
        expense: dailyExp,
        isToday
      });
    }

    return days;
  }, [financialRecords]);

  const total30DayProfit = useMemo(() => {
    return chartData.reduce((sum, d) => sum + d.dailyProfit, 0);
  }, [chartData]);

  const avgDailyProfit = useMemo(() => {
    return Math.round(total30DayProfit / 30);
  }, [total30DayProfit]);

  const maxDailyProfit = useMemo(() => {
    return Math.max(...chartData.map((d) => d.dailyProfit));
  }, [chartData]);

  const handleSubmitRecord = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(amountInput);
    if (!amt || !showAddModal) return;

    onAddRecord({
      type: showAddModal,
      amount: amt,
      category: categoryInput || (showAddModal === 'income' ? 'Store Sales' : 'Expense'),
      description: descInput || 'Logged from Business Dashboard'
    });

    // Reset & Close
    setAmountInput('');
    setCategoryInput('');
    setDescInput('');
    setShowAddModal(null);
  };

  const handleQuickSaveGoal = () => {
    setSavedGoalAmount((prev) => Math.min(1000000, prev + 5000));
  };

  return (
    <main className="pt-18 pb-32 px-5 max-w-[600px] mx-auto space-y-4">
      {/* Welcome Insight Banner */}
      <section className="mt-2">
        <div className="bg-[#1B4D3E] p-4 rounded-xl text-[#A7F3D0] shadow-xs flex items-center gap-3 border border-[#2A9D8F]/30">
          <Lightbulb className="w-7 h-7 text-[#E5A93B] shrink-0 fill-[#E5A93B]/20" />
          <p className="font-semibold text-xs leading-snug">
            You've saved 15% more this month! Keep going, Mama Ngozi.
          </p>
        </div>
      </section>

      {/* Main Profit Card */}
      <section className="artistic-card rounded-xl p-4 overflow-hidden relative">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h2 className="text-[11px] font-bold text-[#5A554E] uppercase tracking-wider">
              Monthly Estimated Profit
            </h2>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="font-['Syne'] text-3xl font-extrabold text-[#1B4D3E] tracking-tight">
                ₦{estimatedProfit.toLocaleString()}
              </span>
            </div>
          </div>
          <div className="artistic-badge-emerald px-2.5 py-1 rounded-full flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-[#1B4D3E]" />
            <span className="text-[#1B4D3E] font-bold text-xs">+8.2%</span>
          </div>
        </div>

        {/* Trend Line Bar Graph Simulation */}
        <div className="h-20 w-full mt-4 flex items-end gap-1.5 pt-2">
          <div className="flex-1 bg-[#1B4D3E]/15 h-[30%] rounded-t-sm" />
          <div className="flex-1 bg-[#1B4D3E]/20 h-[45%] rounded-t-sm" />
          <div className="flex-1 bg-[#1B4D3E]/20 h-[35%] rounded-t-sm" />
          <div className="flex-1 bg-[#1B4D3E]/30 h-[60%] rounded-t-sm" />
          <div className="flex-1 bg-[#1B4D3E]/40 h-[55%] rounded-t-sm" />
          <div className="flex-1 bg-[#1B4D3E]/60 h-[80%] rounded-t-sm" />
          <div className="flex-1 bg-[#1B4D3E] h-[95%] rounded-t-sm shadow-2xs" />
        </div>
      </section>

      {/* 30-Day Profit Trend Chart with Recharts */}
      <section className="artistic-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#1B4D3E]" />
              <h3 className="font-['Syne'] font-bold text-base text-[#1C1B1B]">
                30-Day Profit Trend
              </h3>
            </div>
            <p className="text-xs text-[#5A554E] mt-0.5">
              Based on daily sales, expenses, and live transaction logs
            </p>
          </div>

          {/* Metric Toggle */}
          <div className="flex bg-[#E8E2D5]/50 p-1 rounded-xl text-xs font-semibold self-start sm:self-auto border border-[#E8E2D5]">
            <button
              onClick={() => setChartMetric('daily')}
              className={`px-3 py-1 rounded-lg transition-all ${
                chartMetric === 'daily'
                  ? 'bg-[#1B4D3E] text-white shadow-2xs'
                  : 'text-[#5A554E] hover:text-[#1C1B1B]'
              }`}
            >
              Daily Net
            </button>
            <button
              onClick={() => setChartMetric('cumulative')}
              className={`px-3 py-1 rounded-lg transition-all ${
                chartMetric === 'cumulative'
                  ? 'bg-[#1B4D3E] text-white shadow-2xs'
                  : 'text-[#5A554E] hover:text-[#1C1B1B]'
              }`}
            >
              Cumulative
            </button>
          </div>
        </div>

        {/* Summary metrics row */}
        <div className="grid grid-cols-3 gap-2 pt-1 pb-2 border-y border-[#E8E2D5]/60 text-xs">
          <div>
            <span className="text-[10px] text-[#5A554E] block uppercase font-medium">30-Day Total</span>
            <span className="font-['Syne'] font-bold text-sm text-[#1B4D3E]">
              ₦{total30DayProfit.toLocaleString()}
            </span>
          </div>
          <div>
            <span className="text-[10px] text-[#5A554E] block uppercase font-medium">Daily Avg</span>
            <span className="font-['Syne'] font-bold text-sm text-[#2A9D8F]">
              ₦{avgDailyProfit.toLocaleString()}
            </span>
          </div>
          <div>
            <span className="text-[10px] text-[#5A554E] block uppercase font-medium">Peak Day</span>
            <span className="font-['Syne'] font-bold text-sm text-[#C85A32]">
              ₦{maxDailyProfit.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Recharts Chart */}
        <div className="w-full h-56 pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="profitGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1B4D3E" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#1B4D3E" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="cumGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2A9D8F" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#2A9D8F" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8E2D5" vertical={false} />
              <XAxis
                dataKey="dayLabel"
                stroke="#8C857B"
                fontSize={10}
                tickLine={false}
                axisLine={{ stroke: '#E8E2D5' }}
                interval={5}
              />
              <YAxis
                stroke="#8C857B"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                tickFormatter={(val) => `₦${val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val}`}
              />
              <Tooltip content={<ChartCustomTooltip metricType={chartMetric} />} />
              <Area
                type="monotone"
                dataKey={chartMetric === 'daily' ? 'dailyProfit' : 'cumulativeProfit'}
                stroke={chartMetric === 'daily' ? '#1B4D3E' : '#2A9D8F'}
                strokeWidth={2.5}
                fillOpacity={1}
                fill={chartMetric === 'daily' ? 'url(#profitGrad)' : 'url(#cumGrad)'}
                activeDot={{
                  r: 6,
                  fill: chartMetric === 'daily' ? '#1B4D3E' : '#2A9D8F',
                  stroke: '#FAF7F2',
                  strokeWidth: 2
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Daily Stats Bento */}
      <section className="grid grid-cols-2 gap-3">
        <div className="artistic-card rounded-xl p-4 flex flex-col justify-between min-h-[110px]">
          <div className="flex items-center gap-1.5 text-[#5A554E]">
            <ArrowDown className="w-4 h-4 text-[#2A9D8F]" />
            <span className="text-xs font-semibold">Daily Income</span>
          </div>
          <div className="mt-2">
            <span className="font-['Syne'] text-xl font-bold text-[#1C1B1B]">
              ₦{(5000 + totalIncome).toLocaleString()}
            </span>
            <p className="text-[10px] text-[#5A554E] mt-0.5">Today's Total</p>
          </div>
        </div>

        <div className="artistic-card rounded-xl p-4 flex flex-col justify-between min-h-[110px]">
          <div className="flex items-center gap-1.5 text-[#5A554E]">
            <ArrowUp className="w-4 h-4 text-[#C85A32]" />
            <span className="text-xs font-semibold">Daily Expenses</span>
          </div>
          <div className="mt-2">
            <span className="font-['Syne'] text-xl font-bold text-[#1C1B1B]">
              ₦{(2500 + totalExpense).toLocaleString()}
            </span>
            <p className="text-[10px] text-[#5A554E] mt-0.5">Today's Total</p>
          </div>
        </div>
      </section>

      {/* Comparison Chart Section */}
      <section className="artistic-card rounded-xl p-4 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-['Syne'] font-bold text-sm text-[#1C1B1B]">
            This month vs Last month
          </h3>
          <Info className="w-4 h-4 text-[#5A554E]" />
        </div>
        <div className="space-y-3">
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-[#5A554E]">
              <span>This Month</span>
              <span className="font-bold text-[#1C1B1B]">₦420,000</span>
            </div>
            <div className="w-full bg-[#E8E2D5] h-2.5 rounded-full overflow-hidden">
              <div className="bg-[#1B4D3E] h-full rounded-full w-[85%]" />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs text-[#5A554E]">
              <span>Last Month</span>
              <span className="font-bold text-[#1C1B1B]">₦365,000</span>
            </div>
            <div className="w-full bg-[#E8E2D5] h-2.5 rounded-full overflow-hidden">
              <div className="bg-[#8C857B] h-full rounded-full w-[70%]" />
            </div>
          </div>
        </div>
      </section>

      {/* Goal Progress Card */}
      <section className="artistic-card rounded-xl p-4 relative overflow-hidden space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#FED7AA]/40 border border-[#E8E2D5] flex items-center justify-center text-[#C85A32]">
              <Store className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-xs text-[#1C1B1B]">New Shop Fund</h3>
              <p className="text-[11px] text-[#5A554E]">
                {Math.round((savedGoalAmount / 1000000) * 100)}% complete
              </p>
            </div>
          </div>
          <button
            onClick={handleQuickSaveGoal}
            className="bg-[#C85A32] text-white font-bold text-xs px-3.5 py-2 rounded-lg active:scale-95 transition-transform flex items-center gap-1.5 shadow-2xs hover:bg-[#B34B24]"
          >
            <PiggyBank className="w-4 h-4" />
            <span>+₦5,000 Save</span>
          </button>
        </div>

        <div className="w-full bg-[#E8E2D5] h-3.5 rounded-full overflow-hidden">
          <div
            className="bg-[#C85A32] h-full rounded-full transition-all duration-500 shadow-2xs"
            style={{ width: `${Math.min(100, (savedGoalAmount / 1000000) * 100)}%` }}
          />
        </div>

        <div className="flex justify-between text-xs">
          <span className="text-[#5A554E]">₦{savedGoalAmount.toLocaleString()} saved</span>
          <span className="font-bold text-[#1C1B1B]">Goal: ₦1,000,000</span>
        </div>
      </section>

      {/* Action Grid */}
      <section className="grid grid-cols-2 gap-3">
        <button
          onClick={() => setShowAddModal('income')}
          className="flex flex-col items-center justify-center p-4 bg-white border-2 border-[#2A9D8F] rounded-xl text-[#2A9D8F] hover:bg-[#2A9D8F]/5 active:scale-95 transition-all shadow-2xs"
        >
          <PlusCircle className="w-8 h-8 mb-1" />
          <span className="font-bold text-xs">Add Income</span>
        </button>

        <button
          onClick={() => setShowAddModal('expense')}
          className="flex flex-col items-center justify-center p-4 bg-white border-2 border-[#C85A32] rounded-xl text-[#C85A32] hover:bg-[#C85A32]/5 active:scale-95 transition-all shadow-2xs"
        >
          <MinusCircle className="w-8 h-8 mb-1" />
          <span className="font-bold text-xs">Add Expense</span>
        </button>
      </section>

      {/* Recent Records List */}
      {financialRecords.length > 0 && (
        <section className="artistic-card rounded-xl p-4 space-y-3">
          <h4 className="font-bold text-xs text-[#5A554E] uppercase tracking-wider">
            Today's Logged Transactions
          </h4>
          <div className="space-y-2 divide-y divide-[#E8E2D5]">
            {financialRecords.map((r) => (
              <div key={r.id} className="pt-2 flex justify-between items-center text-xs">
                <div>
                  <p className="font-semibold text-[#1C1B1B]">{r.category}</p>
                  <p className="text-[10px] text-[#5A554E]">{r.description}</p>
                </div>
                <span
                  className={`font-bold ${r.type === 'income' ? 'text-[#2A9D8F]' : 'text-[#C85A32]'}`}
                >
                  {r.type === 'income' ? '+' : '-'}₦{r.amount.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Floating Receipt/Quick Log Button */}
      <div className="fixed bottom-24 right-5 z-30">
        <button
          onClick={() => setShowAddModal('income')}
          className="w-13 h-13 bg-[#1B4D3E] text-white rounded-2xl shadow-xl flex items-center justify-center active:scale-95 transition-transform border border-[#2A9D8F]"
          title="Quick Record"
        >
          <Receipt className="w-6 h-6" />
        </button>
      </div>

      {/* Modal for Adding Income or Expense */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FAF7F2] rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-2xl relative animate-in fade-in zoom-in-95 border border-[#E8E2D5]">
            <button
              onClick={() => setShowAddModal(null)}
              className="absolute top-4 right-4 text-[#5A554E] hover:text-[#1C1B1B]"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-['Syne'] font-bold text-lg text-[#1C1B1B] capitalize">
              Add {showAddModal}
            </h3>

            <form onSubmit={handleSubmitRecord} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#5A554E] mb-1">
                  Amount (₦)
                </label>
                <input
                  type="number"
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-[#E8E2D5] bg-white rounded-xl font-bold text-base focus:border-[#1B4D3E] focus:outline-none"
                  placeholder="e.g. 5000"
                  required
                  min="100"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#5A554E] mb-1">
                  Category
                </label>
                <input
                  type="text"
                  value={categoryInput}
                  onChange={(e) => setCategoryInput(e.target.value)}
                  className="w-full px-4 py-2 border border-[#E8E2D5] bg-white rounded-xl text-xs focus:border-[#1B4D3E] focus:outline-none"
                  placeholder={
                    showAddModal === 'income' ? 'e.g. Store Sales, Market Wholesale' : 'e.g. Transport, Goods Purchase'
                  }
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#5A554E] mb-1">
                  Note / Description
                </label>
                <input
                  type="text"
                  value={descInput}
                  onChange={(e) => setDescInput(e.target.value)}
                  className="w-full px-4 py-2 border border-[#E8E2D5] bg-white rounded-xl text-xs focus:border-[#1B4D3E] focus:outline-none"
                  placeholder="Brief note..."
                />
              </div>

              <button
                type="submit"
                className={`w-full py-3 text-white font-bold text-sm rounded-xl transition-all shadow-md mt-2 ${
                  showAddModal === 'income'
                    ? 'bg-[#2A9D8F] hover:bg-[#218176]'
                    : 'bg-[#C85A32] hover:bg-[#B34B24]'
                }`}
              >
                Save {showAddModal === 'income' ? 'Income' : 'Expense'}
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};
