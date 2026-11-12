import type { Vendor } from '../types/vendor';

interface VendorListProps {
  vendors: Vendor[];
  selectedId: number | null;
  onSelect: (vendor: Vendor) => void;
}

export function VendorList({ vendors, selectedId, onSelect }: VendorListProps) {
  if (vendors.length === 0) {
    return <p className="empty-text">No vendors in this state.</p>;
  }

  return (
    <ul className="vendor-list">
      {vendors.map((vendor) => (
        <li key={vendor.id}>
          <button
            type="button"
            className={`vendor-list-item ${selectedId === vendor.id ? 'vendor-list-item--active' : ''}`}
            onClick={() => onSelect(vendor)}
          >
            <span className="vendor-list-item__name">
              {vendor.businessName || `Vendor #${vendor.id}`}
            </span>
            <span className="vendor-list-item__meta">{vendor.mobileNumber}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
