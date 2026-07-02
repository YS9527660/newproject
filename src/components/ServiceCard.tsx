import { Button } from "antd-mobile";
import { GiftOutline, TruckOutline, PayCircleOutline } from "antd-mobile-icons";
import { useNavigate } from "react-router-dom";
import type { ServiceType } from "../types/order";

interface ServiceCardProps {
  type: ServiceType;
  title: string;
  desc: string;
  action: string;
}

const icons: Record<ServiceType, JSX.Element> = {
  storage: <GiftOutline />,
  delivery: <TruckOutline />,
  recycle: <PayCircleOutline />,
};

export default function ServiceCard({ type, title, desc, action }: ServiceCardProps) {
  const navigate = useNavigate();

  return (
    <section className="service-card">
      <div className="service-icon">{icons[type]}</div>
      <div>
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>
      <Button block color="primary" fill="outline" onClick={() => navigate(`/order?type=${type}`)}>
        {action}
      </Button>
    </section>
  );
}
