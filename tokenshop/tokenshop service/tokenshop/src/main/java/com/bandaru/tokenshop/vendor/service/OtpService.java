package com.bandaru.tokenshop.vendor.service;

public interface OtpService {

    /**
     * Generates and "sends" (currently logged; wire to SMS gateway later) an
     * OTP for the given mobile number.
     */
    OtpGenerationResult generateAndSendOtp(String mobileNumber);

    /**
     * Validates the OTP for the given mobile number.
     *
     * @return true if the OTP is correct and not expired.
     */
    boolean verifyOtp(String mobileNumber, String otp);
}
