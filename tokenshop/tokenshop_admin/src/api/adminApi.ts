import { apiClient } from './client';
import type { Vendor, VendorStatus } from '../types/vendor';

export const adminApi = {
  listVendors: (status: VendorStatus) =>
    apiClient.get<Vendor[]>(`/api/admin/vendors?status=${status}`),

  getVendor: (id: number) => apiClient.get<Vendor>(`/api/admin/vendors/${id}`),

  approveVendor: (id: number) => apiClient.post<Vendor>(`/api/admin/vendors/${id}/approve`),

  rejectVendor: (id: number, reason: string) =>
    apiClient.post<Vendor>(`/api/admin/vendors/${id}/reject`, { reason }),
};
