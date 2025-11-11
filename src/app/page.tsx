type Expense = {
  id: number;
  merchant: string;
  category: "Housing" | "Food" | "Transport" | "Lifestyle" | "Utilities" | "Other";
  amount: number;
  date: string;
  status: "cleared" | "pending";
};

const expenses: Expense[] = [
  {
    id: 1,
    merchant: "Evergreen Grocer",
    category: "Food",
    amount: 62.4,
    date: "2024-07-02",
    status: "cleared",
  },
  {
    id: 2,
    merchant: "Metro Rent",
    category: "Housing",
    amount: 1180,
    date: "2024-07-01",
    status: "cleared",
  },
  {
    id: 3,
    merchant: "City Transit",
    category: "Transport",
    amount: 45.5,
    date: "2024-07-05",
    status: "cleared",
  },
  {
    id: 4,
    merchant: "Sunrise Energy",
    category: "Utilities",
    amount: 96.2,
    date: "2024-07-03",
    status: "cleared",
  },
  {
    id: 5,
    merchant: "Five Points Café",
    category: "Lifestyle",
    amount: 28.75,
    date: "2024-07-06",
    status: "pending",
  },
  {
    id: 6,
    merchant: "FreshSide Market",
    category: "Food",
    amount: 38.9,
    date: "2024-07-07",
    status: "cleared",
  },
  {
    id: 7,
    merchant: "HomeStream",
    category: "Lifestyle",
    amount: 14.99,
    date: "2024-07-04",
    status: "cleared",
  },
  {
    id: 8,
    merchant: "BrightNet",
    category: "Utilities",
    amount: 72.5,
    date: "2024-07-05",
    status: "pending",
  },
  {
    id: 9,
    merchant: "CycleShare",
    category: "Transport",
    amount: 19,
    date: "2024-07-02",
    status: "cleared",
  },
  {
    id: 10,
    merchant: "All-Day Deli",
    category: "Food",
    amount: 22.1,
    date: "2024-07-06",
    status: "cleared",
  },
];

const monthlyTrend = [820, 915, 980, 1025, 1190, 1225, 1330];
const categories: Expense["category"][] = [
  "Housing",
  "Food",
  "Transport",
  "Lifestyle",
  "Utilities",
  "Other",
];

const monthlyBudget = 2000;

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

const getCategoryTotals = (items: Expense[]) => {
  return categories.map((category) => ({
    category,
    total: items
      .filter((item) => item.category === category)
      .reduce((acc, item) => acc + item.amount, 0),
  }));
};

const topCategory = getCategoryTotals(expenses)
  .filter(({ total }) => total > 0)
  .sort((a, b) => b.total - a.total)[0];

