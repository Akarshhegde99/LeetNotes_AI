package com.leetnotes.service;

import com.leetnotes.model.NotesRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.List;
import java.util.Map;

@Service
public class GroqService {

    private final WebClient webClient;
    private final PromptService promptService;
    private final String apiKey;
    private final String apiUrl;
    private final String model;

    public GroqService(PromptService promptService,
                       @Value("${groq.api.key}") String apiKey,
                       @Value("${groq.api.url:https://api.groq.com/openai/v1}") String apiUrl,
                       @Value("${groq.model:llama-3.3-70b-versatile}") String model) {
        this.promptService = promptService;
        this.apiKey = apiKey;
        this.apiUrl = apiUrl;
        this.model = model;
        this.webClient = WebClient.builder().build();
    }

    public String generateNotes(NotesRequest request) {
        String prompt = promptService.buildPrompt(
                request.getTitle(),
                request.getDescription(),
                request.getLanguage(),
                request.getCode()
        );

        Map<String, Object> requestBody = Map.of(
                "model", model,
                "messages", List.of(
                        Map.of("role", "user", "content", prompt)
                ),
                "temperature", 0.3,
                "max_tokens", 500
        );

        Map response = webClient.post()
                .uri(apiUrl + "/chat/completions")
                .header("Authorization", "Bearer " + apiKey)
                .header("Content-Type", "application/json")
                .bodyValue(requestBody)
                .retrieve()
                .bodyToMono(Map.class)
                .block();

        if (response != null && response.containsKey("choices")) {
            List<Map<String, Object>> choices = (List<Map<String, Object>>) response.get("choices");
            if (!choices.isEmpty()) {
                Map<String, Object> message = (Map<String, Object>) choices.get(0).get("message");
                return (String) message.get("content");
            }
        }

        throw new RuntimeException("Failed to generate notes from Groq API");
    }
}