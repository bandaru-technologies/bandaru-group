package com.bandaru.tokenshop.customer.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;

/**
 * A customer's own booked token, including its position in the queue and an
 * estimated wait time computed from how many tokens are still ahead of it.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MyTokenResponseDto {

    private Long tokenId;
    private Long slotId;
    private Long vendorId;
    private String vendorBusinessName;
    private LocalDate slotDate;
    private int tokenNumber;
    private LocalTime startTime;
    private LocalTime endTime;
    private String status;

    /** How many tokens are still ahead of this one in the queue (0 = you're next / being served). */
    private int tokensAhead;

    /** Estimated minutes until this token is likely to be called. */
    private long estimatedWaitMinutes;

    private Integer nowServingTokenNumber;
}
