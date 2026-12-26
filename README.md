# TEAM UNSOLVED — Official Website

wяι†ε yσυя ѕ†σяу wι†н υѕ , "†εαм υηѕℓσνε∂ !"

Premium team website with:
- Continuous background video behind ALL pages
- Official emblem + wordmark images
- Registration system with a 2-field Logo Request and 2 WhatsApp contact buttons
- Private admin dashboard (applications, logo uploads, manual profile publishing)
- Team Rules, TikTok Bio copy, INSHOT MOD, watermark placeholder, footer

## Tech stack
- Frontend: React + Vite
- Backend: Supabase (database + auth + file storage + Row Level Security)
- Hosting: Vercel (free, no card required) connected to GitHub

## Local run (optional)
1. `npm install`
2. Copy `.env.example` to `.env` and fill in your Supabase URL + anon key
3. `npm run dev`

See **DEPLOYMENT.md** for the full Android-phone setup and deployment guide.

## Notes
- The background video URL (`https://qu.ax/cO9vq`) must be a DIRECTLY playable video
  file (the server must return it as a video, e.g. an .mp4). If your browser's address
  bar downloads the file instead of playing it, the host is not serving a playable video
  and you need a direct MP4 link — the layout will still show the lavender gradient
  fallback until then.
- The watermark placeholder lives in `src/components/Watermark.jsx` — replace the text
  with your own asset when ready.
