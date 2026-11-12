// src/app/products/components/buildTableCell.tsx
"use client";
import React from "react";
import Link from "next/link";
import styles from "./products.module.css";

interface Product {
  sno: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  inventory: number;
  vendor: string;
}

interface BuildTableCellProps {
  headerKey: string;
  product: Product;
  hasInventory: boolean;
  isEditingThisRow: boolean;
  editForm: Product | null;
  isSelected: boolean;
  editingId: string | null;
  onSelectRow: (sno: string) => void;
  onInputChange: (key: keyof Product, value: string | number) => void;
}

export function buildTableCell({
  headerKey,
  product,
  hasInventory,
  isEditingThisRow,
  editForm,
  isSelected,
  editingId,
  onSelectRow,
  onInputChange,
}: BuildTableCellProps) {
  // 1. Checkbox Element Core
  if (headerKey === "_cb") {
    if (!hasInventory) return null;
    return (
      <input
        type="checkbox"
        checked={isSelected}
        disabled={!!editingId}
        onClick={(e) => e.stopPropagation()}
        onChange={() => onSelectRow(product.sno)}
        className="cursor-pointer rounded"
      />
    );
  }

  // 2. Inline Input Render Mode
  if (isEditingThisRow && editForm) {
    const handleStopPropagation = (e: React.MouseEvent) => e.stopPropagation();

    switch (headerKey) {
      case "name":
      case "category":
      case "vendor":
        return (
          <input
            type="text"
            value={editForm[headerKey] || ""}
            onClick={handleStopPropagation}
            onChange={(e) => onInputChange(headerKey, e.target.value)}
            className="text-black"
          />
        );
      case "price":
        return (
          <input
            type="number"
            step="0.01"
            value={editForm.price ?? 0}
            onClick={handleStopPropagation}
            onChange={(e) =>
              onInputChange("price", parseFloat(e.target.value) || 0)
            }
            className="text-black"
          />
        );
      case "inventory":
        return (
          <input
            type="number"
            value={editForm.inventory ?? 0}
            onClick={handleStopPropagation}
            onChange={(e) =>
              onInputChange("inventory", parseInt(e.target.value) || 0)
            }
            className="text-black"
          />
        );
      default:
        return <>{String(editForm[headerKey as keyof Product] || "")}</>;
    }
  }

  // 3. Static Display Row View Mode
  switch (headerKey) {
    case "name":
      return hasInventory ? (
        <Link
          href={`/products/${product.slug}`}
          className={styles.productLink}
          onClick={(e) => e.stopPropagation()}
        >
          {product.name}
        </Link>
      ) : (
        <span>{product.name}</span>
      );

    case "category":
      return <span className={styles.chip}>{product.category}</span>;

    case "inventory":
      const stockStatus =
        product.inventory > 7
          ? { label: "Full", class: styles.full }
          : product.inventory > 3
            ? { label: "Medium", class: styles.medium }
            : product.inventory === 0
              ? { label: "Out of Stock", class: "" }
              : { label: "Low", class: styles.low };

      return (
        <span className={`${styles.chip} ${stockStatus.class}`}>
          {stockStatus.label}
        </span>
      );

    case "price":
      return <>${product.price.toFixed(2)}</>;

    default:
      return <>{String(product[headerKey as keyof Product] || "")}</>;
  }
}
