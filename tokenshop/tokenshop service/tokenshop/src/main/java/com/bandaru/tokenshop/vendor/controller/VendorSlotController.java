package com.bandaru.tokenshop.vendor.controller;

import com.bandaru.tokenshop.vendor.dto.request.CreateSlotRequestDto;
import com.bandaru.tokenshop.vendor.dto.response.SlotResponseDto;
import com.bandaru.tokenshop.vendor.dto.response.SlotTokenResponseDto;
import com.bandaru.tokenshop.vendor.service.SlotService;
import com.bandaru.tokenshop.vendor.service.VendorAuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * Lets an APPROVED vendor open a working window (e.g. 9 AM - 9 PM) and
 * generates customer-bookable tokens within it at a fixed interval.
 */
@RestController
@RequestMapping("/api/vendor/slots")
@RequiredArgsConstructor
public class VendorSlotController {

    private final SlotService slotService;
    private final VendorAuthService vendorAuthService;

    @PostMapping
    public SlotResponseDto createSlot(@RequestHeader("Authorization") String authorizationHeader,
                                       @Valid @RequestBody CreateSlotRequestDto request) {
        Long vendorId = resolveVendorId(authorizationHeader);
        return slotService.createSlot(vendorId, request);
    }

    @GetMapping
    public List<SlotResponseDto> listSlots(@RequestHeader("Authorization") String authorizationHeader) {
        Long vendorId = resolveVendorId(authorizationHeader);
        return slotService.listSlots(vendorId);
    }

    @GetMapping("/{slotId}/tokens")
    public List<SlotTokenResponseDto> listTokens(@RequestHeader("Authorization") String authorizationHeader,
                                                  @PathVariable Long slotId) {
        Long vendorId = resolveVendorId(authorizationHeader);
        return slotService.listTokens(vendorId, slotId);
    }

    @PostMapping("/{slotId}/close")
    public SlotResponseDto closeSlot(@RequestHeader("Authorization") String authorizationHeader,
                                      @PathVariable Long slotId) {
        Long vendorId = resolveVendorId(authorizationHeader);
        return slotService.closeSlot(vendorId, slotId);
    }

    @PostMapping("/{slotId}/call-next")
    public SlotTokenResponseDto callNextToken(@RequestHeader("Authorization") String authorizationHeader,
                                               @PathVariable Long slotId) {
        Long vendorId = resolveVendorId(authorizationHeader);
        return slotService.callNextToken(vendorId, slotId);
    }

    private Long resolveVendorId(String authorizationHeader) {
        String token = authorizationHeader.replaceFirst("(?i)^Bearer\\s+", "");
        return vendorAuthService.resolveVendorIdFromToken(token);
    }
}
