import { Card, List, Toast } from "antd-mobile";
import { FileOutline, QuestionCircleOutline, RightOutline, UserCircleOutline } from "antd-mobile-icons";
import { useNavigate } from "react-router-dom";
import PageHeader from "../components/PageHeader";

export default function Profile() {
  const navigate = useNavigate();

  return (
    <main className="page">
      <PageHeader title="我的" subtitle="管理订单、查看规则和联系客服。" />
      <Card className="profile-card">
        <UserCircleOutline />
        <div>
          <strong>校园用户</strong>
          <p>手机号：未绑定</p>
        </div>
      </Card>
      <List className="menu-list">
        <List.Item prefix={<FileOutline />} extra={<RightOutline />} onClick={() => navigate("/orders")}>我的订单</List.Item>
        <List.Item prefix={<QuestionCircleOutline />} extra={<RightOutline />} onClick={() => navigate("/faq")}>常见问题</List.Item>
        <List.Item prefix={<FileOutline />} extra={<RightOutline />} onClick={() => navigate("/service-rule")}>服务规则与赔付说明</List.Item>
        <List.Item prefix={<UserCircleOutline />} extra={<RightOutline />} onClick={() => Toast.show("客服暂未接入，请联系校园运营负责人。")}>联系客服</List.Item>
      </List>
    </main>
  );
}
