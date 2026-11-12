package com.bandaru.tokenshop.vendor.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class VendorEnrollmentRequestDto {

    @NotBlank
    private String businessName;

    @NotBlank
    private String category;

    @NotBlank
    private String address;

    private Double latitude;

    private Double longitude;
}
