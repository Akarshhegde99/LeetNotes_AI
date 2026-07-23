# LeetNotes AI — Complete Project Build ✅

## Project Structure
```
LeetNotes/
├── backend/                          # Spring Boot Backend (Java 18)
│   ├── pom.xml
│   ├── .env.example
│   ├── src/main/java/com/leetnotes/
│   │   ├── LeetNotesApplication.java
│   │   ├── controller/NotesController.java    # POST /api/generate
│   │   ├── service/GroqService.java           # Groq API integration
│   │   ├── service/PromptService.java         # Prompt builder
│   │   ├── model/NotesRequest.java
│   │   ├── model/NotesResponse.java
│   │   └── config/CorsConfig.java
│   └── src/main/resources/
│       └── application.properties
│
├── extension/                        # Chrome Extension (React + Vite + TS)
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── manifest.json                 # Manifest V3
│   ├── index.html
│   ├── icons/                        # Auto-generated PNG icons
│   └── src/
│       ├── popup/Popup.tsx            # Popup UI with Generate Notes button
│       ├── popup/main.tsx
│       ├── content/content.ts         # Injects notes into LeetCode editor
│       ├── api/api.ts                 # Backend API client
│       ├── utils/dom.ts               # DOM extraction utilities
│       ├── types/chrome.d.ts
│       └── styles/popup.css
│
├── .gitignore
└── README.md
```

## Build Verification ✅
- **Backend**: `mvn clean package -DskipTests` → JAR built (26MB)
- **Extension**: `npm run build` → TypeScript compiled + Vite bundle (content.js, popup.js, manifest.json with icons)

## How to Run
1. Set `GROQ_API_KEY` env variable, then `cd backend && mvn spring-boot:run`
2. Load `extension/dist` as unpacked extension in Chrome
3. Open any LeetCode problem, click extension, click "Generate Notes"

## Architecture
- Popup sends message → Content script extracts problem data → HTTP POST to Spring Boot → Groq API generates notes → Content script opens & pastes into LeetCode Notes editor