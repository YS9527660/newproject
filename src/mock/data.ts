import type { ServiceType } from "../types/order";

export const campuses = ["青岛校区", "泰安校区", "济南校区"];

export const recycleCategories = ["书籍", "衣物", "小家电", "收纳箱", "其他"];

export const serviceIntro: Array<{
  type: ServiceType;
  title: string;
  desc: string;
  action: string;
}> = [
  {
    type: "storage",
    title: "短期寄存",
    desc: "5 元 / 天 / 件，适合暑假前、毕业前、换宿过渡期。",
    action: "我要寄存",
  },
  {
    type: "delivery",
    title: "拼单代寄",
    desc: "满 10 件集中叫物流车，预计运费降低 40%。",
    action: "我要代寄",
  },
  {
    type: "recycle",
    title: "回收变现",
    desc: "带不走的物品也能换成钱，成交后平台收取 10% 服务费。",
    action: "我要回收",
  },
];
