import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button, Checkbox, DatePicker, Form, Input, Picker, Selector, Space, Stepper, Switch, TextArea, Toast } from "antd-mobile";
import PageHeader from "../components/PageHeader";
import PriceBox from "../components/PriceBox";
import { campuses, recycleCategories } from "../mock/data";
import type { Order, ServiceType } from "../types/order";
import { serviceTypeText } from "../types/order";
import { generateLuggageCodes, generateOrderId } from "../utils/id";
import { calculateStoragePrice, getServiceFeeText } from "../utils/price";
import { saveOrder } from "../utils/storage";

const phonePattern = /^1[3-9]\d{9}$/;
const serviceOptions = [
  { label: "短期寄存", value: "storage" },
  { label: "拼单代寄", value: "delivery" },
  { label: "回收变现", value: "recycle" },
];

function dateText(value?: Date) {
  return value ? value.toISOString().slice(0, 10) : "";
}

export default function OrderCreate() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const initial = (params.get("type") as ServiceType) || "storage";
  const [serviceType, setServiceType] = useState<ServiceType>(["storage", "delivery", "recycle"].includes(initial) ? initial : "storage");
  const [form] = Form.useForm();
  const [startOpen, setStartOpen] = useState(false);
  const [endOpen, setEndOpen] = useState(false);
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const luggageCount = Form.useWatch("luggageCount", form) || 1;

  const price = useMemo(() => {
    if (serviceType === "storage") return calculateStoragePrice(luggageCount, dateText(startDate), dateText(endDate));
    if (serviceType === "delivery") return 15;
    return 0;
  }, [endDate, luggageCount, serviceType, startDate]);

  const submit = async () => {
    try {
      const values = await form.validateFields();
      if (serviceType === "storage" && startDate && endDate && endDate < startDate) {
        Toast.show("预计取回日期不能早于寄存开始日期");
        return;
      }
      const id = generateOrderId();
      const count = Number(values.luggageCount || 1);
      const order: Order = {
        id,
        serviceType,
        userName: values.userName,
        phone: values.phone,
        campus: values.campus?.[0],
        dormBuilding: values.dormBuilding,
        handoverLocation: values.handoverLocation,
        luggageCount: serviceType === "recycle" ? undefined : count,
        appointmentTime: values.appointmentTime || new Date().toISOString().slice(0, 16).replace("T", " "),
        status: serviceType === "recycle" ? "estimating" : "waiting_handover",
        price,
        remark: values.remark,
        createdAt: new Date().toISOString(),
        storageStartDate: dateText(startDate) || undefined,
        storageEndDate: dateText(endDate) || undefined,
        receiverName: values.receiverName,
        receiverPhone: values.receiverPhone,
        receiverAddress: values.receiverAddress,
        destinationCity: values.destinationCity,
        acceptGroupDelivery: values.acceptGroupDelivery ?? true,
        recycleCategory: values.recycleCategory,
        recycleCount: values.recycleCount,
        recycleDescription: values.recycleDescription,
        luggageCodes: serviceType === "recycle" ? [] : generateLuggageCodes(count, values.dormBuilding),
      };
      saveOrder(order);
      Toast.show("预约提交成功");
      navigate(`/orders/${id}`);
    } catch {
      Toast.show("请检查必填信息");
    }
  };

  const commonContact = (
    <>
      <Form.Item name="userName" label="联系人姓名" rules={[{ required: true, message: "请输入联系人姓名" }]}>
        <Input placeholder="请输入姓名" />
      </Form.Item>
      <Form.Item name="phone" label="联系电话" rules={[{ required: true }, { pattern: phonePattern, message: "请输入正确手机号" }]}>
        <Input type="tel" placeholder="请输入手机号" />
      </Form.Item>
      <Form.Item name="remark" label="备注">
        <TextArea placeholder="如行李箱、被褥袋、纸箱等" rows={3} />
      </Form.Item>
    </>
  );

  return (
    <main className="page">
      <PageHeader title="提交预约" subtitle="每一步只填写必要信息，楼下交接更安心。" />
      <Selector
        className="service-selector"
        options={serviceOptions}
        value={[serviceType]}
        onChange={(value) => {
          setServiceType(value[0] as ServiceType);
          form.resetFields();
          setStartDate(undefined);
          setEndDate(undefined);
        }}
      />
      <Form form={form} layout="vertical" initialValues={{ luggageCount: 1, acceptGroupDelivery: true }} footer={<Button block color="primary" size="large" onClick={submit}>{serviceType === "storage" ? "提交寄存预约" : serviceType === "delivery" ? "提交代寄预约" : "提交回收申请"}</Button>}>
        {serviceType !== "recycle" && (
          <>
            <Form.Item name="campus" label="校区" rules={[{ required: true, message: "请选择校区" }]}>
              <Picker columns={[campuses.map((campus) => ({ label: campus, value: campus }))]}>
                {(items, { open }) => <Button onClick={open}>{items[0]?.label || "请选择校区"}</Button>}
              </Picker>
            </Form.Item>
            <Form.Item name="dormBuilding" label="宿舍楼" rules={[{ required: true, message: "请输入宿舍楼" }]}>
              <Input placeholder="如 A 区 5 号楼" />
            </Form.Item>
          </>
        )}
        <Form.Item name="handoverLocation" label="交接地点" rules={[{ required: true, message: "请输入交接地点" }]}>
          <Input placeholder="如宿舍楼下、快递点旁" />
        </Form.Item>

        {serviceType === "storage" && (
          <>
            <Form.Item name="luggageCount" label="行李数量" rules={[{ required: true }]}>
              <Stepper min={1} />
            </Form.Item>
            <Space block direction="vertical">
              <Button block onClick={() => setStartOpen(true)}>寄存开始日期：{dateText(startDate) || "请选择"}</Button>
              <Button block onClick={() => setEndOpen(true)}>预计取回日期：{dateText(endDate) || "请选择"}</Button>
            </Space>
            <DatePicker visible={startOpen} onClose={() => setStartOpen(false)} precision="day" onConfirm={setStartDate} />
            <DatePicker visible={endOpen} onClose={() => setEndOpen(false)} precision="day" onConfirm={setEndDate} />
          </>
        )}

        {serviceType === "delivery" && (
          <>
            <Form.Item name="luggageCount" label="行李数量" rules={[{ required: true }]}>
              <Stepper min={1} />
            </Form.Item>
            <Form.Item name="destinationCity" label="目的地省市" rules={[{ required: true, message: "请输入目的地" }]}>
              <Input placeholder="如山东省青岛市" />
            </Form.Item>
            <Form.Item name="receiverAddress" label="详细地址" rules={[{ required: true, message: "请输入收件地址" }]}>
              <TextArea rows={2} placeholder="请输入收件详细地址" />
            </Form.Item>
            <Form.Item name="receiverName" label="收件人姓名" rules={[{ required: true }]}>
              <Input placeholder="请输入收件人姓名" />
            </Form.Item>
            <Form.Item name="receiverPhone" label="收件人电话" rules={[{ required: true }, { pattern: phonePattern, message: "请输入正确手机号" }]}>
              <Input type="tel" placeholder="请输入收件人手机号" />
            </Form.Item>
            <Form.Item name="acceptGroupDelivery" label="接受拼单" childElementPosition="right">
              <Switch defaultChecked />
            </Form.Item>
          </>
        )}

        {serviceType === "recycle" && (
          <>
            <Form.Item name="recycleCategory" label="物品类型" rules={[{ required: true, message: "请选择物品类型" }]}>
              <Checkbox.Group>
                <Space wrap>{recycleCategories.map((item) => <Checkbox key={item} value={item}>{item}</Checkbox>)}</Space>
              </Checkbox.Group>
            </Form.Item>
            <Form.Item name="recycleCount" label="物品数量" rules={[{ required: true, message: "请输入数量" }]}>
              <Input placeholder="如 3 箱书、2 袋衣物" />
            </Form.Item>
            <Form.Item name="recycleDescription" label="物品描述" rules={[{ required: true, message: "请描述物品情况" }]}>
              <TextArea rows={3} placeholder="描述新旧程度、品牌、是否可使用等" />
            </Form.Item>
          </>
        )}

        {commonContact}
      </Form>
      <PriceBox title={serviceTypeText[serviceType]} price={price}>
        {getServiceFeeText(serviceType)}
      </PriceBox>
    </main>
  );
}
