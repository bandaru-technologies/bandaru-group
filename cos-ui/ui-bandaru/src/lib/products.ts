// src/lib/products.ts

// Define explicit types for your product data structure
export interface Product {
  sno: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  inventory: number;
  vendor: string;
}
export interface TableHeader {
  key: string;
  label: string;
  sorting?: boolean;
}

// 0. Move with the headers information - keeping this separate ensures data purity
export const productTableHeaders: TableHeader[] = [
  { key: "_cb", label: "_cb" },
  { key: "sno", label: "SNo", sorting: true },
  { key: "name", label: "Name", sorting: true },
  { key: "category", label: "Category", sorting: true },
  { key: "inventory", label: "Stock", sorting: true },
  { key: "price", label: "Price ($)", sorting: true },
  { key: "vendor", label: "Vendor", sorting: true },
];

// 1. Move the mock database to the module scope so all functions can use it
export const mockProducts: Product[] = [
  {
    sno: "1",
    name: "Light Saber",
    slug: "light-saber",
    category: "electronics",
    price: 260,
    inventory: 3,
    vendor: "Disney",
  },
  {
    sno: "2",
    name: "PlayStation 5",
    slug: "ps5",
    category: "electronics",
    price: 520,
    inventory: 0,
    vendor: "Sony",
  },
  {
    sno: "3",
    name: "Sniper Rifle",
    slug: "sniper-rifle",
    category: "guns",
    price: 180,
    inventory: 3,
    vendor: "Ammo",
  },
  {
    sno: "4",
    name: "Wireless Mouse",
    slug: "wireless-mouse",
    category: "electronics",
    price: 29,
    inventory: 10,
    vendor: "Logitec",
  },
  {
    sno: "5",
    name: "Leather Jacket",
    slug: "leather-jacket",
    category: "clothing",
    price: 120,
    inventory: 6,
    vendor: "Wilson Leather",
  },
  {
    sno: "6",
    name: "Wireless Keyboard",
    slug: "wireless-keyboard",
    category: "electronics",
    price: 29,
    inventory: 10,
    vendor: "TVS",
  },
  {
    sno: "7",
    name: "Leather Pants",
    slug: "leather-pant",
    category: "clothing",
    price: 120,
    inventory: 5,
    vendor: "Wilson Leather",
  },
  {
    sno: "8",
    name: "Adidas Track Suit",
    slug: "track-suit",
    category: "clothing",
    price: 100,
    inventory: 3,
    vendor: "Adidas",
  },
  {
    sno: "9",
    name: "Leather Jacket",
    slug: "leather-jacket",
    category: "clothing",
    price: 120,
    inventory: 6,
    vendor: "Wilson Leather",
  },
  {
    sno: "10",
    name: "Wireless Mouse",
    slug: "wireless-mouse",
    category: "electronics",
    price: 29,
    inventory: 6,
    vendor: "Microsoft",
  },
  {
    sno: "11",
    name: "Automatic Rifle",
    slug: "auto-rifle",
    category: "guns",
    price: 180,
    inventory: 0,
    vendor: "Ammo",
  },
  {
    sno: "12",
    name: "BB Rounds",
    slug: "bb-rounds",
    category: "guns",
    price: 10,
    inventory: 0,
    vendor: "Ammo",
  },
  {
    sno: "13",
    name: "AR Rounds",
    slug: "ar-round",
    category: "guns",
    price: 80,
    inventory: 0,
    vendor: "Ammo",
  },
  {
    sno: "14",
    name: "Nintendo Switch 2",
    slug: "n-switch-2",
    category: "electronics",
    price: 500,
    inventory: 1,
    vendor: "Nintendo",
  },
  {
    sno: "15",
    name: "Nintendo One",
    slug: "nintendo-one",
    category: "electronics",
    price: 180,
    inventory: 0,
    vendor: "Nintendo",
  },
];

// Your existing list/filter function - updated with optional sortBy and sortOrder arguments
export async function getProductsData(
  query: string,
  category: string,
  page: string,
  sortBy?: keyof Product | string,
  sortOrder: "asc" | "desc" = "asc",
) {
  const limit = 15; // like 12 or 15 in 1 go
  const skip = (Number(page) - 1) * limit;

  // Filter items
  let filtered = mockProducts.filter((item) => {
    const matchesQuery = item.name.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category ? item.category === category : true;
    return matchesQuery && matchesCategory;
  });

  // Sort items dynamically if a key is passed and it isn't a utility key like '_cb'
  if (sortBy && sortBy !== "_cb") {
    filtered.sort((a, b) => {
      // Safely access values using index signature casting if needed
      const valA = a[sortBy as keyof Product];
      const valB = b[sortBy as keyof Product];

      if (valA === undefined || valB === undefined) return 0;

      // Handle numerical sorting
      if (typeof valA === "number" && typeof valB === "number") {
        return sortOrder === "asc" ? valA - valB : valB - valA;
      }

      // Handle alphabetical/string sorting
      const strA = String(valA).toLowerCase();
      const strB = String(valB).toLowerCase();

      if (strA < strB) return sortOrder === "asc" ? -1 : 1;
      if (strA > strB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });
  }

  return {
    products: filtered.slice(skip, skip + limit),
    totalPages: Math.ceil(filtered.length / limit) || 1,
  };
}

// 2. NEW FUNCTION: Fetch a single product by its slug
export async function getProductBySlug(slug: string): Promise<Product | null> {
  // Simulates a tiny network/DB delay
  await new Promise((resolve) => setTimeout(resolve, 50));

  const product = mockProducts.find((item) => item.slug === slug);
  return product || null;
}

// 3. NEW FUNCTION: Fetch product table header by its slug
export async function getProductTableHeader(): Promise<TableHeader[] | null> {
  // Simulates a tiny network/DB delay
  await new Promise((resolve) => setTimeout(resolve, 50));

  return productTableHeaders || null;
}
