// layout/SideBar.tsx
"use client";
import Link from "next/link";
import { useSidebar } from "./../../context/SidebarContext";
import { usePathname } from "next/navigation";
import * as Icons from "lucide-react";
import { LucideIcon } from "lucide-react";
import "./Sidebar.css";

type Props = {
  locale: string;
  dictionary: any;
};

export default function Sidebar({ locale, dictionary }: Props) {
  console.log(":: layout/SideBar :: ");
  const pathname = usePathname();
  const { sidebarState } = useSidebar();

  const menuItems = [
    {
      label: dictionary.common.dashboard,
      icon: "LayoutDashboard",
      url: `/dashboard`,
    },
    {
      label: dictionary.common.products,
      icon: "ShoppingBag",
      url: `/products`,
    },
    { label: "Product Detail", icon: "ScanBarcode", url: "/#" },
    { label: dictionary.common.orders, icon: "Truck", url: `/orders` },
    { label: "Analytics", icon: "ChartNoAxesCombined", url: "/#" },
    {
      label: dictionary.common.customers,
      icon: "UsersRound",
      url: `/customers`,
    },
    { label: "Admin", icon: "ShieldUser", url: "/dashboard/admin" },
    { label: "Users", icon: "Users", url: "/users" },
    { label: dictionary.common.settings, icon: "Settings", url: `/settings` },
    { label: dictionary.common.help, icon: "HandHelping", url: "/#" },
  ];

  // Helper mapping to maintain your legacy CSS classes if needed
  const stateClassMap = {
    open: "sidebarOpen",
    peek: "sidebarPeek",
    closed: "sidebarClosed",
  };

  return (
    <aside
      className={`sidebar ${stateClassMap[sidebarState]}`}
      data-sidebar-state={sidebarState}
    >
      <nav>
        <div className="nav-section">
          <p className="nav-title">
            {sidebarState === "open"
              ? dictionary.common.menuhdg
              : dictionary.common.menuhdgShort}
          </p>

          {menuItems.map((item) => {
            const fullUrl = `/${locale}${item.url}`;
            const isActive = pathname === fullUrl;
            const IconComponent = Icons[
              item.icon as keyof typeof Icons
            ] as LucideIcon;
            const iconColor = item.label == "Admin" ? "red" : undefined;

            return (
              <Link
                href={`/${locale}${item.url}`}
                key={item.label}
                className={`nav-item ${isActive ? "active" : ""}`}
              >
                {IconComponent && <IconComponent size={24} color={iconColor} />}
                {/* Text is hidden when closed or peeking */}
                {sidebarState === "open" && <span>{item.label}</span>}
              </Link>
            );
          })}
        </div>
      </nav>
    </aside>
  );
}
