// src/components/AuthProvider.tsx
"use client";

import React, { createContext, useContext, useState } from "react";
// import { UserRole } from "@/utils/permissions";
import { UserRole } from "./../../lib/utils/permissions";

interface AuthContextType {
  role: UserRole;
}

const AuthContext = createContext<AuthContextType>({ role: "viewer" });

export function AuthProvider({
  children,
  initialRole,
}: {
  children: React.ReactNode;
  initialRole: UserRole;
}) {
  // Instantly hydrated on load with zero flash of unauthenticated UI
  const [role] = useState<UserRole>(initialRole);
  console.log("AuthProvider in components ::::::::::::: ", role);

  return (
    <AuthContext.Provider value={{ role }}>{children}</AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
