package com.bandaru.tokenshop.customer.service;

import com.bandaru.tokenshop.customer.dto.response.CustomerVendorResponseDto;
import com.bandaru.tokenshop.customer.dto.response.MyTokenResponseDto;
import com.bandaru.tokenshop.customer.dto.response.QueueStatusResponseDto;
import com.bandaru.tokenshop.customer.exception.MyTokenNotFoundException;
import com.bandaru.tokenshop.customer.exception.SlotNotFoundException;
import com.bandaru.tokenshop.customer.exception.TokenNotAvailableException;
import com.bandaru.tokenshop.vendor.entity.Slot;
import com.bandaru.tokenshop.vendor.entity.SlotToken;
import com.bandaru.tokenshop.vendor.entity.SlotTokenStatus;
import com.bandaru.tokenshop.vendor.entity.Vendor;
import com.bandaru.tokenshop.vendor.entity.VendorStatus;
import com.bandaru.tokenshop.vendor.repository.SlotRepository;
import com.bandaru.tokenshop.vendor.repository.SlotTokenRepository;
import com.bandaru.tokenshop.vendor.repository.VendorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CustomerQueueServiceImpl implements CustomerQueueService {

    private static final List<SlotTokenStatus> ACTIVE_STATUSES =
            List.of(SlotTokenStatus.BOOKED, SlotTokenStatus.IN_SERVICE);

    private final VendorRepository vendorRepository;
    private final SlotRepository slotRepository;
    private final SlotTokenRepository slotTokenRepository;

    @Override
    public List<CustomerVendorResponseDto> listApprovedVendors() {
        return vendorRepository.findByStatus(VendorStatus.APPROVED).stream()
                .map(CustomerVendorResponseDto::from)
                .toList();
    }

    @Override
    public QueueStatusResponseDto getQueueStatus(Long vendorId, LocalDate slotDate) {
        Slot slot = requireSlot(vendorId, slotDate);
        return buildQueueStatus(slot);
    }

    @Override
    @Transactional
    public MyTokenResponseDto bookNextAvailableToken(Long vendorId, LocalDate slotDate, String customerMobileNumber) {
        Vendor vendor = vendorRepository.findById(vendorId)
                .orElseThrow(() -> new SlotNotFoundException("Vendor not found: " + vendorId));
        Slot slot = requireSlot(vendorId, slotDate);

        SlotToken token = slotTokenRepository
                .findFirstBySlotIdAndStatusOrderByTokenNumberAsc(slot.getId(), SlotTokenStatus.AVAILABLE)
                .orElseThrow(() -> new TokenNotAvailableException("No tokens are available for this slot right now"));

        Instant now = Instant.now();
        token.setStatus(SlotTokenStatus.BOOKED);
        token.setCustomerMobileNumber(customerMobileNumber);
        token.setUpdatedAt(now);
        SlotToken saved = slotTokenRepository.save(token);

        return toMyToken(saved, slot, vendor);
    }

    @Override
    public List<MyTokenResponseDto> listMyTokens(String customerMobileNumber) {
        return slotTokenRepository.findByCustomerMobileNumberOrderByCreatedAtDesc(customerMobileNumber).stream()
                .map(token -> {
                    Slot slot = slotRepository.findById(token.getSlotId())
                            .orElseThrow(() -> new SlotNotFoundException("Slot not found: " + token.getSlotId()));
                    Vendor vendor = vendorRepository.findById(slot.getVendorId())
                            .orElseThrow(() -> new SlotNotFoundException("Vendor not found: " + slot.getVendorId()));
                    return toMyToken(token, slot, vendor);
                })
                .toList();
    }

    @Override
    @Transactional
    public void cancelToken(Long tokenId, String customerMobileNumber) {
        SlotToken token = slotTokenRepository.findById(tokenId)
                .filter(t -> customerMobileNumber.equals(t.getCustomerMobileNumber()))
                .orElseThrow(() -> new MyTokenNotFoundException("Token not found for this customer: " + tokenId));

        if (token.getStatus() != SlotTokenStatus.BOOKED) {
            throw new TokenNotAvailableException("Only a booked (not yet served) token can be cancelled");
        }
        token.setStatus(SlotTokenStatus.AVAILABLE);
        token.setCustomerMobileNumber(null);
        token.setUpdatedAt(Instant.now());
        slotTokenRepository.save(token);
    }

    private QueueStatusResponseDto buildQueueStatus(Slot slot) {
        List<SlotToken> tokens = slotTokenRepository.findBySlotIdOrderByTokenNumberAsc(slot.getId());
        int total = tokens.size();
        int booked = (int) tokens.stream().filter(t -> t.getStatus() == SlotTokenStatus.BOOKED).count();
        int available = (int) tokens.stream().filter(t -> t.getStatus() == SlotTokenStatus.AVAILABLE).count();

        SlotToken nowServing = tokens.stream()
                .filter(t -> t.getStatus() == SlotTokenStatus.IN_SERVICE)
                .findFirst()
                .orElse(null);

        return QueueStatusResponseDto.builder()
                .slotId(slot.getId())
                .slotDate(slot.getSlotDate())
                .startTime(slot.getStartTime())
                .endTime(slot.getEndTime())
                .tokenIntervalMinutes(slot.getTokenIntervalMinutes())
                .totalTokens(total)
                .bookedTokens(booked)
                .availableTokens(available)
                .nowServingTokenNumber(nowServing != null ? nowServing.getTokenNumber() : null)
                .nowServingStartTime(nowServing != null ? nowServing.getStartTime() : null)
                .nowServingEndTime(nowServing != null ? nowServing.getEndTime() : null)
                .build();
    }

    private MyTokenResponseDto toMyToken(SlotToken token, Slot slot, Vendor vendor) {
        List<SlotToken> tokens = slotTokenRepository.findBySlotIdOrderByTokenNumberAsc(slot.getId());

        int tokensAhead = (int) tokens.stream()
                .filter(t -> t.getTokenNumber() < token.getTokenNumber())
                .filter(t -> ACTIVE_STATUSES.contains(t.getStatus()))
                .count();

        Integer nowServingTokenNumber = tokens.stream()
                .filter(t -> t.getStatus() == SlotTokenStatus.IN_SERVICE)
                .map(SlotToken::getTokenNumber)
                .findFirst()
                .orElse(null);

        return MyTokenResponseDto.builder()
                .tokenId(token.getId())
                .slotId(slot.getId())
                .vendorId(vendor.getId())
                .vendorBusinessName(vendor.getBusinessName())
                .slotDate(slot.getSlotDate())
                .tokenNumber(token.getTokenNumber())
                .startTime(token.getStartTime())
                .endTime(token.getEndTime())
                .status(token.getStatus().name())
                .tokensAhead(tokensAhead)
                .estimatedWaitMinutes((long) tokensAhead * slot.getTokenIntervalMinutes())
                .nowServingTokenNumber(nowServingTokenNumber)
                .build();
    }

    private Slot requireSlot(Long vendorId, LocalDate slotDate) {
        LocalDate date = slotDate != null ? slotDate : LocalDate.now();
        return slotRepository.findByVendorIdAndSlotDate(vendorId, date)
                .orElseThrow(() -> new SlotNotFoundException(
                        "No slot open for vendor " + vendorId + " on " + date));
    }
}
