package com.bandaru.tokenshop.vendor.service;

import com.bandaru.tokenshop.vendor.config.VendorNotificationProducerConfig;
import com.bandaru.tokenshop.vendor.dto.event.VendorStatusChangedEvent;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class VendorNotificationProducerServiceImpl implements VendorNotificationProducerService {

    private final KafkaTemplate<String, Object> vendorKafkaTemplate;
    private final VendorNotificationProducerConfig producerConfig;

    @Override
    public void publishStatusChanged(VendorStatusChangedEvent event) {
        // Kafka is a best-effort side notification here (e.g. local dev has no
        // broker running). Never let a publish failure break the approve/reject
        // API call itself.
        try {
            String topic = producerConfig.getStatusChangedTopic();
            vendorKafkaTemplate.send(topic, String.valueOf(event.getVendorId()), event)
                    .whenComplete((result, ex) -> {
                        if (ex != null) {
                            log.error("Failed to publish vendor status change for vendorId={}", event.getVendorId(), ex);
                        }
                    });
        } catch (Exception ex) {
            log.error("Failed to publish vendor status change for vendorId={}", event.getVendorId(), ex);
        }
    }
}
