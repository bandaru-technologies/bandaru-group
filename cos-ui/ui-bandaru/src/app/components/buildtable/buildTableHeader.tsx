// src/app/products/components/buildTableHeader.tsx
"use client";
import React from "react";
import { ArrowUp, ArrowDown } from "lucide-react";
import styles from "./products.module.css";

interface TableHeader {
  key: string;
  label: string;
  sorting?: boolean;
}

interface BuildTableHeaderProps {
  headers: TableHeader[];
  isAllSelected: boolean;
  isSomeSelected: boolean;
  isEditing: boolean;
  sortKey: string | null;
  sortOrder: "asc" | "desc";
  onSelectAll: () => void;
  onSort: (key: string) => void;
}

export function buildTableHeader({
  headers,
  isAllSelected,
  isSomeSelected,
  isEditing,
  sortKey,
  sortOrder,
  onSelectAll,
  onSort,
}: BuildTableHeaderProps) {
  return (
    <thead>
      <tr className={styles.tableHeaderRow}>
        {headers.map((header) => {
          const isSortedThisColumn = sortKey === header.key;
          const canSort = header.sorting === true && !isEditing;

          return (
            <th
              key={header.key}
              onClick={(e) => {
                if (canSort) {
                  e.preventDefault();
                  onSort(header.key);
                }
              }}
              className={`${styles.thCell} ${header.key === "_cb" ? "text-center" : ""} ${
                header.key === "price" ? styles.textCenter : ""
              }`}
              style={{
                cursor: canSort ? "pointer" : "default",
                userSelect: "none",
              }}
            >
              {header.key === "_cb" ? (
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  disabled={isEditing}
                  ref={(el) => {
                    if (el) el.indeterminate = isSomeSelected;
                  }}
                  onChange={onSelectAll}
                  className="cursor-pointer rounded"
                />
              ) : (
                <div className="inline-flex items-center gap-1 justify-center">
                  <span>{header.label}</span>
                  {header.sorting && (
                    <span className="text-gray-400">
                      {isSortedThisColumn ? (
                        sortOrder === "asc" ? (
                          <ArrowUp size={14} className="text-blue-600" />
                        ) : (
                          <ArrowDown size={14} className="text-blue-600" />
                        )
                      ) : (
                        <div className="" style={{ display: "inline-block" }}>
                          <ArrowUp size={10} />
                          <ArrowDown size={10} className="-mt-0.5" />
                        </div>
                      )}
                    </span>
                  )}
                </div>
              )}
            </th>
          );
        })}
        {isEditing && <th className={styles.thCell}>Actions</th>}
      </tr>
    </thead>
  );
}
