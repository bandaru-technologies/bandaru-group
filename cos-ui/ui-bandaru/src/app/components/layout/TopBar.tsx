// layout/TopBar.tsx
"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import LanguageSwitcher from "./LanguageSwitcher";
import { ThemeToggle } from "./../theme-toggle";
import Breadcrumbs from "@/lib/components/breadcrumbs/breadCrumbs";
import { useSidebar } from "./../../context/SidebarContext";

import userConfig from "./../../config/user.json";
import { CL_APP_NAME } from "./../../constants/app";

import { X, Menu, Search } from "lucide-react";

type Props = {
  locale: string;
  dictionary: any;
};

export default function TopBar({ locale, dictionary }: Props) {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  // const { toggleSidebar, isOpen } = useSidebar();
  const { toggleSidebar, sidebarState } = useSidebar();

  const router = useRouter();
  const pathname = usePathname();

  const username = userConfig.username;
  const displayName =
    userConfig?.claims?.validate_bearer?.displayName || username;
  const roles = userConfig?.roles || [];

  // const menuClass = "fa-solid " + (isOpen ? 'fa-xmark' : 'fa-bars');

  function handleRouteChange(newRoute: string) {
    console.log("request for new route ...");
    const segments = pathname.split("/");
    console.log("newRoute recieved is :: ", newRoute);
    segments[1] = newRoute;
    const newPathname = segments.join("/");
    console.log("newRoute url is :: ", newPathname);
    router.push(newPathname);
  }

  return (
    <header className="topbar">
      {/* Left */}
      <div className="topbar-left">
        <button
          className="menu-button"
          aria-label="Toggle menu"
          type="button"
          onClick={() => toggleSidebar(true)}
        >
          {sidebarState === "open" ? (
            <X color="var(--text-main)" />
          ) : (
            <Menu color="var(--text-main)" />
          )}
        </button>

        <div className="brand">
          <span className="brand-icon">
            <img src={`/logo.svg`} width={20} />
          </span>
          <span className="brand-name">{CL_APP_NAME}</span>
        </div>
      </div>

      {/* Center */}
      <div className="topbar-center">
        <Breadcrumbs />
        <div className="search-box">
          <Search size={16} />

          <input
            id="mainSearch"
            type="text"
            placeholder="Search..."
            aria-label="Search"
          />
        </div>
      </div>

      {/* Right */}
      <div className="topbar-right">
        <ThemeToggle />
        <LanguageSwitcher
          currentLocale={locale}
          langmsg={dictionary.topbar.langswitch}
        />

        <Link
          className="icon-button"
          href={"/#"}
          type="button"
          aria-label="Notifications"
          onClick={() => handleRouteChange("/notifications")}
        >
          🔔
        </Link>

        <div className="user-menu-container">
          <button
            className="profile-button"
            type="button"
            onClick={() => setUserMenuOpen((open) => !open)}
            aria-expanded={userMenuOpen}
          >
            <span className="avatar">
              {displayName
                .split(" ")
                .map((name) => name[0])
                .join("")
                .substring(0, 2)
                .toUpperCase()}
            </span>

            <span className="dropdown">▾</span>
          </button>

          {userMenuOpen && (
            <div className="user-dropdown">
              <div className="user-dropdown-header">
                <strong>{displayName}</strong>
                <span>{username}</span>
              </div>

              <div className="user-dropdown-divider" />

              <div className="user-dropdown-item">
                <span>👤</span>
                <span>Profile</span>
              </div>

              <div className="user-dropdown-item">
                <Link href={`/settings`} className={`nav-item`}>
                  <span>⚙</span>
                  <span>Settings</span>
                </Link>
              </div>

              <div className="user-dropdown-divider" />

              <div className="user-dropdown-roles">
                <small>Roles</small>

                <div className="role-list">
                  {roles.map((role) => (
                    <span className="role-badge" key={role}>
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              <div className="user-dropdown-divider" />

              <button className="logout-button dropdown-logout" type="button">
                <span>↪</span>
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
