package com.bandaru.tokenshop.vendor.service;

import com.bandaru.tokenshop.vendor.dto.event.VendorStatusChangedEvent;
import com.bandaru.tokenshop.vendor.dto.request.VendorEnrollmentRequestDto;
import com.bandaru.tokenshop.vendor.dto.response.VendorResponseDto;
import com.bandaru.tokenshop.vendor.entity.Vendor;
import com.bandaru.tokenshop.vendor.entity.VendorStatus;
import com.bandaru.tokenshop.vendor.exception.VendorNotFoundException;
import com.bandaru.tokenshop.vendor.repository.VendorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
@RequiredArgsConstructor
public class VendorServiceImpl implements VendorService {

    private final VendorRepository vendorRepository;
    private final VendorNotificationProducerService notificationProducerService;

    @Override
    @Transactional
    public VendorResponseDto enroll(Long vendorId, VendorEnrollmentRequestDto request) {
        Vendor vendor = findVendorOrThrow(vendorId);

        vendor.setBusinessName(request.getBusinessName());
        vendor.setCategory(request.getCategory());
        vendor.setAddress(request.getAddress());
        vendor.setLatitude(request.getLatitude());
        vendor.setLongitude(request.getLongitude());
        vendor.setStatus(VendorStatus.PENDING);
        vendor.setUpdatedAt(Instant.now());

        Vendor saved = vendorRepository.save(vendor);
        return VendorResponseDto.from(saved);
    }

    @Override
    public VendorResponseDto getById(Long vendorId) {
        return VendorResponseDto.from(findVendorOrThrow(vendorId));
    }

    @Override
    public List<VendorResponseDto> listByStatus(VendorStatus status) {
        return vendorRepository.findByStatus(status).stream()
                .map(VendorResponseDto::from)
                .toList();
    }

    @Override
    @Transactional
    public VendorResponseDto approve(Long vendorId, String approvedBy) {
        Vendor vendor = findVendorOrThrow(vendorId);
        vendor.setStatus(VendorStatus.APPROVED);
        vendor.setApprovedBy(approvedBy);
        vendor.setApprovedAt(Instant.now());
        vendor.setRejectionReason(null);
        vendor.setUpdatedAt(Instant.now());

        Vendor saved = vendorRepository.save(vendor);
        publishStatusChanged(saved);
        return VendorResponseDto.from(saved);
    }

    @Override
    @Transactional
    public VendorResponseDto reject(Long vendorId, String reason) {
        Vendor vendor = findVendorOrThrow(vendorId);
        vendor.setStatus(VendorStatus.REJECTED);
        vendor.setRejectionReason(reason);
        vendor.setUpdatedAt(Instant.now());

        Vendor saved = vendorRepository.save(vendor);
        publishStatusChanged(saved);
        return VendorResponseDto.from(saved);
    }

    private void publishStatusChanged(Vendor vendor) {
        notificationProducerService.publishStatusChanged(VendorStatusChangedEvent.builder()
                .vendorId(vendor.getId())
                .mobileNumber(vendor.getMobileNumber())
                .businessName(vendor.getBusinessName())
                .status(vendor.getStatus())
                .rejectionReason(vendor.getRejectionReason())
                .build());
    }

    private Vendor findVendorOrThrow(Long vendorId) {
        return vendorRepository.findById(vendorId)
                .orElseThrow(() -> new VendorNotFoundException("Vendor not found: " + vendorId));
    }
}
