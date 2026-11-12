package com.bandaru.tokenshop.vendor.repository;

import com.bandaru.tokenshop.vendor.entity.Vendor;
import com.bandaru.tokenshop.vendor.entity.VendorStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface VendorRepository extends JpaRepository<Vendor, Long> {

    Optional<Vendor> findByMobileNumber(String mobileNumber);

    List<Vendor> findByStatus(VendorStatus status);

    boolean existsByMobileNumber(String mobileNumber);
}
