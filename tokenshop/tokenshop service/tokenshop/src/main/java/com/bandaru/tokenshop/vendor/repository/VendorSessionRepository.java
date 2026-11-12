package com.bandaru.tokenshop.vendor.repository;

import com.bandaru.tokenshop.vendor.entity.VendorSession;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface VendorSessionRepository extends JpaRepository<VendorSession, Long> {

    Optional<VendorSession> findByToken(String token);
}
