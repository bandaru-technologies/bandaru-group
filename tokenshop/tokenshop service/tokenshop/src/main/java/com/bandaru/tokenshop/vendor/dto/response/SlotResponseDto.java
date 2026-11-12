package com.bandaru.tokenshop.vendor.dto.response;

import com.bandaru.tokenshop.vendor.entity.Slot;
import com.bandaru.tokenshop.vendor.entity.SlotStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SlotResponseDto {

    private Long id;
    private LocalDate slotDate;
    private LocalTime startTime;
    private LocalTime endTime;
    private int tokenIntervalMinutes;
    private SlotStatus status;
    private int totalTokens;
    private int bookedTokens;

    public static SlotResponseDto from(Slot slot, int totalTokens, int bookedTokens) {
        return SlotResponseDto.builder()
                .id(slot.getId())
                .slotDate(slot.getSlotDate())
                .startTime(slot.getStartTime())
                .endTime(slot.getEndTime())
                .tokenIntervalMinutes(slot.getTokenIntervalMinutes())
                .status(slot.getStatus())
                .totalTokens(totalTokens)
                .bookedTokens(bookedTokens)
                .build();
    }
}
