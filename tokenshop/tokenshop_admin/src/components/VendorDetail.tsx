import { useState } from 'react';
import type { Vendor } from '../types/vendor';

interface VendorDetailProps {
  vendor: Vendor;
  onApprove: () => Promise<void>;
  onReject: (reason: string) => Promise<void>;
}

export function VendorDetail({ vendor, onApprove, onReject }: VendorDetailProps) {
  const [rejecting, setRejecting] = useState(false);
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | undefined>();

  const isPending = vendor.status === 'PENDING';

  const handleApprove = async () => {
    setError(undefined);
    setSubmitting(true);
    try {
      await onApprove();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not approve vendor.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmReject = async () => {
    if (!reason.trim()) {
      setError('Please provide a rejection reason.');
      return;
    }
    setError(undefined);
    setSubmitting(true);
    try {
      await onReject(reason.trim());
      setRejecting(false);
      setReason('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not reject vendor.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="vendor-detail">
      <div className="vendor-detail__header">
        <h2>{vendor.businessName || `Vendor #${vendor.id}`}</h2>
        <span className={`status-pill status-pill--${vendor.status.toLowerCase()}`}>
          {vendor.status}
        </span>
      </div>

      <dl className="vendor-detail__fields">
        <div>
          <dt>Mobile Number</dt>
          <dd>{vendor.mobileNumber}</dd>
        </div>
        <div>
          <dt>Category</dt>
          <dd>{vendor.category || '—'}</dd>
        </div>
        <div>
          <dt>Location</dt>
          <dd>{vendor.address || '—'}</dd>
        </div>
        <div>
          <dt>Submitted</dt>
          <dd>{new Date(vendor.createdAt).toLocaleString()}</dd>
        </div>
        {vendor.status === 'REJECTED' && (
          <div>
            <dt>Rejection Reason</dt>
            <dd>{vendor.rejectionReason}</dd>
          </div>
        )}
      </dl>

      {error && <p className="error-banner">{error}</p>}

      {isPending && !rejecting && (
        <div className="vendor-detail__actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={handleApprove}
            disabled={submitting}
          >
            {submitting ? 'Approving…' : 'Approve'}
          </button>
          <button
            type="button"
            className="btn btn--danger-outline"
            onClick={() => setRejecting(true)}
            disabled={submitting}
          >
            Reject
          </button>
        </div>
      )}

      {isPending && rejecting && (
        <div className="vendor-detail__reject-form">
          <label htmlFor="reject-reason">Reason for rejection</label>
          <textarea
            id="reject-reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={3}
            placeholder="e.g. Incomplete address, duplicate business…"
          />
          <div className="vendor-detail__actions">
            <button
              type="button"
              className="btn btn--danger"
              onClick={handleConfirmReject}
              disabled={submitting}
            >
              {submitting ? 'Rejecting…' : 'Confirm Reject'}
            </button>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => {
                setRejecting(false);
                setReason('');
                setError(undefined);
              }}
              disabled={submitting}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
