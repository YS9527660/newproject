import { Steps } from "antd-mobile";
import type { Order, OrderStatus, ServiceType } from "../types/order";
import { orderStatusText } from "../types/order";

const flows: Record<ServiceType, OrderStatus[]> = {
  storage: ["submitted", "waiting_handover", "stored", "in_storage", "waiting_pickup", "completed"],
  delivery: ["submitted", "waiting_handover", "stored", "grouping", "shipped", "completed"],
  recycle: ["submitted", "estimating", "waiting_confirm", "completed"],
};

export default function StatusSteps({ order }: { order: Order }) {
  const steps = flows[order.serviceType];
  const current = order.status === "cancelled" ? 0 : Math.max(0, steps.indexOf(order.status));

  if (order.status === "cancelled") {
    return (
      <div className="status-cancelled">
        <strong>订单已取消</strong>
        <p>如需重新办理，请重新提交预约。</p>
      </div>
    );
  }

  return (
    <Steps current={current}>
      {steps.map((status) => (
        <Steps.Step key={status} title={orderStatusText[status]} />
      ))}
    </Steps>
  );
}
