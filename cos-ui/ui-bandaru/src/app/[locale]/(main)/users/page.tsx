"use client";

import React, { Suspense } from "react";
// import { SearchBar } from "../products/components/SearchBar";
// import { GenericTable, ColumnDef } from "@/app/components/ui/GenericTable/GenericTable";
// import { Button } from "@/app/components/ui/Button";
import { SearchBar } from "./../products/search-bar/search-bar";
import {
  GenericTable,
  ColumnDef,
} from "./../../../components/hoc/GenericTable/GenericTable";
import { Button } from "./../../../components/atom/Button/Button";
import { mockUsers, User } from "@/lib/users";
import { useHasPermission } from "@/lib/hooks/useHasPermission";
import styles from "./users.module.css"; // Reuse your chip/badge styles mapping framework

const userColumns: ColumnDef<User>[] = [
  {
    key: "id",
    label: "User ID",
    accessor: "id",
  },
  {
    key: "name",
    label: "Name",
    accessor: "name",
    sorting: true,
  },
  {
    key: "email",
    label: "Email Address",
    accessor: "email",
    sorting: true,
  },
  {
    key: "role",
    label: "Role Type",
    accessor: "role",
    sorting: true,
    render: (value) => <span className={`${styles.roleText}`}>{value}</span>,
  },
  {
    key: "status",
    label: "Account Status",
    accessor: "status",
    sorting: true,
    render: (value) => {
      const statusClass =
        value === "Active"
          ? styles.statusActive
          : value === "Suspended"
            ? styles.statusSuspended
            : styles.statusPending;

      return <span className={`${styles.badge} ${statusClass}`}>{value}</span>;
    },
  },
  {
    key: "lastLogin",
    label: "Last Active",
    accessor: "lastLogin",
    sorting: true,
  },
  {
    key: "actions",
    label: "Manage Actions",
    // Custom functional control injection escape hatch!
    render: (_, user) => (
      <div
        className="flex gap-2"
        style={{ display: "flex", gap: "0.5rem" }}
        onClick={(e) => e.stopPropagation()}
      >
        <Button
          variant="ghost"
          onClick={() =>
            alert(
              `Resetting credentials password workflow for user email: ${user.email}`,
            )
          }
        >
          Reset PW
        </Button>
      </div>
    ),
  },
];

export default function UsersPage() {
  const { hasPermission } = useHasPermission();

  // --- ACTIONS MUTATION DECK ---
  const usersToolbarActions = {
    hasPermission,
    onDeleteSelected: (selectedIds: string[], setUsers) => {
      if (
        confirm(
          `Are you sure you want to deactivate/delete the ${selectedIds.length} user accounts?`,
        )
      ) {
        setUsers((prev: User[]) =>
          prev.filter((u) => !selectedIds.includes(u.id)),
        );
      }
    },
    onEditSelected: (selectedId: string) => {
      alert(
        `Opening profile permissions modification modal target for User account ID: ${selectedId}`,
      );
    },
    onDeleteAll: (setUsers) => {
      if (
        confirm(
          "CRITICAL WARNING: Are you sure you want to completely clear out all system users inside this view grid?",
        )
      ) {
        setUsers([]);
      }
    },
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">User Accounts Administration</h1>

      <Suspense fallback={<div>Loading Administration Deck...</div>}>
        {/* Reuses your same input URL controller filter bar! */}
        <SearchBar />

        {/* Drop in the exact same generic UI engine */}
        <GenericTable<User>
          data={mockUsers}
          columns={userColumns}
          rowIdKey="id"
          showSelectCheckboxes={true}
          isRowClickable={(user) => user.status !== "Suspended"} // Block selection interactions on suspended accounts!
          searchFields={["name", "email", "role"]} // Fields the local lookup scanner executes against
          actionsConfig={usersToolbarActions}
        />
      </Suspense>
    </div>
  );
}
