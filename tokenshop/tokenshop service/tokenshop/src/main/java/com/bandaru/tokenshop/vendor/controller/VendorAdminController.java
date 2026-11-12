package com.bandaru.tokenshop.vendor.controller;

import com.bandaru.tokenshop.vendor.dto.request.VendorRejectRequestDto;
import com.bandaru.tokenshop.vendor.dto.response.VendorResponseDto;
import com.bandaru.tokenshop.vendor.entity.VendorStatus;
import com.bandaru.tokenshop.vendor.service.VendorService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * Reviewed from the tokenshop_admin portal: lists vendor enrollments awaiting
 * review and approves/rejects them.
 *
 * NOTE: admin authentication/authorization is not yet implemented; secure
 * this controller (e.g. Spring Security + admin roles) before shipping.
 */
@RestController
@RequestMapping("/api/admin/vendors")
@RequiredArgsConstructor
public class VendorAdminController {

    private final VendorService vendorService;

    @GetMapping
    public List<VendorResponseDto> list(@RequestParam(defaultValue = "PENDING") VendorStatus status) {
        return vendorService.listByStatus(status);
    }

    @GetMapping("/{vendorId}")
    public VendorResponseDto get(@PathVariable Long vendorId) {
        return vendorService.getById(vendorId);
    }

    @PostMapping("/{vendorId}/approve")
    public VendorResponseDto approve(@PathVariable Long vendorId,
                                      @RequestHeader(value = "X-Admin-User", defaultValue = "admin") String approvedBy) {
        return vendorService.approve(vendorId, approvedBy);
    }

    @PostMapping("/{vendorId}/reject")
    public VendorResponseDto reject(@PathVariable Long vendorId,
                                     @Valid @RequestBody VendorRejectRequestDto request) {
        return vendorService.reject(vendorId, request.getReason());
    }
}
