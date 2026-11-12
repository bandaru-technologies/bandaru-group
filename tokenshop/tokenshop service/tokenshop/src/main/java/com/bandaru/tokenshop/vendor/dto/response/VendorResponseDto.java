package com.bandaru.tokenshop.vendor.dto.response;

import com.bandaru.tokenshop.vendor.entity.Vendor;
import com.bandaru.tokenshop.vendor.entity.VendorStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class VendorResponseDto {

    private Long id;
    private String mobileNumber;
    private String businessName;
    private String category;
    private String address;
    private Double latitude;
    private Double longitude;
    private VendorStatus status;
    private String rejectionReason;
    private Instant createdAt;

    public static VendorResponseDto from(Vendor vendor) {
        return VendorResponseDto.builder()
                .id(vendor.getId())
                .mobileNumber(vendor.getMobileNumber())
                .businessName(vendor.getBusinessName())
                .category(vendor.getCategory())
                .address(vendor.getAddress())
                .latitude(vendor.getLatitude())
                .longitude(vendor.getLongitude())
                .status(vendor.getStatus())
                .rejectionReason(vendor.getRejectionReason())
                .createdAt(vendor.getCreatedAt())
                .build();
    }
}
