// src/app/products/components/SearchBar.tsx
"use client";
import React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import styles from "./../products.module.css";

export function SearchBar() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const handleSearch = (term: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (term) {
      params.set("query", term);
    } else {
      params.delete("query");
    }
    // Update URL query parameters cleanly
    replace(`${pathname}?${params.toString()}`);
  };

  return (
    <div className={styles.itemSearchWrapper}>
      <input
        type="text"
        placeholder="Search products..."
        onChange={(e) => handleSearch(e.target.value)}
        defaultValue={searchParams.get("query") || ""}
        className={styles.itemSearch}
      />
    </div>
  );
}
