package com.lab.quantifybackend.health;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.actuate.health.Health;
import org.springframework.boot.actuate.health.HealthIndicator;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

/**
 * Custom Health Indicator for Quanto Backend Service
 * Checks if the Quanto backend is reachable and healthy
 */
@Slf4j
@Component
public class QuantoHealthIndicator implements HealthIndicator {

    @Value("${quantify.services.quanto.url}")
    private String quantoBackendUrl;

    private final RestTemplate restTemplate;

    public QuantoHealthIndicator(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    @Override
    public Health health() {
        try {
            // Try to reach the Quanto backend health endpoint
            String healthUrl = quantoBackendUrl + "/health";

            log.debug("Checking Quanto backend health at: {}", healthUrl);

            String response = restTemplate.getForObject(healthUrl, String.class);

            return Health.up()
                    .withDetail("service", "Quanto Backend")
                    .withDetail("url", quantoBackendUrl)
                    .withDetail("status", "reachable")
                    .build();

        } catch (Exception e) {
            log.warn("Quanto backend health check failed: {}", e.getMessage());

            return Health.down()
                    .withDetail("service", "Quanto Backend")
                    .withDetail("url", quantoBackendUrl)
                    .withDetail("status", "unreachable")
                    .withDetail("error", e.getMessage())
                    .build();
        }
    }
}
