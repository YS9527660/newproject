import { Collapse } from "antd-mobile";
import PageHeader from "../components/PageHeader";

const faqs = [
  ["平台会进寝室吗？", "不会。平台只在宿舍楼下或用户指定的公共地点进行交接，不进入寝室空间。"],
  ["行李如何保证不丢失？", "交接后会对行李拍照、编号、贴标签，并在订单中展示对应信息，方便用户随时查看。"],
  ["寄存怎么收费？", "短期寄存按照 5 元 / 天 / 件收费，具体费用会在下单页面自动计算。"],
  ["代寄怎么收费？", "平台收取 15 元 / 单服务费，物流费用以实际报价为准。拼单满 10 件后统一叫物流车，预计可降低部分运费。"],
  ["回收怎么收费？", "回收变现服务在成交后收取成交额的 10% 作为服务费，未成交不收取佣金。"],
  ["物品损坏怎么办？", "如出现损坏或遗失，平台会根据交接照片、编号记录和订单信息进行核查处理。贵重物品建议用户自行保管。"],
];

export default function FAQ() {
  return (
    <main className="page">
      <PageHeader back title="常见问题" />
      <Collapse accordion>
        {faqs.map(([title, content]) => (
          <Collapse.Panel key={title} title={title}>
            <p className="collapse-text">{content}</p>
          </Collapse.Panel>
        ))}
      </Collapse>
    </main>
  );
}
