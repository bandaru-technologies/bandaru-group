package com.bandaru.tokenshop.vendor.config;

import org.apache.kafka.clients.producer.ProducerConfig;
import org.apache.kafka.common.serialization.StringSerializer;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.kafka.core.DefaultKafkaProducerFactory;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.kafka.core.ProducerFactory;
import org.springframework.kafka.support.serializer.JsonSerializer;

import java.util.HashMap;
import java.util.Map;

/**
 * Producer config for publishing vendor enrollment status change events,
 * consumed downstream by tokenshop_notification.
 *
 * Built from explicit properties (rather than the shared Spring Boot
 * KafkaProperties auto-configuration bean) since the modularized Spring Boot
 * 4 kafka starter doesn't expose that bean on the compile classpath here.
 */
@Configuration
public class VendorNotificationProducerConfig {

    @Value("${spring.kafka.bootstrap-servers:localhost:9092}")
    private String bootstrapServers;

    @Value("${vendor.kafka.status-changed-topic:vendor-status-changed}")
    private String statusChangedTopic;

    @Bean
    public ProducerFactory<String, Object> vendorProducerFactory() {
        Map<String, Object> configProps = new HashMap<>();
        configProps.put(ProducerConfig.BOOTSTRAP_SERVERS_CONFIG, bootstrapServers);
        configProps.put(ProducerConfig.KEY_SERIALIZER_CLASS_CONFIG, StringSerializer.class);
        configProps.put(ProducerConfig.VALUE_SERIALIZER_CLASS_CONFIG, JsonSerializer.class);
        configProps.put(JsonSerializer.ADD_TYPE_INFO_HEADERS, false);
        return new DefaultKafkaProducerFactory<>(configProps);
    }

    @Bean
    public KafkaTemplate<String, Object> vendorKafkaTemplate(ProducerFactory<String, Object> vendorProducerFactory) {
        return new KafkaTemplate<>(vendorProducerFactory);
    }

    public String getStatusChangedTopic() {
        return statusChangedTopic;
    }
}
