import { Button, Empty } from "antd-mobile";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import OrderCard from "../components/OrderCard";
import PageHeader from "../components/PageHeader";
import type { Order } from "../types/order";
import { getOrders } from "../utils/storage";

export default function OrderList() {
  const [orders, setOrders] = useState<Order[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    setOrders(getOrders());
  }, []);

  return (
    <main className="page">
      <PageHeader title="我的订单" subtitle="交接、入库、取回进度都在这里。" />
      {orders.length === 0 ? (
        <div className="empty-block">
          <Empty description="还没有订单，快去预约你的第一单吧" />
          <Button color="primary" onClick={() => navigate("/order")}>立即下单</Button>
        </div>
      ) : (
        <div className="order-list">{orders.map((order) => <OrderCard key={order.id} order={order} />)}</div>
      )}
    </main>
  );
}
