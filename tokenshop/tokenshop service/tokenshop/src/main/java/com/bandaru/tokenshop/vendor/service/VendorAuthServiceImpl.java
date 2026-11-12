package com.bandaru.tokenshop.vendor.service;

import com.bandaru.tokenshop.vendor.dto.response.VendorAuthResponseDto;
import com.bandaru.tokenshop.vendor.entity.Vendor;
import com.bandaru.tokenshop.vendor.entity.VendorSession;
import com.bandaru.tokenshop.vendor.entity.VendorStatus;
import com.bandaru.tokenshop.vendor.exception.InvalidOtpException;
import com.bandaru.tokenshop.vendor.exception.InvalidSessionException;
import com.bandaru.tokenshop.vendor.repository.VendorRepository;
import com.bandaru.tokenshop.vendor.repository.VendorSessionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Base64;

@Service
@RequiredArgsConstructor
public class VendorAuthServiceImpl implements VendorAuthService {

    private static final long SESSION_VALIDITY_DAYS = 30;

    private final OtpService otpService;
    private final VendorRepository vendorRepository;
    private final VendorSessionRepository vendorSessionRepository;
    private final SecureRandom secureRandom = new SecureRandom();

    @Override
    public OtpGenerationResult requestOtp(String mobileNumber) {
        return otpService.generateAndSendOtp(mobileNumber);
    }

    @Override
    @Transactional
    public VendorAuthResponseDto verifyOtpAndLogin(String mobileNumber, String otp) {
        if (!otpService.verifyOtp(mobileNumber, otp)) {
            throw new InvalidOtpException("Invalid or expired OTP");
        }

        Vendor vendor = vendorRepository.findByMobileNumber(mobileNumber)
                .orElseGet(() -> createBareVendor(mobileNumber));

        String token = issueSessionToken(vendor.getId());

        return VendorAuthResponseDto.builder()
                .token(token)
                .vendorId(vendor.getId())
                .status(vendor.getStatus())
                .enrollmentRequired(vendor.getBusinessName() == null)
                .build();
    }

    @Override
    public Long resolveVendorIdFromToken(String token) {
        VendorSession session = vendorSessionRepository.findByToken(token)
                .orElseThrow(() -> new InvalidSessionException("Session not found"));
        if (session.getExpiresAt().isBefore(Instant.now())) {
            throw new InvalidSessionException("Session expired");
        }
        return session.getVendorId();
    }

    private Vendor createBareVendor(String mobileNumber) {
        Vendor vendor = Vendor.builder()
                .mobileNumber(mobileNumber)
                .status(VendorStatus.PENDING)
                .createdAt(Instant.now())
                .build();
        return vendorRepository.save(vendor);
    }

    private String issueSessionToken(Long vendorId) {
        byte[] randomBytes = new byte[32];
        secureRandom.nextBytes(randomBytes);
        String token = Base64.getUrlEncoder().withoutPadding().encodeToString(randomBytes);

        VendorSession session = VendorSession.builder()
                .token(token)
                .vendorId(vendorId)
                .expiresAt(Instant.now().plus(SESSION_VALIDITY_DAYS, ChronoUnit.DAYS))
                .createdAt(Instant.now())
                .build();
        vendorSessionRepository.save(session);

        return token;
    }
}
