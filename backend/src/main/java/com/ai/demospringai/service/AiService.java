package com.ai.demospringai.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriUtils;

import java.nio.charset.StandardCharsets;

@Service
public class AiService {

    private static final Logger log = LoggerFactory.getLogger(AiService.class);

    @Value("${pollinations.text.url}")
    private String pollinationsTextUrl;

    @Value("${pollinations.image.base.url}")
    private String pollinationsImageBaseUrl;

    private final RestTemplate restTemplate;

    public AiService() {
        this.restTemplate = new RestTemplate();
    }

    /**
     * Generates an image URL using Pollinations.ai (free, no API key required).
     * The URL itself serves the image — frontend can use it directly as <img src>.
     */
    public String generateImageUrl(String prompt) {
        String encodedPrompt = UriUtils.encode(prompt, StandardCharsets.UTF_8);
        String imageUrl = pollinationsImageBaseUrl + "/" + encodedPrompt
                + "?width=768&height=768&nologo=true&model=flux&enhance=true";
        log.debug("Generated image URL: {}", imageUrl);
        return imageUrl;
    }

    /**
     * Calls Pollinations.ai text API to answer a user's question.
     */
    public String askAi(String message) {
        try {
            String encodedMessage = UriUtils.encode(message, StandardCharsets.UTF_8);
            String url = pollinationsTextUrl + "/" + encodedMessage + "?model=openai&seed=42";
            log.debug("Calling text API: {}", url);

            HttpHeaders headers = new HttpHeaders();
            headers.set("User-Agent", "DemoSpringAI/1.0");
            HttpEntity<Void> entity = new HttpEntity<>(headers);

            ResponseEntity<String> response = restTemplate.exchange(
                    url, HttpMethod.GET, entity, String.class);

            return response.getBody() != null ? response.getBody() : "No response received from AI.";
        } catch (Exception e) {
            log.error("Error calling text AI API", e);
            return "Sorry, I couldn't connect to the AI service. Please try again.";
        }
    }

    /**
     * Generates a detailed recipe with ingredients and step-by-step instructions.
     */
    public String generateRecipe(String dish) {
        String prompt = "You are a professional chef. Generate a complete, detailed recipe for: " + dish + ". "
                + "Format your response exactly as follows:\n"
                + "DISH NAME: [name]\n"
                + "SERVINGS: [number]\n"
                + "PREP TIME: [time]\n"
                + "COOK TIME: [time]\n\n"
                + "INGREDIENTS:\n"
                + "- [ingredient 1 with quantity]\n"
                + "- [ingredient 2 with quantity]\n"
                + "(list all ingredients)\n\n"
                + "INSTRUCTIONS:\n"
                + "Step 1: [detailed instruction]\n"
                + "Step 2: [detailed instruction]\n"
                + "(list all steps)\n\n"
                + "TIPS: [any helpful tips for best results]\n"
                + "Please provide a real, delicious recipe with exact measurements.";
        return askAi(prompt);
    }
}