const Sparkline = ({
  data,
  color = "#2563eb",
}: {
  data: number[];
  color?: string;
}) => {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const normalized = data.map((value) => (value - min) / (max - min || 1));
  const points = normalized
    .map((value, index) => {
      const x = (index / (data.length - 1)) * 100;
      const y = 100 - value * 70 - 15;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg viewBox="0 0 100 100" className="h-28 w-full">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
      <linearGradient id="spark-fill" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stopColor={`${color}22`} />
        <stop offset="100%" stopColor="transparent" />
      </linearGradient>
      <polygon
        points={`${points} 100,100 0,100`}
        fill="url(#spark-fill)"
        opacity={0.4}
      />
    </svg>
  );
};

const StatusBadge = ({ status }: { status: Expense["status"] }) => (
  <span
    className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${
      status === "cleared"
        ? "bg-emerald-100 text-emerald-600"
        : "bg-amber-100 text-amber-600"
    }`}
  >
    <span className="h-1.5 w-1.5 rounded-full bg-current" />
    {status === "cleared" ? "Cleared" : "Pending"}
  </span>
);

const budgetUsed = expenses.reduce((acc, item) => acc + item.amount, 0);
const budgetRemaining = Math.max(monthlyBudget - budgetUsed, 0);
const pendingTotal = expenses
  .filter((expense) => expense.status === "pending")
  .reduce((acc, expense) => acc + expense.amount, 0);

const categoryTotals = getCategoryTotals(expenses);
const clearedPercentage = Math.round(
  (expenses.filter((expense) => expense.status === "cleared").length /
    expenses.length) *
    100
);

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12">
        <header className="flex flex-col gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
            minimal finance
          </p>
          <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
            Expense Overview
          </h1>
          <p className="max-w-2xl text-sm text-slate-500">
            Track spending, stay on budget, and focus on the essentials with a
            calm snapshot of where your money is going this month.
          </p>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-xs uppercase tracking-widest text-slate-400">
                Total spent
              </h2>
              <span className="text-xs font-medium text-slate-400">
                {monthlyTrend.length} days
              </span>
            </div>
            <p className="mt-4 text-3xl font-semibold">
              {formatCurrency(budgetUsed)}
            </p>
            <p className="mt-2 text-xs text-slate-400">
              {formatCurrency(budgetRemaining)} remaining of {formatCurrency(monthlyBudget)}
            </p>
            <div className="mt-6 overflow-hidden rounded-xl bg-slate-100">
              <div
                className="h-2 rounded-xl bg-slate-900 transition-all"
                style={{ width: `${Math.min((budgetUsed / monthlyBudget) * 100, 100)}%` }}
              />
            </div>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-xs uppercase tracking-widest text-slate-400">
                Cleared ratio
              </h2>
              <span className="text-xs font-medium text-slate-400">vs pending</span>
            </div>
            <p className="mt-4 text-3xl font-semibold">{clearedPercentage}%</p>
            <p className="mt-2 text-xs text-slate-400">
              {formatCurrency(pendingTotal)} pending across
              {" "}
              {expenses.filter((expense) => expense.status === "pending").length}
              {" "}
              items
            </p>
            <div className="mt-6 flex gap-3 text-xs">
              <div className="flex items-center gap-2 text-slate-500">
                <span className="h-1.5 w-6 rounded-full bg-slate-900" /> cleared
              </div>
              <div className="flex items-center gap-2 text-slate-500">
                <span className="h-1.5 w-6 rounded-full bg-slate-300" /> pending
              </div>
            </div>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-xs uppercase tracking-widest text-slate-400">
                Top category
              </h2>
              <span className="text-xs font-medium text-slate-400">month to date</span>
            </div>
            <p className="mt-4 text-3xl font-semibold">
              {topCategory ? topCategory.category : "–"}
            </p>
            <p className="mt-2 text-xs text-slate-400">
              {topCategory ? formatCurrency(topCategory.total) : "No data"}
            </p>
            <div className="mt-6 space-y-2">
              {categoryTotals.map(({ category, total }) => (
                <div key={category} className="flex items-center gap-3">
                  <span className="w-24 text-xs uppercase tracking-widest text-slate-400">
                    {category}
                  </span>
                  <div className="h-1 w-full rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-slate-900"
                      style={{
                        width: `${Math.min((total / monthlyBudget) * 100 * 1.5, 100)}%`,
                      }}
                    />
                  </div>
                  <span className="text-xs text-slate-500">
                    {total > 0 ? formatCurrency(total) : "–"}
                  </span>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-xs uppercase tracking-widest text-slate-400">
                Upcoming focus
              </h2>
              <span className="text-xs font-medium text-slate-400">next 7 days</span>
            </div>
            <p className="mt-4 text-3xl font-semibold">
              {formatCurrency(pendingTotal)}
            </p>
            <p className="mt-2 text-xs text-slate-400">Settle pending items to stay even.</p>
            <ul className="mt-6 space-y-3 text-sm text-slate-500">
              {expenses
                .filter((expense) => expense.status === "pending")
                .map((expense) => (
                  <li key={expense.id} className="flex items-center justify-between">
                    <span>{expense.merchant}</span>
                    <span className="font-medium text-slate-700">
                      {formatCurrency(expense.amount)}
                    </span>
                  </li>
                ))}
            </ul>
          </article>
        </section>

        <section className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-slate-800">Daily pace</h2>
                <p className="text-xs text-slate-400">
                  Smoothed total spend by day this month
                </p>
              </div>
              <span className="text-xs text-slate-400">Updated today</span>
            </div>
            <div className="mt-6">
              <Sparkline data={monthlyTrend} />
            </div>
            <div className="mt-6 flex items-center justify-between text-xs text-slate-400">
              <span>{formatCurrency(monthlyTrend[0])}</span>
              <span>{formatCurrency(monthlyTrend[monthlyTrend.length - 1])}</span>
            </div>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-800">Budget snapshot</h2>
            <p className="mt-1 text-xs text-slate-400">
              Keep essentials covered before stretching into extras.
            </p>
            <ul className="mt-6 space-y-4 text-sm text-slate-600">
              {categoryTotals
                .filter(({ total }) => total > 0)
                .slice(0, 4)
                .map(({ category, total }) => (
                  <li key={category} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-800">{category}</p>
                      <p className="text-xs text-slate-400">
                        {((total / budgetUsed) * 100).toFixed(0)}% of spending
                      </p>
                    </div>
                    <span className="font-medium text-slate-700">
                      {formatCurrency(total)}
                    </span>
                  </li>
                ))}
            </ul>
          </article>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-sm font-semibold text-slate-800">Latest activity</h2>
              <p className="text-xs text-slate-400">Keep tabs on where the money is landing</p>
            </div>
            <div className="flex gap-2 text-xs text-slate-500">
              <span className="rounded-full bg-slate-100 px-3 py-1">This month</span>
              <span className="rounded-full px-3 py-1">Last month</span>
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-xl border border-slate-200">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50 text-left text-xs uppercase tracking-widest text-slate-500">
                <tr>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Merchant</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3 text-right">Amount</th>
                  <th className="px-4 py-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {expenses.map((expense) => (
                  <tr key={expense.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 text-slate-500">
                      {new Intl.DateTimeFormat("en-US", {
                        month: "short",
                        day: "numeric",
                      }).format(new Date(expense.date))}
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-800">
                      {expense.merchant}
                    </td>
                    <td className="px-4 py-3 text-slate-500">{expense.category}</td>
                    <td className="px-4 py-3 text-right font-medium text-slate-800">
                      {formatCurrency(expense.amount)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <StatusBadge status={expense.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
