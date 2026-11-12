// src/app/products/page.tsx
import React, { Suspense } from "react";
import { SearchBar } from "./components/SearchBar";
import {
  GenericTable,
  ColumnDef,
} from "@/app/components/ui/GenericTable/GenericTable";
import { mockProducts, Product } from "@/lib/products";
import Link from "next/link";

// src/app/products/product-table.tsx
("use client");
import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import styles from "./products.module.css";
import { useHasPermission } from "@/lib/hooks/useHasPermission";
import { buildTableHeader } from "./../../../components/buildtable/buildTableHeader";
import { buildTableBody } from "./../../../components/buildtable/buildTableBody";
import { Pagination } from "./../../../components/pagination/pagination";

// Define how Product properties map to cells on this specific view
const productColumns: ColumnDef<Product>[] = [
  {
    key: "sno",
    label: "SNo",
    accessor: "sno",
    sorting: true,
  },
  {
    key: "name",
    label: "Name",
    accessor: "name",
    sorting: true,
    // Custom cell render logic passed purely as data config parameters!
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
    render: (value) => <span className={styles.chip}>{value}</span>,
  },
  {
    key: "inventory",
    label: "Stock",
    accessor: "inventory",
    sorting: true,
    render: (value) => {
      const stockStatus =
        value > 7
          ? { label: "Full", class: styles.full }
          : value > 3
            ? { label: "Medium", class: styles.medium }
            : value === 0
              ? { label: "Out of Stock", class: "" }
              : { label: "Low", class: styles.low };

      return (
        <span className={`${styles.chip} ${stockStatus.class}`}>
          {stockStatus.label}
        </span>
      );
    },
  },
  {
    key: "price",
    label: "Price ($)",
    accessor: "price",
    sorting: true,
    thClassName: styles.textCenter,
    tdClassName: `${styles.textCenter} ${styles.priceCell}`,
    render: (value) => `$${value.toFixed(2)}`,
  },
  {
    key: "vendor",
    label: "Vendor",
    accessor: "vendor",
    sorting: true,
  },
];

export default function ProductsPage() {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Inventory Dashboard</h1>

      {/* Search Input Controller */}
      <Suspense fallback={<div>Loading Search Controls...</div>}>
        <SearchBar />

        {/* Drop in your reusable data engine */}
        <GenericTable<Product>
          data={mockProducts}
          columns={productColumns}
          rowIdKey="sno"
          showSelectCheckboxes={true}
          isRowClickable={(product) => product.inventory > 0} // Row select rules remain safe!
          searchFields={["name", "category", "vendor"]} // Fields scanned by the local filter engine
        />
      </Suspense>
    </div>
  );
}
