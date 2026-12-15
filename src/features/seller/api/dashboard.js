import api from "../../../shared/utils/api";

export async function getSellerDashboard(signal) {
  const res = await api.get("/seller/dashboard", { signal });
  return res.data.data;
}

export async function getSellerMonthlySales(signal) {
  const res = await api.get("/seller/sales/monthly", { signal });
  return res.data.data.sales;
}

export async function getSellerInventoryHealth(signal) {
  const res = await api.get("/seller/inventory-health", { signal });
  return res.data.data;
}
