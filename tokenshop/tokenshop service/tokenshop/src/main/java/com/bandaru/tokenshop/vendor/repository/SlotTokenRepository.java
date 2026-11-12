package com.bandaru.tokenshop.vendor.repository;

import com.bandaru.tokenshop.vendor.entity.SlotToken;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SlotTokenRepository extends JpaRepository<SlotToken, Long> {

    List<SlotToken> findBySlotIdOrderByTokenNumberAsc(Long slotId);

    long countBySlotId(Long slotId);

    long countBySlotIdAndStatus(Long slotId, com.bandaru.tokenshop.vendor.entity.SlotTokenStatus status);

    java.util.Optional<SlotToken> findFirstBySlotIdAndStatusOrderByTokenNumberAsc(
            Long slotId, com.bandaru.tokenshop.vendor.entity.SlotTokenStatus status);

    java.util.Optional<SlotToken> findFirstBySlotIdAndStatusInOrderByTokenNumberAsc(
            Long slotId, java.util.Collection<com.bandaru.tokenshop.vendor.entity.SlotTokenStatus> statuses);

    List<SlotToken> findByCustomerMobileNumberOrderByCreatedAtDesc(String customerMobileNumber);
}
