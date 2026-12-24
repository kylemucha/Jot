import Sidebar from "./Sidebar";
import Header from "./Header";
import "./AppLayout.css";

export default function AppLayout() {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-layout">
        <Header />
        <main className="page-content">
          <h1>Overview</h1>
          <p>your second brain</p>
        </main>
      </div>
    </div>
  );
}
