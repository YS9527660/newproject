import type { ReactNode } from "react";

interface PriceBoxProps {
  title?: string;
  price?: number;
  children?: ReactNode;
}

export default function PriceBox({ title = "费用说明", price, children }: PriceBoxProps) {
  return (
    <div className="price-box">
      <strong>{title}</strong>
      {typeof price === "number" && <span>预计费用：{price} 元</span>}
      {children && <p>{children}</p>}
    </div>
  );
}
