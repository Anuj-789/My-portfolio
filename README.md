
# 🚀 Anuj Kumar | 3D Interactive Developer Portfolio

<p align="center">
  <img src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&weight=600&size=24&pause=1000&color=00D9FF&center=true&vCenter=true&width=650&lines=Hi%2C+I'm+Anuj+Kumar+%F0%9F%91%8B;Full+Stack+Developer;React+%7C+Three.js+%7C+Node.js;Building+Creative+Digital+Experiences" alt="Typing SVG" />
</p>

<p align="center">
  A modern, immersive and interactive 3D portfolio showcasing my skills, projects, achievements and development journey.
</p>

<p align="center">
  <a href="https://my-portfolio-woad-eta-x5impxnguw.vercel.app/#home">
    <img src="https://img.shields.io/badge/LIVE_PORTFOLIO-Visit_Now-00D9FF?style=for-the-badge&logo=vercel&logoColor=white" />
  </a>
  <a href="https://github.com/Anuj-789/My-portfolio">
    <img src="https://img.shields.io/badge/GITHUB-Repository-181717?style=for-the-badge&logo=github" />
  </a>
</p>

---

## 🌐 Live Demo

🔗 **[Explore My Portfolio](https://my-portfolio-woad-eta-x5impxnguw.vercel.app/#home)**

---

## ✨ Features

- 🎨 Modern and immersive 3D-inspired UI.
- 🌌 Interactive 3D backgrounds and visual elements.
- 📱 Fully responsive design.
- 🌓 Dark and Light theme support.
- 👨‍💻 Technical skills and technology showcase.
- 🚀 Projects showcase with images and details.
- 🏆 Achievements and certifications section.
- 🎓 Education and experience sections.
- 📄 Resume viewing and download.
- 📬 Backend-powered contact form.
- 🛡️ Contact form validation and rate limiting.
- ⚡ Fast performance with Vite.

---

## 🛠️ Tech Stack

### Frontend
<p>
  <img src="https://skillicons.dev/icons?i=react,js,html,css,tailwind,vite" />
</p>

### Backend
<p>
  <img src="https://skillicons.dev/icons?i=nodejs,express" />
</p>

### Tools & Platforms
<p>
  <img src="https://skillicons.dev/icons?i=git,github,vscode,vercel" />
</p>

### Additional Technologies
- Three.js / React Three Fiber
- REST API
- MyMail API

---

## 📂 Project Structure

```text
My-portfolio/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   ├── .env.example
│   ├── package.json
│   ├── server.js
│   └── vercel.json
│
├── public/
│   ├── certificates/
│   ├── images/
│   │   ├── profile/
│   │   └── projects/
│   └── resume/
│
├── src/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── sections/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/Anuj-789/My-portfolio.git
cd My-portfolio
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
npm --prefix backend install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `backend` folder.

Use `backend/.env.example` as a reference.

```env
MYMAIL_API_KEY=your_mymail_api_key
MYMAIL_AUTH_HEADER=x-api-key
MYMAIL_AUTH_SCHEME=
MYMAIL_TO_NAME_FIELD=toName
CLIENT_ORIGIN=http://localhost:5173
```

**Security:** Never commit your `.env` file or expose API keys in frontend code.

### 5. Run the Project

```bash
npm run dev:all
```

Frontend: `http://localhost:5173`

Backend: `http://localhost:5000`

---

## 📧 Contact Form Architecture

```text
React Frontend
      |
      v
Express Backend
  /api/contact
      |
      v
   MyMail API
      |
      v
  Email Inbox
```

### Backend Features

- Contact request validation.
- Rate limiting middleware.
- Dedicated contact controller.
- Separate email service.
- Environment-based API credentials.

---

## 📁 Assets

| Asset | Location |
|---|---|
| Profile Photo | `public/images/profile/` |
| Project Images | `public/images/projects/` |
| Certificates | `public/certificates/` |
| Resume | `public/resume/` |

Update portfolio content through the files inside `src/data/`.

---

## ☁️ Deployment

### Frontend

- Platform: Vercel
- Build command: `npm run build`
- Output directory: `dist`

Configure:

```env
VITE_API_URL=https://your-backend-url
```

### Backend

- Platform: Render / Railway
- Root directory: `backend`
- Start command: `npm start`

Configure backend environment variables and set `CLIENT_ORIGIN` to your frontend URL.

---

## 👨‍💻 About Me

Hi, I'm **Anuj Kumar**, a passionate developer interested in creating modern web applications, interactive interfaces and innovative digital experiences.

I enjoy exploring new technologies, solving problems and turning creative ideas into real-world applications.

---

## 🤝 Connect With Me

<p align="center">
  <a href="https://github.com/Anuj-789">
    <img src="https://img.shields.io/badge/GitHub-Anuj--789-181717?style=for-the-badge&logo=github" />
  </a>
  <a href="https://my-portfolio-woad-eta-x5impxnguw.vercel.app/#home">
    <img src="https://img.shields.io/badge/Portfolio-Live_Demo-00D9FF?style=for-the-badge&logo=vercel" />
  </a>
</p>

---

<p align="center">
  ⭐ If you like this project, don't forget to star the repository!
</p>

<p align="center">
  Made with ❤️ by <b>Anuj Kumar</b>
</p>
