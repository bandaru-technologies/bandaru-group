export type VendorStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface Vendor {
  id: number;
  mobileNumber: string;
  businessName: string | null;
  category: string | null;
  address: string | null;
  latitude: number | null;
  longitude: number | null;
  status: VendorStatus;
  rejectionReason: string | null;
  createdAt: string;
}
