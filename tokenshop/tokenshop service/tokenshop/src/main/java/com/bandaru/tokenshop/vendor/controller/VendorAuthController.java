package com.bandaru.tokenshop.vendor.controller;

import com.bandaru.tokenshop.vendor.dto.request.OtpRequestDto;
import com.bandaru.tokenshop.vendor.dto.request.OtpVerifyRequestDto;
import com.bandaru.tokenshop.vendor.dto.response.OtpResponseDto;
import com.bandaru.tokenshop.vendor.dto.response.VendorAuthResponseDto;
import com.bandaru.tokenshop.vendor.service.VendorAuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Mobile-number based OTP login for the tokenshop_vendor app.
 */
@RestController
@RequestMapping("/api/vendor/auth")
@RequiredArgsConstructor
public class VendorAuthController {

    private final VendorAuthService vendorAuthService;

    @PostMapping("/request-otp")
    public OtpResponseDto requestOtp(@Valid @RequestBody OtpRequestDto request) {
        var result = vendorAuthService.requestOtp(request.getMobileNumber());
        return OtpResponseDto.builder()
                .message("OTP sent")
                .expiresInSeconds(result.expiresInSeconds())
                .otp(result.otp())
                .build();
    }

    @PostMapping("/verify-otp")
    public VendorAuthResponseDto verifyOtp(@Valid @RequestBody OtpVerifyRequestDto request) {
        return vendorAuthService.verifyOtpAndLogin(request.getMobileNumber(), request.getOtp());
    }
}
