import { Card } from "antd-mobile";
import PageHeader from "../components/PageHeader";

const rules = [
  ["交接规则", "平台仅支持楼下或指定公共地点交接，不进入寝室。用户需要提前整理好行李，并在预约时间到达交接地点。"],
  ["行李编号规则", "每件行李交接后会生成独立编号，并进行拍照和贴标。用户可以在订单详情页查看编号信息。"],
  ["寄存规则", "寄存费用按照 5 元 / 天 / 件计算。用户需在预计取回日期前后完成取件，如需延期，可联系客服处理。"],
  ["代寄规则", "代寄服务费为 15 元 / 单。物流费用以实际报价为准。拼单代寄需要等待一定数量订单集中处理。"],
  ["回收规则", "回收变现服务成交后收取 10% 服务费，未成交不收取佣金。平台会根据物品情况进行估价或协助挂售。"],
  ["赔付说明", "如出现行李遗失、错拿或明显损坏，平台将根据交接照片、行李编号、订单记录进行核查。贵重物品、现金、证件、电子设备等建议用户自行保管。"],
];

export default function ServiceRule() {
  return (
    <main className="page">
      <PageHeader back title="服务规则" />
      <div className="rule-list">
        {rules.map(([title, content]) => (
          <Card key={title} title={title}>
            <p>{content}</p>
          </Card>
        ))}
      </div>
    </main>
  );
}
