import { Button, Toast } from "antd-mobile";
import { CheckCircleOutline, EnvironmentOutline, PictureOutline, SetOutline } from "antd-mobile-icons";
import { useNavigate } from "react-router-dom";
import ServiceCard from "../components/ServiceCard";
import { serviceIntro } from "../mock/data";

export default function Home() {
  const navigate = useNavigate();

  return (
    <main className="page home-page">
      <section className="hero">
        <div className="hero-badge">楼下交接，不进寝室</div>
        <h1>
          轻装上阵
          <span>校园智能行李管家</span>
        </h1>
        <p>毕业季、换宿舍、换校区，行李不再压垮你。</p>
        <p className="hero-note">短期寄存、拼单代寄、回收变现，一站式处理你的校园行李。</p>
        <div className="hero-actions">
          <Button color="primary" size="large" onClick={() => navigate("/order")}>
            立即预约
          </Button>
          <Button size="large" onClick={() => navigate("/service-rule")}>
            查看服务价格
          </Button>
        </div>
      </section>

      <section className="section">
        <h2>选择服务</h2>
        <div className="service-list">
          {serviceIntro.map((item) => (
            <ServiceCard key={item.type} {...item} />
          ))}
        </div>
      </section>

      <section className="trust-panel">
        <h2>安全透明的交接流程</h2>
        <div className="trust-tags">
          <span>
            <EnvironmentOutline /> 楼下交接
          </span>
          <span>
            <PictureOutline /> 拍照编号
          </span>
          <span>
            <SetOutline /> 标签入库
          </span>
          <span>
            <CheckCircleOutline /> 订单可查
          </span>
        </div>
        <p>我们只在楼下或指定公共地点交接，不进入寝室空间。每件行李交接后拍照编号、贴标入库，订单状态可随时查看。</p>
        <Button block onClick={() => { Toast.show("客服暂未接入，请联系校园运营负责人。"); }}>
          联系客服
        </Button>
      </section>
    </main>
  );
}
