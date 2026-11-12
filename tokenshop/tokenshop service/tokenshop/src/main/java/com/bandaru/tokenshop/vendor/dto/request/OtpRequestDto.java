package com.bandaru.tokenshop.vendor.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

@Data
public class OtpRequestDto {

    @NotBlank
    @Pattern(regexp = "^[6-9]\\d{9}$", message = "mobileNumber must be a valid 10-digit number")
    private String mobileNumber;
}
