package com.bandaru.tokenshop.vendor.controller;

import com.bandaru.tokenshop.vendor.dto.request.VendorEnrollmentRequestDto;
import com.bandaru.tokenshop.vendor.dto.response.VendorResponseDto;
import com.bandaru.tokenshop.vendor.service.VendorAuthService;
import com.bandaru.tokenshop.vendor.service.VendorService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Vendor-facing enrollment and profile endpoints, authenticated via the
 * bearer session token issued by {@link VendorAuthController}.
 */
@RestController
@RequestMapping("/api/vendor")
@RequiredArgsConstructor
public class VendorController {

    private final VendorService vendorService;
    private final VendorAuthService vendorAuthService;

    @PostMapping("/enroll")
    public VendorResponseDto enroll(@RequestHeader("Authorization") String authorizationHeader,
                                     @Valid @RequestBody VendorEnrollmentRequestDto request) {
        Long vendorId = resolveVendorId(authorizationHeader);
        return vendorService.enroll(vendorId, request);
    }

    @GetMapping("/me")
    public VendorResponseDto me(@RequestHeader("Authorization") String authorizationHeader) {
        Long vendorId = resolveVendorId(authorizationHeader);
        return vendorService.getById(vendorId);
    }

    private Long resolveVendorId(String authorizationHeader) {
        String token = authorizationHeader.replaceFirst("(?i)^Bearer\\s+", "");
        return vendorAuthService.resolveVendorIdFromToken(token);
    }
}
