package com.leetnotes.model;

public class NotesRequest {

    private String title;
    private String description;
    private String language;
    private String code;

    public NotesRequest() {
    }

    public NotesRequest(String title, String description, String language, String code) {
        this.title = title;
        this.description = description;
        this.language = language;
        this.code = code;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getLanguage() {
        return language;
    }

    public void setLanguage(String language) {
        this.language = language;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }
}