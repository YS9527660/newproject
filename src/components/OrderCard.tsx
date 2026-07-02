import { Card, Tag } from "antd-mobile";
import { useNavigate } from "react-router-dom";
import type { Order } from "../types/order";
import { orderStatusText, serviceTypeText } from "../types/order";

export default function OrderCard({ order }: { order: Order }) {
  const navigate = useNavigate();

  return (
    <Card className="order-card" onClick={() => navigate(`/orders/${order.id}`)}>
      <div className="order-card-top">
        <strong>{order.id}</strong>
        <Tag color={order.status === "cancelled" ? "default" : "primary"}>{orderStatusText[order.status]}</Tag>
      </div>
      <div className="info-grid">
        <span>服务类型</span>
        <b>{serviceTypeText[order.serviceType]}</b>
        <span>行李数量</span>
        <b>{order.luggageCount ? `${order.luggageCount} 件` : order.recycleCount || "-"}</b>
        <span>交接地点</span>
        <b>{order.handoverLocation}</b>
        <span>预约时间</span>
        <b>{order.appointmentTime || order.createdAt.slice(0, 10)}</b>
        <span>预计费用</span>
        <b>{order.price} 元</b>
      </div>
    </Card>
  );
}
