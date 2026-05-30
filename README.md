# AI Voice Assistant using LiveKit

A real-time AI voice assistant built using LiveKit, OpenAI, Node.js, and n8n.
The assistant greets users, collects their name and requirement, and sends the collected information to a webhook for automation and storage.

## Features
- Real-time conversational assistant
- User greeting and onboarding flow
- Collects:
  - User Name
  - User Requirement
- Webhook integration using n8n
- Google Sheets automation support
- Environment variable security
- Modular project structure
- Beginner-friendly backend architecture

## Architecture
```mermaid
graph TD;
    A[User Microphone] --> B(LiveKit Voice Room);
    B --> C(AI Assistant);
    C --> D(Conversation Flow Logic);
    D --> E(Webhook POST Request);
    E --> F(n8n Workflow);
    F --> G(Google Sheets);
```
## Tech Stack
  
| Technology | Purpose |
| --- | --- |
| LiveKit | Real-time voice communication |
| OpenAI API | Conversational AI |
| Node.js | Backend runtime |
| Express.js | API/server utilities |
| n8n | Workflow automation |
| Axios | HTTP requests |
| dotenv | Environment variable management |

## Project Structure
```text
ai-voice-assistant-livekit/
│
├── src/
│ ├── assistant.js
│ ├── webhook.js
│ └── prompts.js
│
├── .env
├── .gitignore
├── package.json
├── README.md
└── index.js
```
## Installation
1. **Clone the repository**
   ```bash
   git clone https://github.com
   ```

2. **Navigate to Project**
   ```bash
   cd ai-voice-assistant-livekit
   ```

3. **Install Dependencies**
   ```bash
   npm install
   ```
## Environment Variables
Create a ```.env``` file in the root directory.
```bash
LIVEKIT_URL=
LIVEKIT_API_KEY=
LIVEKIT_API_SECRET=
OPENAI_API_KEY=
WEBHOOK_URL=
```
## Running the Project
```
node index.js
```
## Example Conversation
```
Assistant:
Hello! Welcome.

Assistant:
May I know your name?

User:
Prasad

Assistant:
Nice to meet you Prasad.
What requirement do you have today?

User:
I want an embedded systems internship.

Assistant:
Thank you. I have recorded your requirement.
```
## Example Webhook Payload
```
{
  "name": "Prasad",
  "requirement": "I want an embedded systems internship"
}
```
## n8n Workflow
The webhook integrates with an n8n workflow for:

- data collection
- automation
- storage
- email notifications

Example Flow:
```mermaid
graph TD;
    A[Voice Assistant] --> B(Webhook);
    B --> C(n8n);
    C --> D(Google Sheets);
```
## Security Notes
- Never upload ```.env``` file to GitHub
- Never expose API keys publicly
- Use environment variables for all secrets

## Future Improvements
- Real microphone integration
- Speech-to-Text support
- Text-to-Speech responses
- LiveKit room-based conversations
- Multi-user sessions
- Database integration
- Sentiment analysis
- Resume/job recommendation support

## Author
| **Prasad Sadanand Mahabare** | GitHub: https://github.com/MahabarePS |
