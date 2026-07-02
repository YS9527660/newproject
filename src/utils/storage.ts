import type { Order, OrderStatus } from "../types/order";

const ORDER_KEY = "campus_luggage_orders";

export function getOrders(): Order[] {
  try {
    const raw = localStorage.getItem(ORDER_KEY);
    return raw ? (JSON.parse(raw) as Order[]) : [];
  } catch {
    return [];
  }
}

export function saveOrder(order: Order) {
  const orders = [order, ...getOrders()];
  localStorage.setItem(ORDER_KEY, JSON.stringify(orders));
}

export function findOrderById(id: string) {
  return getOrders().find((order) => order.id === id);
}

export function updateOrderStatus(id: string, status: OrderStatus) {
  const orders = getOrders().map((order) => (order.id === id ? { ...order, status } : order));
  localStorage.setItem(ORDER_KEY, JSON.stringify(orders));
}

export function cancelOrder(id: string) {
  updateOrderStatus(id, "cancelled");
}
