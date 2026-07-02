import { Button, Card, Dialog, Toast } from "antd-mobile";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import PriceBox from "../components/PriceBox";
import StatusSteps from "../components/StatusSteps";
import type { Order } from "../types/order";
import { orderStatusText, serviceTypeText } from "../types/order";
import { cancelOrder, findOrderById } from "../utils/storage";

function Field({ label, value }: { label: string; value?: string | number | boolean | string[] }) {
  if (value === undefined || value === "" || (Array.isArray(value) && value.length === 0)) return null;
  return (
    <>
      <span>{label}</span>
      <b>{Array.isArray(value) ? value.join("、") : typeof value === "boolean" ? (value ? "是" : "否") : value}</b>
    </>
  );
}

export default function OrderDetail() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | undefined>();

  useEffect(() => {
    setOrder(findOrderById(id));
  }, [id]);

  if (!order) {
    return (
      <main className="page">
        <PageHeader back title="订单详情" />
        <Card>未找到该订单</Card>
      </main>
    );
  }

  const handleCancel = async () => {
    const ok = await Dialog.confirm({ content: "确认取消该订单吗？" });
    if (!ok) return;
    cancelOrder(order.id);
    const next = findOrderById(order.id);
    setOrder(next);
    Toast.show("订单已取消");
  };

  return (
    <main className="page detail-page">
      <PageHeader back title="订单详情" />
      <Card className="detail-card">
        <div className="order-title">
          <strong>{order.id}</strong>
          <span>{orderStatusText[order.status]}</span>
        </div>
        <div className="info-grid">
          <Field label="服务类型" value={serviceTypeText[order.serviceType]} />
          <Field label="联系人" value={order.userName} />
          <Field label="联系电话" value={order.phone} />
          <Field label="校区" value={order.campus} />
          <Field label="宿舍楼" value={order.dormBuilding} />
          <Field label="交接地点" value={order.handoverLocation} />
          <Field label="行李数量" value={order.luggageCount ? `${order.luggageCount} 件` : undefined} />
          <Field label="寄存开始" value={order.storageStartDate} />
          <Field label="预计取回" value={order.storageEndDate} />
          <Field label="目的地" value={order.destinationCity} />
          <Field label="收件人" value={order.receiverName} />
          <Field label="收件电话" value={order.receiverPhone} />
          <Field label="收件地址" value={order.receiverAddress} />
          <Field label="接受拼单" value={order.acceptGroupDelivery} />
          <Field label="物品类型" value={order.recycleCategory} />
          <Field label="物品数量" value={order.recycleCount} />
          <Field label="物品描述" value={order.recycleDescription} />
          <Field label="备注" value={order.remark} />
        </div>
      </Card>

      <Card title="行李编号">
        {order.luggageCodes?.length ? <div className="code-list">{order.luggageCodes.map((code) => <span key={code}>{code}</span>)}</div> : <p>回收订单成交后生成物品处理记录。</p>}
      </Card>

      <Card title="服务流程">
        <StatusSteps order={order} />
      </Card>

      <PriceBox price={order.price}>最终费用以平台确认或物流实际报价为准。</PriceBox>

      <div className="sticky-actions">
        <Button block onClick={() => { Toast.show("客服暂未接入，请联系校园运营负责人。"); }}>联系客服</Button>
        <Button block color="danger" fill="outline" disabled={order.status === "cancelled"} onClick={handleCancel}>取消订单</Button>
      </div>
      <Button block fill="none" onClick={() => navigate("/orders")}>返回订单列表</Button>
    </main>
  );
}
