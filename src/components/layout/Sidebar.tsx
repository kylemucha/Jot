import "./Sidebar.css";
import favicon from "../../favicon.svg";
import type { NavItem } from "../../types/navItem";
import { Link, NavLink } from "react-router-dom";
import { LayoutDashboard, Notebook, ListTodo, Pin } from "lucide-react";

  const navItems: NavItem[] = [
    {
      label: "Overview",
      path: "/",
      icon: LayoutDashboard,
    },
    {
      label: "All Notes",
      path: "/notes",
      icon: Notebook,
    },
    {
      label: "Tasks",
      path: "/tasks",
      icon: ListTodo,
    },
    {
      label: "Pinned",
      path: "/pinned",
      icon: Pin,
    },
  ];

export default function Sidebar() {
  function generateNav() {
   return navItems.map((item) => (
      <NavLink
        key={item.path}
        to={item.path}
        end
        className={({ isActive }) =>
          isActive ? "nav-link active" : "nav-link"
        }
      >
        <item.icon size={18} />
        <span>{item.label}</span>
      </NavLink>
    ));
  }

  return (
    <aside className="sidebar-layout">
      <Link to="/">
        <img src={favicon} alt="Jot home"/>
      </Link>
      <button>+ New Task</button>
      <nav className="nav-sidebar">{generateNav()}</nav>
    </aside>
  );
}
