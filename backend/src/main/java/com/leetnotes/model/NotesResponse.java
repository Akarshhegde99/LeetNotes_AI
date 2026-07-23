package com.leetnotes.model;

public class NotesResponse {

    private String notes;

    public NotesResponse() {
    }

    public NotesResponse(String notes) {
        this.notes = notes;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }
}