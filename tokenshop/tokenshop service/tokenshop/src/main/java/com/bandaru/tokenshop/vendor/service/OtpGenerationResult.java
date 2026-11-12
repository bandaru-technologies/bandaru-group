package com.bandaru.tokenshop.vendor.service;

/**
 * Result of generating an OTP. {@code otp} is only populated when
 * {@code vendor.otp.debug-expose=true} (default, since no real SMS gateway
 * is wired yet) so local/dev clients can display it without reading logs.
 */
public record OtpGenerationResult(long expiresInSeconds, String otp) {
}
