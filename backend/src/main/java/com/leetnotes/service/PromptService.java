package com.leetnotes.service;

import org.springframework.stereotype.Service;

@Service
public class PromptService {

    private static final String SYSTEM_PROMPT = """
            Generate concise revision notes for the following LeetCode problem.

            Return plain text only. Every detail and algorithm step MUST be formatted strictly using bullet points (`- `).

            Structure strictly as follows:

            Problem Statement:
            - Brief summary of input, output, and goal.

            Key Idea & Approach:
            - Core intuition behind the solution.

            Algorithm Steps:
            - Step 1 description.
            - Step 2 description.
            - Step 3 description.
            (List every step of the algorithm as bullet points `- `)

            Section-wise Explanation:
            - Key code / logic section 1 explanation.
            - Key code / logic section 2 explanation.

            Dry Run:
            - Step 1 trace on sample input.
            - Step 2 trace on sample input.

            Complexity Analysis:
            - Time Complexity: O(...) - brief reason.
            - Space Complexity: O(...) - brief reason.

            Rules:
            - Use bullet points (`- `) for ALL details under every section heading. Do NOT use numbered points.
            - Keep descriptions short, clear, and direct for interview revision.
            - Maximum 300 words.
            - Do not include markdown tables, introductions, or conclusions.
            """;

    public String buildPrompt(String title, String description, String language, String code) {
        StringBuilder prompt = new StringBuilder();
        prompt.append(SYSTEM_PROMPT).append("\n\n");
        prompt.append("Problem Title: ").append(title).append("\n\n");
        prompt.append("Problem Description: ").append(description).append("\n\n");
        prompt.append("Programming Language: ").append(language).append("\n\n");
        prompt.append("User Code:\n").append(code);
        return prompt.toString();
    }
}