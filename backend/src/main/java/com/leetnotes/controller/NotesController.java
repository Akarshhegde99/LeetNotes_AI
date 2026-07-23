package com.leetnotes.controller;

import com.leetnotes.model.NotesRequest;
import com.leetnotes.model.NotesResponse;
import com.leetnotes.service.GroqService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class NotesController {

    private final GroqService groqService;

    public NotesController(GroqService groqService) {
        this.groqService = groqService;
    }

    @PostMapping("/generate")
    public ResponseEntity<NotesResponse> generateNotes(@RequestBody NotesRequest request) {
        try {
            String notes = groqService.generateNotes(request);
            return ResponseEntity.ok(new NotesResponse(notes));
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body(new NotesResponse("Error generating notes: " + e.getMessage()));
        }
    }
}