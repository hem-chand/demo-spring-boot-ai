package com.ai.demospringai.model;

public class AiRequest {
    private String message;
    private String dish;
    private String prompt;

    public AiRequest() {}

    public AiRequest(String message) {
        this.message = message;
    }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public String getDish() { return dish; }
    public void setDish(String dish) { this.dish = dish; }

    public String getPrompt() { return prompt; }
    public void setPrompt(String prompt) { this.prompt = prompt; }
}
