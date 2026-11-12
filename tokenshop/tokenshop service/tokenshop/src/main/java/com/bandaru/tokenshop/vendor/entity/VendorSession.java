package com.bandaru.tokenshop.vendor.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

/**
 * An opaque bearer session token issued to a vendor after successful OTP
 * verification. Kept simple (no JWT dependency) since none is on the
 * classpath yet; swap for JWT later without touching callers of
 * {@code VendorAuthService}.
 */
@Entity
@Table(name = "vendor_sessions")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class VendorSession {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "token", nullable = false, unique = true, length = 64)
    private String token;

    @Column(name = "vendor_id", nullable = false)
    private Long vendorId;

    @Column(name = "expires_at", nullable = false)
    private Instant expiresAt;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;
}
