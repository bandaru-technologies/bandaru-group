"use client";
import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUp, ArrowDown } from "lucide-react";
// import { Pagination } from "@/app/products/components/Pagination";
// import { Button } from "@/app/components/ui/Button";
import { Pagination } from "./../../pagination/pagination";
import { Button } from "./../../atom/Button/Button";
import styles from "./generic-table.module.css";

// Interface driving column configuration dynamically
export interface ColumnDef<T> {
  key: string;
  label: string;
  accessor?: keyof T | string;
  sorting?: boolean;
  render?: (value: any, item: T) => React.ReactNode;
  thClassName?: string;
  tdClassName?: string;
}

// Config rules driving bulk operations toolbar flags
interface ActionsConfig<T> {
  hasPermission: (perm: string) => boolean;
  onDeleteSelected?: (
    selectedIds: string[],
    setProductsData: React.Dispatch<React.SetStateAction<T[]>>,
  ) => void;
  onEditSelected?: (selectedId: string) => void;
  onDeleteAll?: (
    setProductsData: React.Dispatch<React.SetStateAction<T[]>>,
  ) => void;
}

interface GenericTableProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
  rowIdKey: keyof T;
  searchFields?: (keyof T | string)[];
  isRowClickable?: (item: T) => boolean;
  showSelectCheckboxes?: boolean;
  actionsConfig?: ActionsConfig<T>;
}
export function GenericTable<T extends Record<string, any>>({
  data: initialData = [],
  columns,
  rowIdKey,
  searchFields = [],
  isRowClickable,
  showSelectCheckboxes = false,
  actionsConfig,
}: GenericTableProps<T>) {
  // --- STATE LAYER ---
  const [data, setData] = useState<T[]>(initialData);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  // --- PARAMETERS & PAGINATION CONTROLLERS ---
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("query") || "";
  const currentPage = Number(searchParams.get("page")) || 1;
  const ITEMS_PER_PAGE = 5;
  const itemsPerPage = Number(searchParams.get("limit")) || 5;

  useEffect(() => {
    setData(initialData);
  }, [initialData]);

  // Reset check state on page transitions
  useEffect(() => {
    setSelectedIds([]);
  }, [currentPage, searchQuery, itemsPerPage]);

  // 1. DYNAMIC SEARCH MATRIX FILTER STEP
  const filteredData = useMemo(() => {
    if (!searchQuery) return data;
    const lowerQuery = searchQuery.toLowerCase();
    return data.filter((item) => {
      const fieldsToScan =
        searchFields.length > 0 ? searchFields : Object.keys(item);
      return fieldsToScan.some((field) =>
        String(item[field as string] || "")
          .toLowerCase()
          .includes(lowerQuery),
      );
    });
  }, [data, searchQuery, searchFields]);

  // 2. TOTAL PACES STEP
  const totalPages = Math.ceil(filteredData.length / itemsPerPage) || 1;

  // 3. PAGINATED DATA GRID SLICE STEP
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredData, currentPage, itemsPerPage]);

  const isAllSelected =
    paginatedData.length > 0 && selectedIds.length === paginatedData.length;
  const isSomeSelected =
    selectedIds.length > 0 && selectedIds.length < paginatedData.length;

  // --- INTERMEDIATE SORT CONTROLLER ENGINE ---
  const handleSort = (key: string) => {
    let nextOrder: "asc" | "desc" = "asc";
    if (sortKey === key) {
      nextOrder = sortOrder === "asc" ? "desc" : "asc";
    }
    setSortKey(key);
    setSortOrder(nextOrder);

    const sortedArray = [...data].sort((a, b) => {
      const valA = a[key];
      const valB = b[key];
      if (typeof valA === "number" && typeof valB === "number") {
        return nextOrder === "asc" ? valA - valB : valB - valA;
      }
      return nextOrder === "asc"
        ? String(valA).localeCompare(String(valB))
        : String(valB).localeCompare(String(valA));
    });
    setData(sortedArray);
  };

  const handleSelectAll = () => {
    setSelectedIds(
      isAllSelected ? [] : paginatedData.map((item) => String(item[rowIdKey])),
    );
  };

  const handleSelectRow = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id],
    );
  };
  return (
    <div className={styles.mainContainerWrapper}>
      {/* --- REUSABLE BULK SELECTION ACTIONS TOOLBAR --- */}
      {actionsConfig && (
        <div className={styles.toolbarWrapper}>
          <div className={styles.statusSection}>
            {selectedIds.length > 0 ? (
              <span className={styles.blueText}>
                {selectedIds.length} of {data.length} selected
              </span>
            ) : (
              <span>Total Records: {data.length}</span>
            )}
          </div>
          <div className={styles.actionsSection}>
            {actionsConfig.hasPermission("delete:product") &&
              selectedIds.length > 0 &&
              actionsConfig.onDeleteSelected && (
                <Button
                  variant="danger"
                  onClick={() => {
                    actionsConfig.onDeleteSelected!(selectedIds, setData);
                    setSelectedIds([]);
                  }}
                >
                  Delete Selected ({selectedIds.length})
                </Button>
              )}
            {actionsConfig.hasPermission("edit:product") &&
              selectedIds.length === 1 &&
              actionsConfig.onEditSelected && (
                <Button
                  variant="secondary"
                  onClick={() => actionsConfig.onEditSelected!(selectedIds[0])}
                >
                  Edit Selected
                </Button>
              )}
            {actionsConfig.hasPermission("delete:all_products") &&
              data.length > 0 &&
              actionsConfig.onDeleteAll && (
                <Button
                  variant="danger"
                  className={styles.allPurgeBtn}
                  onClick={() => actionsConfig.onDeleteAll!(setData)}
                >
                  Delete All Rows
                </Button>
              )}
          </div>
        </div>
      )}
      {/* --- GENERIC SKELETON TABLE DRAW ENGINE --- */}
      <div className={styles.tableWrapper}>
        {paginatedData.length === 0 ? (
          <div className="text-center p-8 text-gray-500">
            No records matching instructions.
          </div>
        ) : (
          <>
            <table className={styles.customGenericTable}>
              <thead>
                <tr className={styles.tableHeaderRow}>
                  {showSelectCheckboxes && (
                    <th className={`${styles.thCell} ${styles.textCenter}`}>
                      <input
                        type="checkbox"
                        checked={isAllSelected}
                        ref={(el) => {
                          if (el) el.indeterminate = isSomeSelected;
                        }}
                        onChange={handleSelectAll}
                        className="cursor-pointer"
                      />
                    </th>
                  )}
                  {columns.map((col) => {
                    const isSorted = sortKey === col.key;
                    const canSort = col.sorting === true;
                    return (
                      <th
                        key={col.key}
                        onClick={
                          canSort ? () => handleSort(col.key) : undefined
                        }
                        className={`${styles.thCell} ${col.thClassName || ""}`}
                        style={{ cursor: canSort ? "pointer" : "default" }}
                      >
                        <div className={styles.headerContent}>
                          <span>{col.label}</span>
                          {canSort && (
                            <span className={styles.sortIndicator}>
                              {isSorted ? (
                                sortOrder === "asc" ? (
                                  <ArrowUp size={14} />
                                ) : (
                                  <ArrowDown size={14} />
                                )
                              ) : (
                                <div className={styles.doubleArrow}>▲▼</div>
                              )}
                            </span>
                          )}
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((item) => {
                  const id = String(item[rowIdKey]);
                  const isSelected = selectedIds.includes(id);
                  const clickable = isRowClickable
                    ? isRowClickable(item)
                    : true;

                  return (
                    <tr
                      key={id}
                      className={`${styles.tableBodyRow} ${isSelected ? styles.selectedRow : ""}`}
                      onClick={
                        clickable ? (e) => handleSelectRow(id, e) : undefined
                      }
                      style={{ cursor: clickable ? "pointer" : "default" }}
                    >
                      {showSelectCheckboxes && (
                        <td className={`${styles.tdCell} ${styles.textCenter}`}>
                          {clickable ? (
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onClick={(e) => e.stopPropagation()}
                              onChange={(e) => handleSelectRow(id, e as any)}
                            />
                          ) : null}
                        </td>
                      )}
                      {columns.map((col) => {
                        const rawValue = col.accessor
                          ? item[col.accessor as string]
                          : undefined;
                        return (
                          <td
                            key={col.key}
                            className={`${styles.tdCell} ${col.tdClassName || ""}`}
                          >
                            {col.render
                              ? col.render(rawValue, item)
                              : String(rawValue ?? "")}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <Pagination totalPages={totalPages} />
          </>
        )}
      </div>
    </div>
  );
}
