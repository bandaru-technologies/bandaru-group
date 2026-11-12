package com.bandaru.tokenshop.vendor.service;

import com.bandaru.tokenshop.vendor.entity.OtpVerification;
import com.bandaru.tokenshop.vendor.repository.OtpVerificationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.time.Instant;
import java.time.temporal.ChronoUnit;

@Slf4j
@Service
@RequiredArgsConstructor
public class OtpServiceImpl implements OtpService {

    private static final long OTP_VALIDITY_SECONDS = 300; // 5 minutes
    private static final int MAX_ATTEMPTS = 5;

    private final OtpVerificationRepository otpVerificationRepository;
    private final SecureRandom secureRandom = new SecureRandom();

    @Value("${vendor.otp.debug-expose:true}")
    private boolean debugExposeOtp;

    @Override
    public OtpGenerationResult generateAndSendOtp(String mobileNumber) {
        String otp = String.format("%06d", secureRandom.nextInt(1_000_000));
        Instant now = Instant.now();

        OtpVerification otpVerification = OtpVerification.builder()
                .mobileNumber(mobileNumber)
                .otp(otp)
                .expiresAt(now.plus(OTP_VALIDITY_SECONDS, ChronoUnit.SECONDS))
                .verified(false)
                .attemptCount(0)
                .createdAt(now)
                .build();
        otpVerificationRepository.save(otpVerification);

        // TODO: integrate with an SMS gateway. Logged for now so it's usable in dev.
        log.info("Generated OTP {} for mobile number {}", otp, mobileNumber);

        return new OtpGenerationResult(OTP_VALIDITY_SECONDS, debugExposeOtp ? otp : null);
    }

    @Override
    public boolean verifyOtp(String mobileNumber, String otp) {
        return otpVerificationRepository
                .findTopByMobileNumberAndVerifiedFalseOrderByCreatedAtDesc(mobileNumber)
                .filter(record -> record.getAttemptCount() < MAX_ATTEMPTS)
                .map(record -> {
                    record.setAttemptCount(record.getAttemptCount() + 1);
                    boolean isValid = record.getOtp().equals(otp) && record.getExpiresAt().isAfter(Instant.now());
                    if (isValid) {
                        record.setVerified(true);
                    }
                    otpVerificationRepository.save(record);
                    return isValid;
                })
                .orElse(false);
    }
}
