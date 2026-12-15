import api from "../../../shared/utils/api";

export async function getSellerOrders(filters, signal) {
  const res = await api.get("/seller/orders", { params: filters, signal });
  return res.data.data.orders;
}

export async function getSellerOrderStats(signal) {
  const res = await api.get("/seller/orders/stats", { signal });
  return res.data.data;
}

export async function updateSellerOrderStatus(payload) {
  const res = await api.patch("/seller/orders/item-status", payload);
  return res.data;
}
