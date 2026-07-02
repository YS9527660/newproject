import { AppOutline, FileOutline, UserOutline, AddCircleOutline } from "antd-mobile-icons";
import { TabBar } from "antd-mobile";
import { useLocation, useNavigate } from "react-router-dom";

const tabs = [
  { key: "/", title: "首页", icon: <AppOutline /> },
  { key: "/order", title: "下单", icon: <AddCircleOutline /> },
  { key: "/orders", title: "订单", icon: <FileOutline /> },
  { key: "/profile", title: "我的", icon: <UserOutline /> },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const activeKey = tabs.find((tab) => location.pathname === tab.key || location.pathname.startsWith(`${tab.key}/`))?.key || "/";

  return (
    <div className="bottom-nav">
      <TabBar activeKey={activeKey} onChange={(key) => navigate(key)}>
        {tabs.map((tab) => (
          <TabBar.Item key={tab.key} title={tab.title} icon={tab.icon} />
        ))}
      </TabBar>
    </div>
  );
}
