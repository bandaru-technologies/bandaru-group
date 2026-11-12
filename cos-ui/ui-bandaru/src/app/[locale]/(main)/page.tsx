// app/page.tsx
// src/app/[locale]/page.tsx
// check for crash and removal

import React from "react";
import { getDictionary } from "@/lib/i18n/getDictionaries";

// function App() {
export default async function App({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const dictionary = await getDictionary(locale);

  const menuItems = [
    { label: "Dashboard", icon: "fa-solid fa-chart-pie", url: `/dashboard` },
    { label: "Products", icon: "fa-solid fa-box", url: `/products` },
    { label: "Product Detail", icon: "fa-solid fa-circle-info", url: "/#" },
    { label: "Orders", icon: "fa-solid fa-cart-shopping", url: `/orders` },
    { label: "Analytics", icon: "fa-solid fa-chart-line", url: "/#" },
    { label: "Customers", icon: "fa-solid fa-users", url: `/customers` },
    { label: "Users", icon: "fa-solid fa-user-gear", url: "/#" },
    { label: "Settings", icon: "fa-solid fa-gear", url: `/settings` },
    { label: "Help", icon: "fa-solid fa-circle-question", url: "/#" },
  ];

  return (
    <div className="app">
      {/* <h1>{dictionary.homepage.title}</h1>
      <p>This is the /home route.</p>
      <p>{dictionary.homepage.choosetile}</p>

      <table className="custom-table-tiled">
        <tbody>
            {/ * 1. Group the items into arrays of 3 * /}
            {menuItems.reduce((rows, item, index) => {
              if (index % 3 === 0) rows.push([]);
              rows[rows.length - 1].push(item);
              return rows;
            },  [] as any[][]).map((row, rowIndex) => (
              
              / * 2. Map over each row group * /
              <tr key={rowIndex}>
                {row.map((item) => (
                  / * 3. Render exactly 3 cells per row * /
                  <td key={item.label} className="nav-item-tile">
                    <span className="nav-icon">
                      {item.icon && <i className={item.icon}></i>}
                    </span>
                    <span>{item.label}</span>
                  </td>
                ))}
                
                {/ * 4. Optional: Fill empty spaces if the last row has fewer than 3 items * /}
                {row.length < 3 && Array.from({ length: 3 - row.length }).map((_, i) => (
                  <td key={`empty-${i}`} className="nav-item-tile empty-cell" />
                ))}
              </tr>
            ))}

        </tbody>
      </table> */}
    </div>
  );
}
