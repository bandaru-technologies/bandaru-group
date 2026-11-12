// src/app/products/components/Pagination.tsx
"use client";
import React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
// import { Button } from "@/app/components/ui/Button";
import { Button } from "./../atom/Button/Button";
import styles from "./pagination.module.css";

interface PaginationProps {
  totalPages: number;
}

export function Pagination({ totalPages }: PaginationProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  // Read page parameters out of the active URL string routing parameters
  const currentPage = Number(searchParams.get("page")) || 1;
  const currentLimit = Number(searchParams.get("limit")) || 5;

  const handlePageChange = (pageNumber: number) => {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", pageNumber.toString());
    replace(`${pathname}?${params.toString()}`);
  };

  // --- NEW: HANDLES INCREASING OR DECREASING GRID MAX VIEW LENGTH ---
  const handleLimitChange = (newLimit: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("limit", newLimit.toString());

    // Crucial: Automatically reset view index back to page 1
    // to avoid displaying empty layout grids if the dataset collapses pages!
    params.set("page", "1");

    replace(`${pathname}?${params.toString()}`);
  };

  return (
    <div className={styles.paginationContainer}>
      {/* LEFT SIDE ASPECT: New dynamic row configuration size switcher dropdown menu */}
      <div className={styles.pageSizeSelectorWrapper}>
        <label htmlFor="tablePageSizeSelect">Rows per page:</label>
        <select
          id="tablePageSizeSelect"
          value={currentLimit}
          onChange={(e) => handleLimitChange(Number(e.target.value))}
          className={styles.selectorMenu}
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={50}>50</option>
        </select>
        <span style={{ marginLeft: "12px" }}>
          Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
        </span>
      </div>

      {/* RIGHT SIDE ASPECT: Flex aligned button cluster navigating arrays */}
      <nav className={styles.navigationDeck} aria-label="Pagination">
        <Button
          variant="secondary"
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          <ChevronLeft size={16} />
        </Button>

        {Array.from({ length: totalPages }, (_, idx) => {
          const pageNum = idx + 1;
          const isCurrent = pageNum === currentPage;
          return (
            <Button
              key={pageNum}
              variant={isCurrent ? "primary" : "secondary"}
              onClick={() => handlePageChange(pageNum)}
              style={{
                borderLeftWidth: pageNum > 1 && !isCurrent ? "0px" : "1px",
              }}
            >
              {pageNum}
            </Button>
          );
        })}

        <Button
          variant="secondary"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          style={{ borderLeftWidth: "0px" }}
        >
          <ChevronRight size={16} />
        </Button>
      </nav>
    </div>
  );
}
