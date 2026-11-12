package com.bandaru.tokenshop.vendor.service;

import com.bandaru.tokenshop.vendor.dto.request.CreateSlotRequestDto;
import com.bandaru.tokenshop.vendor.dto.response.SlotResponseDto;
import com.bandaru.tokenshop.vendor.dto.response.SlotTokenResponseDto;

import java.util.List;

public interface SlotService {

    SlotResponseDto createSlot(Long vendorId, CreateSlotRequestDto request);

    List<SlotResponseDto> listSlots(Long vendorId);

    List<SlotTokenResponseDto> listTokens(Long vendorId, Long slotId);

    SlotResponseDto closeSlot(Long vendorId, Long slotId);

    /** Marks the current IN_SERVICE token (if any) COMPLETED and moves the next BOOKED/AVAILABLE token to IN_SERVICE. */
    SlotTokenResponseDto callNextToken(Long vendorId, Long slotId);
}
