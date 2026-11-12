// src/hooks/useHasPermission.ts
// import { ROLE_PERMISSIONS, Permission } from "@/utils/permissions";
import { ROLE_PERMISSIONS, Permission } from "./../utils/permissions";
// import { useAuth } from "@/components/AuthProvider";
import { useAuth } from "./../../app/components/AuthProvider";

export function useHasPermission() {
  const { role } = useAuth();

  const hasPermission = (permission: Permission): boolean => {
    return ROLE_PERMISSIONS[role]?.includes(permission) || false;
  };

  return { hasPermission, currentRole: role };
}
