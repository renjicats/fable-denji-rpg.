FABLE + GEMINI (starter project)

WHAT'S INCLUDED
- public/index.html: your Fable interface updated to call a Gemini-powered backend
- server.js: keeps the Gemini API key on the server and sends character chats to Gemini
- package.json: server dependencies
- .env.example: example environment variable names (do not put a real key in this file if you plan to share the project)

IMPORTANT
The original standalone HTML file cannot safely call Gemini by itself because that would expose your API key to anyone who views the page source. This version needs a server. Do not send your API key in chat, put it in the HTML, or upload it to a public repository.

RUN LOCALLY (requires Node.js 20+)
1. Open this project folder on a computer with Node.js installed.
2. Run: npm install
3. Set GEMINI_API_KEY as a private environment variable in your terminal/hosting dashboard.
   macOS/Linux: export GEMINI_API_KEY="YOUR_KEY"
   Windows PowerShell: $env:GEMINI_API_KEY="YOUR_KEY"
4. Run: npm start
5. Open http://localhost:3000

HOSTING
To put Fable online, deploy this folder to a Node.js host that supports private environment variables. Add GEMINI_API_KEY in the host's Environment Variables/Secrets settings, then deploy. Never commit a real key to GitHub or include it in public files. Free hosting and Gemini API quotas can change; check the provider's current limits before deploying. Do not enable billing if you want to stay on the free tier.

NOTES
- The backend sends up to the latest 20 chat messages to Gemini for context.
- Chat history and created characters remain in the browser tab only in this starter version.
- Gemini free-tier availability, model access, rate limits, and data terms may vary by region and change over time.
