"use client";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

// Define the three possible visual states
export type SidebarState = "open" | "peek" | "closed";

interface SidebarContextType {
  sidebarState: SidebarState;
  toggleSidebar: (allowPeek?: boolean) => void;
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

interface SidebarProviderProps {
  children: ReactNode;
}

export function SidebarProvider({ children }: SidebarProviderProps) {
  // Default to closed on initial server/client render
  const [sidebarState, setSidebarState] = useState<SidebarState>("closed");

  useEffect(() => {
    const match = document.cookie.match(new RegExp("(^| )sbo=([^;]+)"));
    if (match) {
      const savedState = match[2] as SidebarState;
      // Validate cookie matches allowed states
      if (["open", "peek", "closed"].includes(savedState)) {
        setSidebarState(savedState);
      }
    }
  }, []);

  const toggleSidebar = (allowPeek = false) => {
    setSidebarState((prev) => {
      let newState: SidebarState;

      if (allowPeek) {
        // Toggle between open and peek
        newState = prev === "open" ? "peek" : "open";
      } else {
        // Traditional toggle between open and closed
        newState = prev === "open" ? "closed" : "open";
      }

      const expires = new Date();
      expires.setDate(expires.getDate() + 7);
      document.cookie = `sbo=${newState}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`;

      return newState;
    });
  };

  return (
    <SidebarContext.Provider value={{ sidebarState, toggleSidebar }}>
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar(): SidebarContextType {
  const context = useContext(SidebarContext);
  if (context === undefined) {
    throw new Error("useSidebar must be used within a SidebarProvider");
  }
  return context;
}
