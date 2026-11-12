"use client";

import React, { Suspense } from "react";
import { SearchBar } from "./search-bar/search-bar";
// import { GenericTable, ColumnDef } from "@/app/components/ui/GenericTable/GenericTable";
import {
  GenericTable,
  ColumnDef,
} from "./../../../components/hoc/GenericTable/GenericTable";
import { mockProducts, Product } from "@/lib/products";
import { useHasPermission } from "@/lib/hooks/useHasPermission";
import Link from "next/link";
import styles from "./products.module.css";

const productColumns: ColumnDef<Product>[] = [
  { key: "sno", label: "SNo", accessor: "sno", sorting: true },
  {
    key: "name",
    label: "Name",
    accessor: "name",
    sorting: true,
    render: (value, product) => {
      const hasInventory = product.inventory > 0;
      return hasInventory ? (
        <Link href={`/products/${product.slug}`} className={styles.productLink}>
          {value}
        </Link>
      ) : (
        <span>{value}</span>
      );
    },
  },
  {
    key: "category",
    label: "Category",
    accessor: "category",
    sorting: true,
    render: (v) => <span className={styles.chip}>{v}</span>,
  },
  {
    key: "inventory",
    label: "Stock",
    accessor: "inventory",
    sorting: true,
    render: (value) => {
      const stock =
        value > 7
          ? { l: "Full", c: styles.full }
          : value > 3
            ? { l: "Medium", c: styles.medium }
            : value === 0
              ? { l: "Out of Stock", c: "" }
              : { l: "Low", c: styles.low };
      return <span className={`${styles.chip} ${stock.c}`}>{stock.l}</span>;
    },
  },
  {
    key: "price",
    label: "Price ($)",
    accessor: "price",
    sorting: true,
    render: (v) => `$${v.toFixed(2)}`,
  },
  { key: "vendor", label: "Vendor", accessor: "vendor", sorting: true },
];

export default function ProductsPage() {
  const { hasPermission } = useHasPermission();

  const tableToolbarActions = {
    hasPermission,
    onDeleteSelected: (selectedIds: string[], setProducts) => {
      if (
        confirm(
          `Are you sure you want to delete the ${selectedIds.length} items?`,
        )
      ) {
        setProducts((prev: Product[]) =>
          prev.filter((p) => !selectedIds.includes(p.sno)),
        );
      }
    },
    onEditSelected: (selectedId: string) => {
      alert(
        `Inline Edit requested profile target for record Sno: ${selectedId}`,
      );
    },
    onDeleteAll: (setProducts) => {
      if (
        confirm(
          "CRITICAL WARNING: Are you sure you want to purge all records in this view?",
        )
      ) {
        setProducts([]);
      }
    },
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Inventory Dashboard</h1>

      <Suspense fallback={<div>Loading Layout...</div>}>
        <SearchBar />

        <GenericTable<Product>
          data={mockProducts}
          columns={productColumns}
          rowIdKey="sno"
          showSelectCheckboxes={true}
          isRowClickable={(product) => product.inventory > 0}
          searchFields={["name", "category", "vendor"]}
          actionsConfig={tableToolbarActions}
        />
      </Suspense>
    </div>
  );
}
