package com.ai.demospringai.controller;

import com.ai.demospringai.model.AiRequest;
import com.ai.demospringai.service.AiService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/ai")
public class AiController {

    @Autowired
    private AiService aiService;

    /**
     * GET /api/ai/generate-image?prompt=...
     * Returns a Pollinations.ai image URL (free, no API key)
     */
    @GetMapping("/generate-image")
    public ResponseEntity<Map<String, String>> generateImage(@RequestParam String prompt) {
        String imageUrl = aiService.generateImageUrl(prompt);
        Map<String, String> response = new HashMap<>();
        response.put("imageUrl", imageUrl);
        response.put("prompt", prompt);
        return ResponseEntity.ok(response);
    }

    /**
     * POST /api/ai/ask
     * Body: { "message": "What is artificial intelligence?" }
     * Returns AI text response
     */
    @PostMapping("/ask")
    public ResponseEntity<Map<String, String>> askAi(@RequestBody AiRequest request) {
        if (request.getMessage() == null || request.getMessage().isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Message cannot be empty"));
        }
        String aiResponse = aiService.askAi(request.getMessage());
        Map<String, String> response = new HashMap<>();
        response.put("response", aiResponse);
        response.put("question", request.getMessage());
        return ResponseEntity.ok(response);
    }

    /**
     * POST /api/ai/recipe
     * Body: { "dish": "potato fry" }
     * Returns full recipe with ingredients and steps
     */
    @PostMapping("/recipe")
    public ResponseEntity<Map<String, String>> generateRecipe(@RequestBody AiRequest request) {
        if (request.getDish() == null || request.getDish().isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Dish name cannot be empty"));
        }
        String recipe = aiService.generateRecipe(request.getDish());
        Map<String, String> response = new HashMap<>();
        response.put("recipe", recipe);
        response.put("dish", request.getDish());
        return ResponseEntity.ok(response);
    }

    /**
     * GET /api/ai/health
     * Simple health check endpoint
     */
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of("status", "UP", "service", "DemoSpringAI"));
    }
}
