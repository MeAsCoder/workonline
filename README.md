# WorkOnline landing page (React + Vite)

Shows a short countdown, then redirects visitors to the Google Play listing.

## Run locally
```bash
npm install
npm run dev
```
Open the URL shown in the terminal (usually http://localhost:5173).
Note: the page will redirect to Google Play after the countdown, so click
"Stay here" in the top bar if you want to keep editing/viewing it.

## Change the redirect time or link
Edit the two constants at the top of `src/App.jsx`:
```js
const PLAY_URL = "...";
const REDIRECT_SECONDS = 6;
```

## Deploy to Vercel
1. Create a GitHub repo and push this folder:
   ```bash
   git init
   git add .
   git commit -m "WorkOnline landing page"
   git branch -M main
   git remote add origin https://github.com/YOUR-USER/YOUR-REPO.git
   git push -u origin main
   ```
2. Go to vercel.com > Add New > Project > import the repo.
3. Vercel detects Vite automatically (Build: `npm run build`, Output: `dist`). Click Deploy.
