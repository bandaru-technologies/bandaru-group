package com.bandaru.tokenshop.vendor.service;

import com.bandaru.tokenshop.vendor.dto.event.VendorStatusChangedEvent;

public interface VendorNotificationProducerService {

    void publishStatusChanged(VendorStatusChangedEvent event);
}
