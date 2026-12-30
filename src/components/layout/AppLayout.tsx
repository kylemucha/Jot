import Sidebar from "./Sidebar";
import Header from "./Header";
import "./AppLayout.css";
import { Outlet } from "react-router-dom";

export default function AppLayout() {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-layout">
        <Header />
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
