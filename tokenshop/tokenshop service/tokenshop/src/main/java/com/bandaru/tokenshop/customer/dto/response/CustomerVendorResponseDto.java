package com.bandaru.tokenshop.customer.dto.response;

import com.bandaru.tokenshop.vendor.entity.Vendor;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Public-facing vendor summary shown to customers browsing approved vendors.
 * Deliberately omits mobile number / internal review fields.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CustomerVendorResponseDto {

    private Long id;
    private String businessName;
    private String category;
    private String address;
    private Double latitude;
    private Double longitude;

    public static CustomerVendorResponseDto from(Vendor vendor) {
        return CustomerVendorResponseDto.builder()
                .id(vendor.getId())
                .businessName(vendor.getBusinessName())
                .category(vendor.getCategory())
                .address(vendor.getAddress())
                .latitude(vendor.getLatitude())
                .longitude(vendor.getLongitude())
                .build();
    }
}
