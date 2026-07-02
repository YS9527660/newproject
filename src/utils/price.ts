export function getStorageDays(startDate?: string, endDate?: string) {
  if (!startDate || !endDate) return 0;
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diff = end.getTime() - start.getTime();
  if (Number.isNaN(diff) || diff < 0) return 0;
  return Math.max(1, Math.ceil(diff / 86400000));
}

export function calculateStoragePrice(count = 1, startDate?: string, endDate?: string) {
  return Math.max(0, count) * getStorageDays(startDate, endDate) * 5;
}

export function getServiceFeeText(type: "storage" | "delivery" | "recycle") {
  if (type === "storage") return "短期寄存按 5 元 / 天 / 件计费。";
  if (type === "delivery") return "平台收取 15 元 / 单代寄服务费，物流费以实际报价为准。";
  return "回收变现成交后收取成交额 10% 服务费，未成交不收费。";
}
