package com.bandaru.tokenshop.vendor.dto.event;

import com.bandaru.tokenshop.vendor.entity.VendorStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Kafka payload published whenever a vendor's enrollment status changes,
 * consumed by tokenshop_notification to alert the vendor.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class VendorStatusChangedEvent {

    private Long vendorId;
    private String mobileNumber;
    private String businessName;
    private VendorStatus status;
    private String rejectionReason;
}
