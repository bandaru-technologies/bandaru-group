// src/app/products/components/buildTableBody.tsx
"use client";
import React from "react";
import { CircleCheck, CircleX } from "lucide-react";
import { buildTableCell } from "./buildTableCell";
import styles from "./products.module.css";

interface TableHeader {
  key: string;
  label: string;
}
interface Product {
  sno: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  inventory: number;
  vendor: string;
}

interface BuildTableBodyProps {
  products: Product[];
  headers: TableHeader[];
  selectedIds: string[];
  editingId: string | null;
  editForm: Product | null;
  hasPermission: (perm: string) => boolean;
  onSelectRow: (sno: string) => void;
  onInputChange: (key: keyof Product, value: string | number) => void;
  onSave: (e: React.MouseEvent) => void;
  onCancel: (e: React.MouseEvent) => void;
}

export function buildTableBody({
  products,
  headers,
  selectedIds,
  editingId,
  editForm,
  hasPermission,
  onSelectRow,
  onInputChange,
  onSave,
  onCancel,
}: BuildTableBodyProps) {
  return (
    <tbody>
      {products.map((product) => {
        const isSelected = selectedIds.includes(product.sno);
        const isEditingThisRow = editingId === product.sno;
        const hasInventory = product.inventory > 0;

        return (
          <tr
            key={product.sno}
            className={`${styles.tableBodyRow} ${isSelected ? styles.selectedRow : ""} ${
              isSelected ? "bg-blue-50/40 hover:bg-blue-50/60" : ""
            }`}
            onClick={hasInventory ? () => onSelectRow(product.sno) : undefined}
            style={{
              cursor:
                editingId && !isEditingThisRow ? "not-allowed" : "pointer",
            }}
          >
            {headers.map((header) => (
              <td
                key={header.key}
                className={`${styles.tdCell} ${header.key === "_cb" ? " text-center" : ""} ${
                  header.key === "price"
                    ? `${styles.textCenter} ${styles.priceCell}`
                    : ""
                }`}
              >
                {buildTableCell({
                  headerKey: header.key,
                  product,
                  hasInventory,
                  isEditingThisRow,
                  editForm,
                  isSelected,
                  editingId,
                  onSelectRow,
                  onInputChange,
                })}
              </td>
            ))}

            {editingId && (
              <td
                className={styles.tdCell}
                onClick={(e) => e.stopPropagation()}
              >
                {hasPermission("save:product") && isEditingThisRow && (
                  <div
                    className="flex"
                    style={{ display: "flex", gap: "0.25rem" }}
                  >
                    <button onClick={onSave} className={styles.successState}>
                      <CircleCheck size={16} />
                    </button>
                    <button onClick={onCancel} className={styles.warnState}>
                      <CircleX size={16} />
                    </button>
                  </div>
                )}
              </td>
            )}
          </tr>
        );
      })}
    </tbody>
  );
}
