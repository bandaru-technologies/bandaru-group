package com.bandaru.tokenshop.customer.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;

/**
 * Live queue status for a vendor's slot on a given date - what customers see
 * as "now serving" before they've booked a token themselves.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class QueueStatusResponseDto {

    private Long slotId;
    private LocalDate slotDate;
    private LocalTime startTime;
    private LocalTime endTime;
    private int tokenIntervalMinutes;
    private int totalTokens;
    private int bookedTokens;
    private int availableTokens;

    /** Token number currently being served, or null if none has been called yet. */
    private Integer nowServingTokenNumber;

    private LocalTime nowServingStartTime;
    private LocalTime nowServingEndTime;
}
