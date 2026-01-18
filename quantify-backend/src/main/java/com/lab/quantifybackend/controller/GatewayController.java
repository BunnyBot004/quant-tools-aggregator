package com.lab.quantifybackend.controller;

import jakarta.servlet.http.HttpServletRequest;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.HttpStatusCodeException;
import org.springframework.web.client.RestTemplate;

import java.util.Enumeration;

/**
 * Gateway Controller for Quantify API Gateway
 * Routes requests to backend services (Quanto, etc.)
 */
@Slf4j
@RestController
@RequestMapping("/api/quanto")
public class GatewayController {

    @Value("${quantify.services.quanto.url}")
    private String quantoBackendUrl;

    private final RestTemplate restTemplate;

    public GatewayController(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    /**
     * Proxy all requests to Quanto backend
     * Supports GET, POST, PUT, DELETE, PATCH methods
     */
    @RequestMapping(value = "/**", method = {
            RequestMethod.GET,
            RequestMethod.POST,
            RequestMethod.PUT,
            RequestMethod.DELETE,
            RequestMethod.PATCH,
            RequestMethod.OPTIONS
    })
    public ResponseEntity<?> proxyQuantoRequest(
            HttpServletRequest request,
            @RequestBody(required = false) String body,
            HttpMethod method
    ) {
        String path = request.getRequestURI().substring("/api/quanto".length());
        String queryString = request.getQueryString();
        String targetUrl = quantoBackendUrl + path;

        if (queryString != null) {
            targetUrl += "?" + queryString;
        }

        log.info("Proxying {} request to: {}", method, targetUrl);

        try {
            // Copy headers from incoming request
            HttpHeaders headers = new HttpHeaders();
            Enumeration<String> headerNames = request.getHeaderNames();
            while (headerNames.hasMoreElements()) {
                String headerName = headerNames.nextElement();
                // Skip host header to avoid conflicts
                if (!"host".equalsIgnoreCase(headerName)) {
                    headers.add(headerName, request.getHeader(headerName));
                }
            }

            // Create request entity
            HttpEntity<String> requestEntity = new HttpEntity<>(body, headers);

            // Forward request to backend
            ResponseEntity<String> response = restTemplate.exchange(
                    targetUrl,
                    method,
                    requestEntity,
                    String.class
            );

            log.info("Response from backend: {} - Status: {}", targetUrl, response.getStatusCode());

            // Return response from backend
            return ResponseEntity
                    .status(response.getStatusCode())
                    .headers(response.getHeaders())
                    .body(response.getBody());

        } catch (HttpStatusCodeException e) {
            log.error("Error from backend: {} - Status: {}", targetUrl, e.getStatusCode(), e);
            return ResponseEntity
                    .status(e.getStatusCode())
                    .body(e.getResponseBodyAsString());
        } catch (Exception e) {
            log.error("Error proxying request to: {}", targetUrl, e);
            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("{\"error\": \"Gateway error: " + e.getMessage() + "\"}");
        }
    }
}
