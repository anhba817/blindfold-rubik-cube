<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/5c402520-9720-4f76-99be-fa5f9d2c20d3

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Run with Docker

Build and start the application on port 3101:

```bash
docker compose up --build
```

Then open http://localhost:3101. To enable the Gemini features, set
`GEMINI_API_KEY` in your shell or in a local `.env` file before starting
Compose. Without an API key, the application uses its built-in fallback
responses.
