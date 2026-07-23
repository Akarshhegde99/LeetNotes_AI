# LeetNotes AI

Generate AI revision notes for LeetCode problems with one click. Uses Groq AI via a Spring Boot backend to analyze the problem and user's solution, then automatically pastes the notes into the LeetCode Notes section.

## Run command 
cd backend;
$env:JAVA_HOME="C:\Program Files\Java\jdk-18.0.2";
mvn spring-boot:run

## Architecture

```
┌─────────────────┐     POST /api/generate     ┌──────────────┐     ┌──────────┐
│  Chrome Extension│ ◄──────────────────────► │ Spring Boot  │ ◄──► │  Groq AI │
│  (React + TS)   │     JSON Response         │   Backend    │     │   API    │
└─────────────────┘                           └──────────────┘     └──────────┘
```

## Project Structure

```
leetnotes-ai/
├── backend/                          # Spring Boot backend
│   ├── pom.xml
│   ├── .env                          # <-- Your API key goes here (gitignored)
│   ├── .env.example                  # Template file
│   └── src/main/java/com/leetnotes/
│       ├── LeetNotesApplication.java
│       ├── controller/NotesController.java
│       ├── service/GroqService.java
│       ├── service/PromptService.java
│       ├── model/NotesRequest.java
│       ├── model/NotesResponse.java
│       └── config/CorsConfig.java
│
├── extension/                        # Chrome Extension
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── manifest.json
│   ├── index.html
│   ├── icons/
│   ├── scripts/generate-icons.py
│   └── src/
│       ├── popup/Popup.tsx
│       ├── popup/main.tsx
│       ├── content/content.ts
│       ├── api/api.ts
│       ├── utils/dom.ts
│       ├── types/chrome.d.ts
│       └── styles/popup.css
│
├── .gitignore
└── README.md
```

## Prerequisites

- **Java 17+** (tested with Java 18)
- **Maven 3.8+**
- **Node.js 18+**
- **npm 9+**
- **Chrome Browser** (for extension testing)
- **Groq API Key** ([Get one free](https://console.groq.com))

## Setup & Installation

### 1. Backend Setup

```bash
# Set JAVA_HOME (Windows PowerShell)
$env:JAVA_HOME="C:\Program Files\Java\jdk-18.0.2"

# Navigate to backend
cd backend

# Create .env file from the example and add your Groq API key
copy .env.example .env
# Then edit .env and replace: GROQ_API_KEY=gsk_your_groq_api_key_here

# Build the backend
mvn clean package -DskipTests

# Run the backend (API key auto-loaded from .env file)
mvn spring-boot:run
```

**No need to set `GROQ_API_KEY` in terminal** — it's automatically loaded from the `.env` file in the `backend/` directory. Just edit `backend/.env` and put your real key there.

The backend will start at `http://localhost:8080`.

### 2. Extension Setup

```bash
# Navigate to extension
cd extension

# Install dependencies
npm install

# Generate icon PNGs
python scripts/generate-icons.py

# Build the extension
npm run build
```

### 3. Load Extension in Chrome

1. Open Chrome and go to `chrome://extensions/`
2. Enable **Developer mode** (toggle in top-right)
3. Click **Load unpacked**
4. Select the `extension/dist` folder
5. The LeetNotes AI extension is now installed

## Usage

1. Open any LeetCode problem page (e.g., `https://leetcode.com/problems/two-sum/`)
2. Write your solution in the editor
3. Click the LeetNotes AI extension icon in the toolbar
4. Click **Generate Notes**
5. The extension extracts the problem details and your code, sends them to the backend
6. Groq AI generates concise revision notes
7. Notes are automatically pasted into the LeetCode Notes section
8. Click **Save** in LeetCode to persist your notes

## API

### POST /api/generate

**Request:**
```json
{
  "title": "Two Sum",
  "description": "Given an array of integers nums and an integer target...",
  "language": "Python",
  "code": "class Solution:\n    def twoSum(self, nums, target):..."
}
```

**Response:**
```json
{
  "notes": "1. Problem Statement\n..."
}
```

## Notes Template

The AI generates notes following this structure:
1. **Problem Statement** - Simple explanation (max 2 lines)
2. **Example** - Input/Output with brief explanation
3. **Algorithm** - Approach in simple English (max 5 bullet points)
4. **Section-wise Explanation** - Logical code sections with purpose
5. **Dry Run** - Small trace example
6. **Time Complexity** - One line
7. **Space Complexity** - One line

Total output is under 250 words.

## Deployment

### Backend (Render)

1. Push the backend code to a GitHub repository
2. Go to [Render.com](https://render.com) and create a new **Web Service**
3. Connect your GitHub repository
4. Configure:
   - **Name**: `leetnotes-backend`
   - **Environment**: `Java`
   - **Build Command**: `mvn clean package -DskipTests`
   - **Start Command**: `java -jar target/leetnotes-backend-1.0.0.jar`
5. Add environment variable:
   - `GROQ_API_KEY`: Your Groq API key
6. Deploy

After deployment, update the `API_URL` in `extension/src/api/api.ts` to point to your Render URL.

### Extension (Chrome Web Store)

1. Build the extension: `npm run build`
2. Zip the `extension/dist` folder
3. Upload to Chrome Web Store Developer Dashboard

## Configuration

### Backend Properties (application.properties)

| Property | Description | Default |
|----------|-------------|---------|
| `server.port` | Server port | `8080` |
| `groq.api.key` | Groq API key | `${GROQ_API_KEY}` |
| `groq.api.url` | Groq API base URL | `https://api.groq.com/openai/v1` |
| `groq.model` | AI model | `llama-3.3-70b-versatile` |

## Tech Stack

- **Frontend**: React, TypeScript, Vite
- **Backend**: Java 18, Spring Boot, Spring Web, WebClient
- **AI**: Groq API (Llama 3.3 70B)
- **Extension**: Chrome Manifest V3
- **Deployment**: Render (backend), Chrome Developer Mode (extension)

## License

MIT