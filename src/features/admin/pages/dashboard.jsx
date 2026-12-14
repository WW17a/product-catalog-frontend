import { lazy, Suspense, useMemo } from "react";
import { IoCartOutline } from "react-icons/io5";
import { GrCurrency } from "react-icons/gr";
import { BsShop } from "react-icons/bs";
import { HiOutlineUsers } from "react-icons/hi2";
import { useQuery } from "@tanstack/react-query";
import AnalyticalCard from "../components/analyticalCard";
import TopSelling from "../components/topSelling";
import { money } from "../../../shared/utils/currency";
import {
  getAdminOrders,
  getDashboardRevenue,
  getDashboardSummary,
  getTopCategories,
} from "../api/api";

const RevenueChart = lazy(() => import("../components/revenueChart"));
const RecentOrder = lazy(() => import("../components/recentOrder"));

const CATEGORY_COLORS = ["#2e1fb0", "#6d3df0", "#8b5cf6", "#c4b5fd"];
const QUERY_OPTS = { refetchOnWindowFocus: false, staleTime: 30 * 1000 };
const ORDERS_PARAMS = { page: 1, limit: 10 };

function Skeleton({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-2xl bg-white ${className}`}
    />
  );
}

function AdminDashboard() {
  const summaryQuery = useQuery({
    queryKey: ["admin", "dashboard", "summary"],
    queryFn: getDashboardSummary,
    ...QUERY_OPTS,
  });
  const revenueQuery = useQuery({
    queryKey: ["admin", "dashboard", "revenue"],
    queryFn: getDashboardRevenue,
    ...QUERY_OPTS,
  });
  const categoriesQuery = useQuery({
    queryKey: ["admin", "dashboard", "top-categories"],
    queryFn: getTopCategories,
    ...QUERY_OPTS,
  });
  const ordersQuery = useQuery({
    queryKey: ["admin", "orders", ORDERS_PARAMS],
    queryFn: () => getAdminOrders(ORDERS_PARAMS),
    ...QUERY_OPTS,
  });

  const summary = summaryQuery.data ?? {};
  const hasError = [
    summaryQuery,
    revenueQuery,
    categoriesQuery,
    ordersQuery,
  ].some((query) => query.isError);

  const revenue = useMemo(
    () =>
      (revenueQuery.data ?? []).map((item) => ({
        date: item.date,
        day: new Date(`${item.date}T00:00:00`).getDate(),
        revenue: item.totalPrice,
        orders: item.totalOrders,
      })),
    [revenueQuery.data],
  );

  const categoryData = useMemo(() => {
    const categories = categoriesQuery.data ?? [];
    const total = categories.reduce((sum, c) => sum + c.totalSales, 0);
    return categories.map((category, index) => ({
      name: category.category,
      percent: total ? Math.round((category.totalSales / total) * 100) : 0,
      amount: category.totalSales,
      color: CATEGORY_COLORS[index % CATEGORY_COLORS.length],
    }));
  }, [categoriesQuery.data]);

  const orders = useMemo(
    () => ordersQuery.data?.orders ?? [],
    [ordersQuery.data],
  );

  const loading = summaryQuery.isLoading;

  return (
    <div className="theme-page min-h-screen p-4 sm:p-8">
      {hasError && (
        <p
          role="alert"
          className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700"
        >
          Some dashboard data could not be loaded. Please refresh and try again.
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        <AnalyticalCard
          amount={loading ? "..." : money(summary.grossValue ?? 0)}
          icon={<GrCurrency className="size-5" />}
          title="Total Sales"
        />
        <AnalyticalCard
          amount={loading ? "..." : (summary.totalOrder ?? 0)}
          icon={<IoCartOutline className="size-5" />}
          title="Total Orders"
        />
        <AnalyticalCard
          amount={loading ? "..." : (summary.totalSeller ?? 0)}
          icon={<BsShop className="size-5" />}
          title="Total Sellers"
        />
        <AnalyticalCard
          amount={loading ? "..." : (summary.totalRgisterAccount ?? 0)}
          icon={<HiOutlineUsers className="size-5" />}
          title="Registered Customers"
        />
      </div>

      <div className="mt-8 grid w-full grid-cols-1 gap-4 xl:mt-10 xl:grid-cols-4 xl:gap-3">
        <div className="min-w-0 xl:col-span-3">
          <Suspense fallback={<Skeleton className="h-[26rem]" />}>
            <RevenueChart data={revenue} isLoading={revenueQuery.isLoading} />
          </Suspense>
        </div>
        <TopSelling
          categories={categoryData}
          isLoading={categoriesQuery.isLoading}
        />
      </div>

      <div className="mt-3">
        <Suspense fallback={<Skeleton className="h-[36rem]" />}>
          <RecentOrder orders={orders} isLoading={ordersQuery.isLoading} />
        </Suspense>
      </div>
    </div>
  );
}

export default AdminDashboard;
