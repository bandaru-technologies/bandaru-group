"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ChevronsRight } from "lucide-react";
import { locales } from "@/lib/i18n/config";
import "./breadcrumb.css";

export default function Breadcrumbs() {
  const pathname = usePathname();

  // 2. Split the full route into separate blocks
  //   const pathnames = pathname.split('/').filter((path) => path);
  const allSegments = pathname.split("/").filter((path) => path);

  // 3. Check if the first segment matches a locale code
  const hasLocale = (locales as readonly string[]).includes(allSegments[0]);

  // 4. Extract the active language code or fallback to empty string
  const activeLocale = hasLocale ? allSegments[0] : "";

  // 5. Exclude the locale code from the displayed trail items
  const cleanSegments = hasLocale ? allSegments.slice(1) : allSegments;

  // CRITICAL UPDATE: If there are no inner page segments, hide the component entirely
  if (cleanSegments.length === 0) {
    // return null;
    return <nav aria-label="Breadcrumb" className="breadcrumb-nav"></nav>;
  }

  return (
    <nav aria-label="Breadcrumb" className="breadcrumb-nav">
      <ol className="breadcrumb-list">
        {/* Root Link with House Icon */}
        <li className="breadcrumb-item">
          <Link
            href={activeLocale ? `/${activeLocale}` : "/"}
            className="breadcrumb-link breadcrumb-home"
          >
            <Home size={18} strokeWidth={2.5} />
          </Link>
        </li>

        {cleanSegments.map((segment, index) => {
          const isLast = index === cleanSegments.length - 1;

          // 6. Reconstruct path containing the locale prefix so links don't break routing
          const pathString = cleanSegments.slice(0, index + 1).join("/");
          const href = activeLocale
            ? `/${activeLocale}/${pathString}`
            : `/${pathString}`;

          const displayName = segment
            .replace(/-/g, " ")
            .replace(/\b\w/g, (char) => char.toUpperCase());

          return (
            <li key={href} className="breadcrumb-item">
              {/* Visual Separator */}
              <span className="breadcrumb-separator">
                <ChevronsRight size={18} strokeWidth={3} />
              </span>

              {isLast ? (
                // Active Current Page
                <span className="breadcrumb-current" aria-current="page">
                  {displayName}
                </span>
              ) : (
                // Ancestor Link
                <Link href={href} className="breadcrumb-link">
                  {displayName}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
