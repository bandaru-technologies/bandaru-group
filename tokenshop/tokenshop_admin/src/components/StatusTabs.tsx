import type { VendorStatus } from '../types/vendor';

const TABS: VendorStatus[] = ['PENDING', 'APPROVED', 'REJECTED'];

interface StatusTabsProps {
  active: VendorStatus;
  onChange: (status: VendorStatus) => void;
}

export function StatusTabs({ active, onChange }: StatusTabsProps) {
  return (
    <div className="status-tabs">
      {TABS.map((tab) => (
        <button
          key={tab}
          type="button"
          className={`status-tab ${active === tab ? 'status-tab--active' : ''}`}
          onClick={() => onChange(tab)}
        >
          {tab.charAt(0) + tab.slice(1).toLowerCase()}
        </button>
      ))}
    </div>
  );
}
