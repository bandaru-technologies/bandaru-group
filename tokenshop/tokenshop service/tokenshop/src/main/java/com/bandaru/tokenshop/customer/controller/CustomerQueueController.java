package com.bandaru.tokenshop.customer.controller;

import com.bandaru.tokenshop.customer.dto.request.BookTokenRequestDto;
import com.bandaru.tokenshop.customer.dto.response.CustomerVendorResponseDto;
import com.bandaru.tokenshop.customer.dto.response.MyTokenResponseDto;
import com.bandaru.tokenshop.customer.dto.response.QueueStatusResponseDto;
import com.bandaru.tokenshop.customer.service.CustomerQueueService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.List;

/**
 * Customer-facing endpoints (tokenshop_customer app): browse approved
 * vendors, view live "now serving" / wait-time status, and book/cancel a
 * token. No login/OTP is required yet - customers are identified purely by
 * mobile number (mirrors the simplicity of vendor's dev-mode OTP flow).
 */
@RestController
@RequestMapping("/api/customer")
@RequiredArgsConstructor
public class CustomerQueueController {

    private final CustomerQueueService customerQueueService;

    @GetMapping("/vendors")
    public List<CustomerVendorResponseDto> listVendors() {
        return customerQueueService.listApprovedVendors();
    }

    @GetMapping("/vendors/{vendorId}/queue")
    public QueueStatusResponseDto getQueueStatus(
            @PathVariable Long vendorId,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return customerQueueService.getQueueStatus(vendorId, date);
    }

    @PostMapping("/vendors/{vendorId}/tokens")
    public MyTokenResponseDto bookToken(
            @PathVariable Long vendorId,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @Valid @RequestBody BookTokenRequestDto request) {
        return customerQueueService.bookNextAvailableToken(vendorId, date, request.getMobileNumber());
    }

    @GetMapping("/tokens")
    public List<MyTokenResponseDto> listMyTokens(@RequestParam String mobileNumber) {
        return customerQueueService.listMyTokens(mobileNumber);
    }

    @DeleteMapping("/tokens/{tokenId}")
    public void cancelToken(@PathVariable Long tokenId, @RequestParam String mobileNumber) {
        customerQueueService.cancelToken(tokenId, mobileNumber);
    }
}
