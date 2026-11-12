package com.bandaru.tokenshop.vendor.service;

import com.bandaru.tokenshop.vendor.dto.request.VendorEnrollmentRequestDto;
import com.bandaru.tokenshop.vendor.dto.response.VendorResponseDto;
import com.bandaru.tokenshop.vendor.entity.VendorStatus;

import java.util.List;

public interface VendorService {

    VendorResponseDto enroll(Long vendorId, VendorEnrollmentRequestDto request);

    VendorResponseDto getById(Long vendorId);

    List<VendorResponseDto> listByStatus(VendorStatus status);

    VendorResponseDto approve(Long vendorId, String approvedBy);

    VendorResponseDto reject(Long vendorId, String reason);
}
