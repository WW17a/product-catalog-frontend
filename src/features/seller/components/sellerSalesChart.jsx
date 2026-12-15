import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function SellerSalesChart({ data, isLoading, isError }) {
  return (
    <article
      className="min-h-[360px] min-w-0 rounded-2xl border border-slate-800 p-3 shadow-sm md:p-4 lg:p-6"
      style={{ background: "var(--workspace-surface)" }}
    >
      <div className="mb-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center md:mb-8">
        <h2
          id="seller-sales-chart-heading"
          className="m-0 text-base font-bold tracking-tight text-slate-100 md:text-lg"
        >
          Sales &amp; Order Volume
        </h2>
      </div>
      <div className="relative h-[260px] w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            accessibilityLayer
            aria-label="Monthly sales and order volume"
            aria-describedby="seller-sales-chart-summary"
            margin={{ top: 10, right: 0, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient
                id="sellerSalesGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="5%" stopColor="#818CF8" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#818CF8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#334155"
            />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "#94A3B8", fontWeight: 600 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "#94A3B8", fontWeight: 600 }}
            />
            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "none",
                background: "#1E293B",
                color: "#F1F5F9",
                boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.3)",
              }}
            />
            <Area
              type="monotone"
              dataKey="sales"
              stroke="#818CF8"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#sellerSalesGradient)"
            />
            <Area
              type="monotone"
              dataKey="orders"
              stroke="#A78BFA"
              strokeWidth={2}
              fill="none"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <p id="seller-sales-chart-summary" className="sr-only">
        Monthly sales and order totals are shown in the accompanying data table.
      </p>
      <table className="sr-only">
        <caption>Monthly sales and order volume</caption>
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Sales</th>
            <th scope="col">Orders</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={`${item.year}-${item.month}`}>
              <th scope="row">{item.name}</th>
              <td>{item.sales}</td>
              <td>{item.orders}</td>
            </tr>
          ))}
          {isLoading && (
            <tr>
              <td colSpan={3}>Loading sales data</td>
            </tr>
          )}
          {isError && (
            <tr>
              <td colSpan={3}>Sales data could not be loaded.</td>
            </tr>
          )}
        </tbody>
      </table>
    </article>
  );
}

export default SellerSalesChart;
