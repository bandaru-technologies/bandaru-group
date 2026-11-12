/**
 * Static mega-menu structure for the top nav, inspired by Pothys' layout.
 * Each sub-label doesn't have its own backend taxonomy (the API only has 5
 * top-level categories), so every link in a column routes to its parent
 * category's shop page — the labels just give shoppers a richer sense of
 * what's inside that category before they click through.
 */
export const MENU_ITEMS = [
  {
    label: 'Pure Silk Sarees',
    categorySlug: 'kanchipuram-silk',
    highlight: true,
    columns: [
      {
        title: 'Shop Pure Silk Sarees',
        categorySlug: 'kanchipuram-silk',
        links: [
          'Kanchipuram Traditional',
          'Wedding Sarees',
          'Tissue Silk',
          'Soft Silk',
          'Vintage Silk Cotton',
          'Temple Border Silk',
        ],
      },
      {
        title: 'Banarasi',
        categorySlug: 'banarasi-silk',
        links: [
          'Pure Banarasi Silk',
          'Banarasi Georgette',
          'Banarasi Tissue',
          'Banarasi Organza',
          'Semi Banarasi Katan',
        ],
      },
    ],
  },
  {
    label: 'Sarees',
    categorySlug: 'cotton-handloom',
    columns: [
      {
        title: 'Shop Sarees',
        categorySlug: 'cotton-handloom',
        links: ['Cotton Handloom', 'Linen Sarees', 'Chiffon & Georgette', 'Printed Sarees', 'Everyday Cotton'],
      },
      {
        title: 'By Occasion',
        categorySlug: 'cotton-handloom',
        links: ['Office Wear', 'Festive Edit', 'Casual Daily Wear'],
      },
    ],
  },
  {
    label: 'Designer Sarees',
    categorySlug: 'designer-party-wear',
    columns: [
      {
        title: 'Designer Collection',
        categorySlug: 'designer-party-wear',
        links: ['Embellished Sarees', 'Sequin Work', 'Contemporary Drapes', 'Party Wear', 'Celebrity Picks'],
      },
    ],
  },
  {
    label: 'Blouse Materials',
    categorySlug: 'blouse-materials',
    columns: [
      {
        title: 'Blouse & Dress Material',
        categorySlug: 'blouse-materials',
        links: ['Matching Blouse Pieces', 'Contrast Blouse Pieces', 'Readymade Blouses', 'Designer Blouse Fabric'],
      },
    ],
  },
  {
    label: 'Women',
    categorySlug: 'women-ethnic-wear',
    columns: [
      {
        title: 'Women\'s Ethnic Wear',
        categorySlug: 'women-ethnic-wear',
        links: ['Anarkali Suits', 'Salwar Kameez', 'Kurta Sets', 'Dupattas'],
      },
    ],
  },
  {
    label: 'Men',
    categorySlug: 'men-ethnic-wear',
    columns: [
      {
        title: 'Men\'s Ethnic Wear',
        categorySlug: 'men-ethnic-wear',
        links: ['Silk Dhotis', 'Kurta Sets', 'Angavastrams', 'Wedding Collection'],
      },
    ],
  },
  {
    label: 'Heritage Edit ✨',
    categorySlug: 'kanchipuram-silk',
    highlight: true,
    columns: [
      {
        title: 'Heritage Weaves',
        categorySlug: 'kanchipuram-silk',
        links: ['Kanchipuram Classics', 'Bridal Trousseau', 'Temple Jewellery Border', 'Vintage Revival'],
      },
    ],
  },
  {
    label: 'New Arrivals',
    link: '/shop?sort=newest',
  },
];
