package com.bandaru.tokenshop.vendor.service;

import com.bandaru.tokenshop.vendor.dto.response.VendorAuthResponseDto;

public interface VendorAuthService {

    /**
     * Requests an OTP be sent to the given mobile number.
     */
    OtpGenerationResult requestOtp(String mobileNumber);

    /**
     * Verifies the OTP and issues a session token. Creates a bare vendor
     * record (PENDING, no business details yet) on first-ever login.
     */
    VendorAuthResponseDto verifyOtpAndLogin(String mobileNumber, String otp);

    /**
     * Resolves the vendor id for a bearer session token.
     *
     * @throws com.bandaru.tokenshop.vendor.exception.InvalidSessionException if the token is missing/expired.
     */
    Long resolveVendorIdFromToken(String token);
}
