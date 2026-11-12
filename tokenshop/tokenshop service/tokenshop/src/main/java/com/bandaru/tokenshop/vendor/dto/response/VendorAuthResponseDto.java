package com.bandaru.tokenshop.vendor.dto.response;

import com.bandaru.tokenshop.vendor.entity.VendorStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class VendorAuthResponseDto {

    private String token;
    private Long vendorId;
    private VendorStatus status;
    private boolean enrollmentRequired;
}
