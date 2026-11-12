package com.bandaru.tokenshop.vendor.dto.response;

import com.bandaru.tokenshop.vendor.entity.SlotToken;
import com.bandaru.tokenshop.vendor.entity.SlotTokenStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SlotTokenResponseDto {

    private Long id;
    private int tokenNumber;
    private LocalTime startTime;
    private LocalTime endTime;
    private SlotTokenStatus status;
    private String customerMobileNumber;

    public static SlotTokenResponseDto from(SlotToken token) {
        return SlotTokenResponseDto.builder()
                .id(token.getId())
                .tokenNumber(token.getTokenNumber())
                .startTime(token.getStartTime())
                .endTime(token.getEndTime())
                .status(token.getStatus())
                .customerMobileNumber(token.getCustomerMobileNumber())
                .build();
    }
}
