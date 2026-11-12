package com.bandaru.tokenshop.vendor.entity;

/**
 * State of an individual customer-facing token carved out of a {@link Slot}.
 */
public enum SlotTokenStatus {
    AVAILABLE,
    BOOKED,
    IN_SERVICE,
    COMPLETED,
    CANCELLED
}
