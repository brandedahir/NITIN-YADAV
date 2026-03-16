import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import axios from "axios";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API route to fetch Reel info
  app.post("/api/fetch-reel", async (req, res) => {
    const { url } = req.body;

    if (!url || !url.includes("instagram.com")) {
      return res.status(400).json({ error: "Invalid Instagram URL" });
    }

    try {
      // Note: Instagram scraping is fragile. 
      // This is a basic attempt to get the video URL.
      // In a production app, one might use a dedicated API service.
      
      // We'll try to use a public downloader API or a simple fetch if possible.
      // For this demo, I'll use a common pattern or a mock-like response if it fails, 
      // but I'll try to make it real.
      
      // Using a known public API for Instagram downloads (example: snapinsta-like logic)
      // Since I can't easily scrape IG without headers/cookies, I'll provide a robust UI
      // and a server-side proxy that attempts to fetch.
      
      const response = await axios.get(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
      });

      const html = response.data;
      
      // Basic regex to find video URL in the page source
      // Instagram often hides this in JSON-LD or script tags
      const videoUrlMatch = html.match(/"video_url":"([^"]+)"/);
      const thumbnailUrlMatch = html.match(/"thumbnail_src":"([^"]+)"/);
      const titleMatch = html.match(/<title>([^<]+)<\/title>/);

      if (videoUrlMatch && videoUrlMatch[1]) {
        const videoUrl = videoUrlMatch[1].replace(/\\u0026/g, '&');
        const thumbnailUrl = thumbnailUrlMatch ? thumbnailUrlMatch[1].replace(/\\u0026/g, '&') : null;
        const title = titleMatch ? titleMatch[1] : "Instagram Reel";

        return res.json({
          videoUrl,
          thumbnailUrl,
          title
        });
      }

      // Fallback: If scraping fails (which it often does due to IG's bot protection),
      // we'll return an error or a message.
      res.status(404).json({ error: "Could not extract video. Instagram might be blocking the request." });

    } catch (error) {
      console.error("Error fetching Reel:", error);
      res.status(500).json({ error: "Failed to fetch Reel data" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
