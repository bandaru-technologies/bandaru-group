package com.bandaru.tokenshop.vendor.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class VendorRejectRequestDto {

    @NotBlank
    private String reason;
}
