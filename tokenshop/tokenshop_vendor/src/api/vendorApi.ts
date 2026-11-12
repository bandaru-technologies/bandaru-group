import { apiClient } from './client';
import {
  CreateSlotRequest,
  OtpResponse,
  SlotResponse,
  SlotTokenResponse,
  VendorAuthResponse,
  VendorEnrollmentRequest,
  VendorResponse,
} from '../types/vendor';

export const vendorApi = {
  requestOtp: (mobileNumber: string) =>
    apiClient.post<OtpResponse>('/api/vendor/auth/request-otp', { mobileNumber }),

  verifyOtp: (mobileNumber: string, otp: string) =>
    apiClient.post<VendorAuthResponse>('/api/vendor/auth/verify-otp', { mobileNumber, otp }),

  enroll: (token: string, request: VendorEnrollmentRequest) =>
    apiClient.post<VendorResponse>('/api/vendor/enroll', request, token),

  me: (token: string) => apiClient.get<VendorResponse>('/api/vendor/me', token),

  createSlot: (token: string, request: CreateSlotRequest) =>
    apiClient.post<SlotResponse>('/api/vendor/slots', request, token),

  listSlots: (token: string) => apiClient.get<SlotResponse[]>('/api/vendor/slots', token),

  listTokens: (token: string, slotId: number) =>
    apiClient.get<SlotTokenResponse[]>(`/api/vendor/slots/${slotId}/tokens`, token),

  closeSlot: (token: string, slotId: number) =>
    apiClient.post<SlotResponse>(`/api/vendor/slots/${slotId}/close`, undefined, token),

  callNextToken: (token: string, slotId: number) =>
    apiClient.post<SlotTokenResponse>(`/api/vendor/slots/${slotId}/call-next`, undefined, token),
};
