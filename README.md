# Anuj Kumar — 3D Portfolio (React + Tailwind + Express)

React Frontend → Portfolio Backend (`/api/contact`) → MyMail API → your inbox.
The MyMail API key lives only in `backend/.env` (git-ignored). It is never sent to the browser.

## 1. Install
```bash
npm install                 # frontend (root)
npm --prefix backend install  # backend
```

## 2. Configure the backend
`backend/.env` already exists locally. If you re-create it, copy `backend/.env.example`.

| Variable | Meaning |
|---|---|
| `MYMAIL_API_KEY` | Your MyMail key. **Rotate it** (it was pasted in chat) and paste the new one here. |
| `MYMAIL_AUTH_HEADER` / `MYMAIL_AUTH_SCHEME` | **Confirm in your MyMail backend.** Default: header `x-api-key`, no scheme. For Bearer use `Authorization` + `Bearer`. |
| `MYMAIL_TO_NAME_FIELD` | Body field for recipient name (default `toName`). Leave empty to send only `to` + `data`. |

Body sent: `{ "to": "anuj789projects@gmail.com", "data": { "name", "email", "message" } }` (+ recipient name field).

## 3. Add your files (public/)
- Profile photo → `public/images/profile/profile.png`
- Project images → `public/images/projects/{team360,backend-crud,ai-chatbot,mymail}.png`
- Resume → `public/resume/anuj-kumar-resume.pdf`
- Certificates → `public/certificates/{mern-stack,ai-azure,frontend-web-development,ai-ml-isro}.pdf`

Missing files show a graceful fallback. Edit content/URLs in `src/data/*.js`.

## 4. Run
```bash
npm run dev:all   # web on :5173, API on :5000 (Vite proxies /api)
```
Test the form, then confirm the email arrives. Integration is only "done" once a real test email is received.

## 5. Deploy
- **Backend** (Render/Railway/Vercel): root `backend/`, start `npm start`, set all env vars, and `CLIENT_ORIGIN` to your frontend URL.
- **Frontend** (Vercel/Netlify): `npm run build`, output `dist/`. The Vite proxy works only in dev, so set `VITE_API_URL=https://your-backend-url` (no key, just the URL) before building.
