export type VendorStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface VendorAuthResponse {
  token: string;
  vendorId: number;
  status: VendorStatus;
  enrollmentRequired: boolean;
}

export interface VendorResponse {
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

export interface OtpResponse {
  message: string;
  expiresInSeconds: number;
  otp?: string | null;
}

export interface VendorEnrollmentRequest {
  businessName: string;
  category: string;
  address: string;
  latitude?: number;
  longitude?: number;
}

export type SlotStatus = 'ACTIVE' | 'CLOSED';
export type SlotTokenStatus = 'AVAILABLE' | 'BOOKED' | 'IN_SERVICE' | 'COMPLETED' | 'CANCELLED';

export interface SlotResponse {
  id: number;
  slotDate: string;
  startTime: string;
  endTime: string;
  tokenIntervalMinutes: number;
  status: SlotStatus;
  totalTokens: number;
  bookedTokens: number;
}

export interface SlotTokenResponse {
  id: number;
  tokenNumber: number;
  startTime: string;
  endTime: string;
  status: SlotTokenStatus;
  customerMobileNumber?: string;
}

export interface CreateSlotRequest {
  slotDate: string; // YYYY-MM-DD
  startTime: string; // HH:mm:ss
  endTime: string; // HH:mm:ss
  tokenIntervalMinutes: number;
}
