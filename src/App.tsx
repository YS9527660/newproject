import { HashRouter } from "react-router-dom";
import AppRoutes from "./routes";
import BottomNav from "./components/BottomNav";

export default function App() {
  return (
    <HashRouter>
      <div className="app-shell">
        <AppRoutes />
        <BottomNav />
      </div>
    </HashRouter>
  );
}
