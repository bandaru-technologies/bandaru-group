package com.bandaru.tokenshop.vendor.repository;

import com.bandaru.tokenshop.vendor.entity.Slot;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface SlotRepository extends JpaRepository<Slot, Long> {

    List<Slot> findByVendorIdOrderBySlotDateDesc(Long vendorId);

    boolean existsByVendorIdAndSlotDate(Long vendorId, LocalDate slotDate);

    java.util.Optional<Slot> findByVendorIdAndSlotDate(Long vendorId, LocalDate slotDate);
}
