package com.bandaru.tokenshop.vendor.service;

import com.bandaru.tokenshop.vendor.dto.request.CreateSlotRequestDto;
import com.bandaru.tokenshop.vendor.dto.response.SlotResponseDto;
import com.bandaru.tokenshop.vendor.dto.response.SlotTokenResponseDto;
import com.bandaru.tokenshop.vendor.entity.Slot;
import com.bandaru.tokenshop.vendor.entity.SlotStatus;
import com.bandaru.tokenshop.vendor.entity.SlotToken;
import com.bandaru.tokenshop.vendor.entity.SlotTokenStatus;
import com.bandaru.tokenshop.vendor.entity.Vendor;
import com.bandaru.tokenshop.vendor.entity.VendorStatus;
import com.bandaru.tokenshop.vendor.exception.InvalidSlotRequestException;
import com.bandaru.tokenshop.vendor.exception.SlotConflictException;
import com.bandaru.tokenshop.vendor.exception.VendorNotApprovedException;
import com.bandaru.tokenshop.vendor.exception.VendorNotFoundException;
import com.bandaru.tokenshop.vendor.repository.SlotRepository;
import com.bandaru.tokenshop.vendor.repository.SlotTokenRepository;
import com.bandaru.tokenshop.vendor.repository.VendorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SlotServiceImpl implements SlotService {

    private final SlotRepository slotRepository;
    private final SlotTokenRepository slotTokenRepository;
    private final VendorRepository vendorRepository;

    @Override
    @Transactional
    public SlotResponseDto createSlot(Long vendorId, CreateSlotRequestDto request) {
        Vendor vendor = requireApprovedVendor(vendorId);

        if (!request.getEndTime().isAfter(request.getStartTime())) {
            throw new InvalidSlotRequestException("endTime must be after startTime");
        }
        if (slotRepository.existsByVendorIdAndSlotDate(vendor.getId(), request.getSlotDate())) {
            throw new SlotConflictException("A slot already exists for " + request.getSlotDate());
        }

        Instant now = Instant.now();
        Slot slot = Slot.builder()
                .vendorId(vendor.getId())
                .slotDate(request.getSlotDate())
                .startTime(request.getStartTime())
                .endTime(request.getEndTime())
                .tokenIntervalMinutes(request.getTokenIntervalMinutes())
                .status(SlotStatus.ACTIVE)
                .createdAt(now)
                .build();
        Slot savedSlot = slotRepository.save(slot);

        List<SlotToken> tokens = generateTokens(savedSlot, now);
        slotTokenRepository.saveAll(tokens);

        return SlotResponseDto.from(savedSlot, tokens.size(), 0);
    }

    @Override
    public List<SlotResponseDto> listSlots(Long vendorId) {
        requireApprovedVendor(vendorId);
        return slotRepository.findByVendorIdOrderBySlotDateDesc(vendorId).stream()
                .map(slot -> {
                    long total = slotTokenRepository.countBySlotId(slot.getId());
                    long booked = slotTokenRepository.countBySlotIdAndStatus(slot.getId(), SlotTokenStatus.BOOKED);
                    return SlotResponseDto.from(slot, (int) total, (int) booked);
                })
                .toList();
    }

    @Override
    public List<SlotTokenResponseDto> listTokens(Long vendorId, Long slotId) {
        Slot slot = requireOwnedSlot(vendorId, slotId);
        return slotTokenRepository.findBySlotIdOrderByTokenNumberAsc(slot.getId()).stream()
                .map(SlotTokenResponseDto::from)
                .toList();
    }

    @Override
    @Transactional
    public SlotResponseDto closeSlot(Long vendorId, Long slotId) {
        Slot slot = requireOwnedSlot(vendorId, slotId);
        slot.setStatus(SlotStatus.CLOSED);
        slot.setUpdatedAt(Instant.now());
        Slot saved = slotRepository.save(slot);

        long total = slotTokenRepository.countBySlotId(saved.getId());
        long booked = slotTokenRepository.countBySlotIdAndStatus(saved.getId(), SlotTokenStatus.BOOKED);
        return SlotResponseDto.from(saved, (int) total, (int) booked);
    }

    @Override
    @Transactional
    public SlotTokenResponseDto callNextToken(Long vendorId, Long slotId) {
        Slot slot = requireOwnedSlot(vendorId, slotId);
        Instant now = Instant.now();

        slotTokenRepository.findFirstBySlotIdAndStatusOrderByTokenNumberAsc(slot.getId(), SlotTokenStatus.IN_SERVICE)
                .ifPresent(current -> {
                    current.setStatus(SlotTokenStatus.COMPLETED);
                    current.setUpdatedAt(now);
                    slotTokenRepository.save(current);
                });

        SlotToken next = slotTokenRepository
                .findFirstBySlotIdAndStatusInOrderByTokenNumberAsc(
                        slot.getId(), List.of(SlotTokenStatus.BOOKED, SlotTokenStatus.AVAILABLE))
                .orElseThrow(() -> new InvalidSlotRequestException("No more tokens to call for this slot"));
        next.setStatus(SlotTokenStatus.IN_SERVICE);
        next.setUpdatedAt(now);
        SlotToken saved = slotTokenRepository.save(next);
        return SlotTokenResponseDto.from(saved);
    }

    private List<SlotToken> generateTokens(Slot slot, Instant now) {
        List<SlotToken> tokens = new ArrayList<>();
        LocalTime cursor = slot.getStartTime();
        int tokenNumber = 1;
        while (cursor.plusMinutes(slot.getTokenIntervalMinutes()).compareTo(slot.getEndTime()) <= 0
                && !cursor.plusMinutes(slot.getTokenIntervalMinutes()).isBefore(cursor)) {
            LocalTime tokenEnd = cursor.plusMinutes(slot.getTokenIntervalMinutes());
            tokens.add(SlotToken.builder()
                    .slotId(slot.getId())
                    .tokenNumber(tokenNumber++)
                    .startTime(cursor)
                    .endTime(tokenEnd)
                    .status(SlotTokenStatus.AVAILABLE)
                    .createdAt(now)
                    .build());
            cursor = tokenEnd;
            if (tokenEnd.equals(LocalTime.MIDNIGHT)) {
                break; // guard against wrap-around when endTime rolls past midnight
            }
        }
        return tokens;
    }

    private Vendor requireApprovedVendor(Long vendorId) {
        Vendor vendor = vendorRepository.findById(vendorId)
                .orElseThrow(() -> new VendorNotFoundException("Vendor not found: " + vendorId));
        if (vendor.getStatus() != VendorStatus.APPROVED) {
            throw new VendorNotApprovedException("Vendor must be approved before opening slots/tokens");
        }
        return vendor;
    }

    private Slot requireOwnedSlot(Long vendorId, Long slotId) {
        requireApprovedVendor(vendorId);
        Slot slot = slotRepository.findById(slotId)
                .orElseThrow(() -> new InvalidSlotRequestException("Slot not found: " + slotId));
        if (!slot.getVendorId().equals(vendorId)) {
            throw new InvalidSlotRequestException("Slot does not belong to this vendor");
        }
        return slot;
    }
}
