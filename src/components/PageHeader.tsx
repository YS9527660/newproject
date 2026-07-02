import { NavBar } from "antd-mobile";
import { useNavigate } from "react-router-dom";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  back?: boolean;
}

export default function PageHeader({ title, subtitle, back = false }: PageHeaderProps) {
  const navigate = useNavigate();

  return (
    <div className="page-header">
      {back ? <NavBar onBack={() => navigate(-1)}>{title}</NavBar> : <h1>{title}</h1>}
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
