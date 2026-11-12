import { useCallback, useEffect, useState } from 'react';
import { adminApi } from './api/adminApi.ts';
import { ApiError } from './api/client.ts';
import { StatusTabs } from './components/StatusTabs';
import { VendorList } from './components/VendorList';
import { VendorDetail } from './components/VendorDetail';
import type { Vendor, VendorStatus } from './types/vendor';
import './App.css';

function App() {
  const [status, setStatus] = useState<VendorStatus>('PENDING');
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [selected, setSelected] = useState<Vendor | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();

  const loadVendors = useCallback(async (targetStatus: VendorStatus) => {
    setLoading(true);
    setError(undefined);
    try {
      const result = await adminApi.listVendors(targetStatus);
      setVendors(result);
      setSelected(null);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not load vendors.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadVendors(status);
  }, [status, loadVendors]);

  const handleApprove = async () => {
    if (!selected) return;
    await adminApi.approveVendor(selected.id);
    await loadVendors(status);
  };

  const handleReject = async (reason: string) => {
    if (!selected) return;
    await adminApi.rejectVendor(selected.id, reason);
    await loadVendors(status);
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>tokenshop_admin</h1>
        <p>Review vendor enrollments and approve or reject them.</p>
      </header>

      <StatusTabs active={status} onChange={setStatus} />

      <main className="app-main">
        <section className="app-main__list">
          {loading ? (
            <p className="empty-text">Loading…</p>
          ) : error ? (
            <p className="error-banner">{error}</p>
          ) : (
            <VendorList vendors={vendors} selectedId={selected?.id ?? null} onSelect={setSelected} />
          )}
        </section>

        <section className="app-main__detail">
          {selected ? (
            <VendorDetail vendor={selected} onApprove={handleApprove} onReject={handleReject} />
          ) : (
            <p className="empty-text">Select a vendor to view details.</p>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
