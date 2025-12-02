import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Wallet,
  PiggyBank,
  TrendingUp,
  BarChart3,
  MessageSquare,
  FileText,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import "../styles/sidebar.css";

const Sidebar = () => {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Hide sidebar on login and signup pages
  if (location.pathname === "/login" || location.pathname === "/signup") {
    return null;
  }

  const menuItems = [
    { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { path: "/transactions", label: "Transactions", icon: Wallet },
    { path: "/budgets", label: "Budgets", icon: PiggyBank },
    { path: "/goals", label: "Goals", icon: TrendingUp },
    { path: "/analytics", label: "Analytics", icon: BarChart3 },
    { path: "/forum", label: "Forum", icon: MessageSquare },
    { path: "/reports", label: "Reports", icon: FileText },
  ];

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <div className={`sidebar ${isCollapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        {!isCollapsed && <h3>Menu</h3>}
        <button className="toggle-btn" onClick={toggleSidebar} title="Toggle Sidebar">
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <div key={item.path} className="sidebar-item-wrapper" title={isCollapsed ? item.label : ""}>
              <Link
                to={item.path}
                className={`sidebar-item ${isActive ? "active" : ""}`}
              >
                <Icon size={20} />
                {!isCollapsed && <span>{item.label}</span>}
              </Link>
              {isCollapsed && <div className="tooltip">{item.label}</div>}
            </div>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
