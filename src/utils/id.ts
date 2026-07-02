function ymd(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}${m}${d}`;
}

export function generateOrderId() {
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, "0");
  return `XS${ymd()}${random}`;
}

export function generateLuggageCodes(count = 1, dormBuilding = "XX") {
  const cleanDorm = dormBuilding.replace(/[^a-zA-Z0-9\u4e00-\u9fa5]/g, "").slice(0, 4) || "XX";
  return Array.from({ length: Math.max(1, count) }, (_, index) => {
    const serial = String(index + 1).padStart(3, "0");
    return `LZ-${ymd()}-${cleanDorm}-${serial}`;
  });
}
