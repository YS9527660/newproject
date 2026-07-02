import { Navigate, Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import OrderCreate from "../pages/OrderCreate";
import OrderList from "../pages/OrderList";
import OrderDetail from "../pages/OrderDetail";
import Profile from "../pages/Profile";
import FAQ from "../pages/FAQ";
import ServiceRule from "../pages/ServiceRule";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/order" element={<OrderCreate />} />
      <Route path="/orders" element={<OrderList />} />
      <Route path="/orders/:id" element={<OrderDetail />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/faq" element={<FAQ />} />
      <Route path="/service-rule" element={<ServiceRule />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
