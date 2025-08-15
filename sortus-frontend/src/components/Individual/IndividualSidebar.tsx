import { useState } from "react";
import {
  Home,
  LayoutGrid,
  History,
  ClipboardList,
  Truck,
  Coins,
  User,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const items = [
  { id: "home", label: "Back to Home", to: "/", Icon: Home },
  { id: "dashboard", label: "Dashboard", to: "/dashboard", Icon: LayoutGrid },
  { id: "order_history", label: "Order History", to: "/order-history", Icon: History },
  { id: "price_list", label: "Price List", to: "/pricelist", Icon: ClipboardList },
  { id: "schedule_pickup", label: "Schedule Pickup", to: "/submit-e-waste", Icon: Truck },
  { id: "redeem_points", label: "Redeem Points", to: "/redeem-points", Icon: Coins },
  { id: "profile", label: "Profile", to: "/profile", Icon: User },
];

type SidebarProps = {
  collapsed?: boolean;
  onToggle?: (collapsed: boolean) => void;
};

const Sidebar: React.FC<SidebarProps> = ({ collapsed: controlledCollapsed, onToggle }) => {
  const [internalCollapsed, setInternalCollapsed] = useState(true);
  const collapsed = controlledCollapsed ?? internalCollapsed;

  const toggle = () => {
    const next = !collapsed;
    if (onToggle) onToggle(next);
    else setInternalCollapsed(next);
  };

  const width = collapsed ? 64 : 240;

  return (
    <>
      <aside
        aria-label="sidebar"
        className="fixed shadow-lg z-50 flex flex-col text-white transition-all duration-300"
        style={{
          top: 100,
          left: 0,
          width,
          borderTopRightRadius: 32,
          borderBottomRightRadius: 32,
          background: "#3E8E41",
          paddingTop: 24,
          paddingBottom: 24,
          minHeight: "80vh",
          overflow: "hidden",
        }}
      >
        <div className="flex items-center justify-start px-3 mb-6">
          <button
            aria-label="toggle sidebar"
            onClick={toggle}
            className="p-1 hover:bg-white/10 rounded-full transition"
          >
            {collapsed ? (
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            ) : (
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto">
          <ul className="flex flex-col gap-4 items-center">
            {items.map(({ id, label, to, Icon }) => (
              <li key={id} className="w-full">
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    `group flex items-center gap-3 py-3 px-5 transition rounded-md w-full justify-start ${isActive ? "bg-white/20" : "hover:bg-white/10"
                    }`
                  }
                  aria-label={label}
                >
                  <Icon className="w-6 h-6 flex-shrink-0" aria-hidden="true" />
                  {!collapsed && (
                    <span className="text-sm font-medium">{label}</span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {!collapsed && (
          <div className="mt-auto px-3 text-xs opacity-80">
            © SortUs
          </div>
        )}
        {collapsed && (
          <div className="mt-auto px-1 text-xs opacity-80">
            © SortUs
          </div>
        )}
      </aside>
      <div style={{ width }} aria-hidden="true" />
    </>
  );
};

export default Sidebar;
