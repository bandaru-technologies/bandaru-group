export type Permission =
  | "edit:product"
  | "save:product"
  | "delete:product"
  | "delete:all_products";

export type UserRole = "admin" | "editor" | "viewer";

export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  admin: [
    "edit:product",
    "save:product",
    "delete:product",
    "delete:all_products",
  ],
  editor: ["edit:product", "save:product", "delete:product"],
  viewer: [],
};

// Pure utility function variant
export function hasPermission(
  userRole: UserRole = "viewer",
  permission: Permission,
): boolean {
  return ROLE_PERMISSIONS[userRole]?.includes(permission) || false;
}
