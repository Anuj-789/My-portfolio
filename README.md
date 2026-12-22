
# Anuj Kumar | Portfolio Website

<p align="center">
  <img src="https://github.com/Anuj-789/My-portfolio/raw/main/public/images/profile/profile.png"
       width="200"
       alt="Anuj Kumar"
  />
</p>

<p align="center">
  <img src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&weight=700&size=26&pause=1000&color=00D9FF&center=true&vCenter=true&width=650&lines=Hi%2C+I'm+Anuj+Kumar+%F0%9F%91%8B;Full+Stack+Developer;React+%7C+Three.js+%7C+Node.js;Building+Immersive+3D+Experiences" alt="Animated Introduction" />
</p>

<p align="center">
  <img src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&weight=700&size=18&pause=1000&color=00D9FF&center=true&vCenter=true&width=750&lines=Creative+Developer+%7C+Full+Stack+Developer+%7C+3D+Web+Enthusiast" alt="Creative Developer | Full Stack Developer | 3D Web Enthusiast" />
</p>

<p align="center">
  Building immersive digital experiences with creativity, modern technologies and interactive 3D designs.
</p>

<p align="center">
  <a href="https://my-portfolio-woad-eta-x5impxnguw.vercel.app/#home">
    <img src="https://img.shields.io/badge/🌐_LIVE_PORTFOLIO-Explore_Now-00D9FF?style=for-the-badge" />
  </a>
  <a href="https://github.com/Anuj-789">
    <img src="https://img.shields.io/badge/GitHub-Follow_Me-181717?style=for-the-badge&logo=github" />
  </a>
  <a href="https://www.linkedin.com/in/anuj-k-549184327ab">
    <img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin" />
  </a>
</p>

---

## 🌐 Live Portfolio

<p align="center">
  <a href="https://my-portfolio-woad-eta-x5impxnguw.vercel.app/#home">
    <img src="https://img.shields.io/badge/VISIT_MY_3D_PORTFOLIO-Click_Here-00D9FF?style=for-the-badge&logo=vercel" />
  </a>
</p>

🔗 https://my-portfolio-woad-eta-x5impxnguw.vercel.app/#home

---

## ✨ About The Project

Welcome to my personal **3D Interactive Developer Portfolio**!

This portfolio is designed to showcase my technical skills, projects, certifications, achievements and development journey through a modern and immersive user experience.

The main goal is to combine creativity, functionality and modern web technologies to create an engaging digital presence.

## 🎯 Key Features

- 🌌 Interactive 3D backgrounds and visual elements.
- 🎨 Modern and immersive user interface.
- 📱 Fully responsive design.
- 🌓 Dark and Light theme support.
- 🚀 Interactive projects showcase.
- 👨‍💻 Technical skills and technology showcase.
- 🏆 Certifications and achievements section.
- 🎓 Education and experience sections.
- 📄 Resume viewing and download.
- 📬 Backend-powered contact form.
- 🛡️ Contact form validation and rate limiting.
- ⚡ Fast performance using Vite.

---

## 🛠️ Tech Stack

### Frontend

<p align="left">
  <img src="https://skillicons.dev/icons?i=react,js,html,css,tailwind,vite" />
</p>

### Backend

<p align="left">
  <img src="https://skillicons.dev/icons?i=nodejs,express" />
</p>

### Tools & Platforms

<p align="left">
  <img src="https://skillicons.dev/icons?i=git,github,vscode,vercel" />
</p>

### Additional Technologies

- Three.js / React Three Fiber
- REST API
- MyMail API
- Responsive Web Design

---

<p align="center">
  <img src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&weight=700&size=24&pause=1000&color=00D9FF&center=true&vCenter=true&width=500&lines=%F0%9F%93%82+Project+Structure" alt="Project Structure" />
</p>

```text
🚀 My-portfolio/
│
├── 📁 backend/
│   ├── 📁 config/
│   │   └── index.js
│   ├── 📁 controllers/
│   │   └── contactController.js
│   ├── 📁 middleware/
│   │   ├── rateLimiter.js
│   │   └── validateContact.js
│   ├── 📁 routes/
│   │   └── contactRoutes.js
│   ├── 📁 services/
│   │   └── mymailService.js
│   ├── .env.example
│   ├── package.json
│   ├── server.js
│   └── vercel.json
│
├── 📁 public/
│   ├── 📁 certificates/
│   ├── 📁 images/
│   │   ├── 📁 profile/
│   │   │   └── profile.png
│   │   └── 📁 projects/
│   └── 📁 resume/
│
├── 📁 src/
│   ├── 📁 components/
│   ├── 📁 data/
│   ├── 📁 hooks/
│   ├── 📁 sections/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── README.md
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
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

**Security:** Never upload your `.env` file or expose secret API keys in frontend code.

### 5. Run the Project

```bash
npm run dev:all
```

Frontend: `http://localhost:5173`

Backend: `http://localhost:5000`

---

## 📧 Contact Form Architecture

The portfolio uses a backend-powered contact form with secure email integration.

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

The MyMail API key stays securely inside backend environment variables.

---

## 📁 Assets & Resources

| Asset | Location |
|---|---|
| Profile Photo | `public/images/profile/profile.png` |
| Project Images | `public/images/projects/` |
| Certificates | `public/certificates/` |
| Resume | `public/resume/` |

Portfolio information can be updated inside `src/data/`.

---

## ☁️ Deployment

### Frontend Deployment

**Platform:** Vercel

Build command:

```bash
npm run build
```

Output directory:

```text
dist
```

Frontend environment variable:

```env
VITE_API_URL=https://your-backend-url
```

### Backend Deployment

**Supported Platforms:** Render / Railway

- Root directory: `backend`
- Start command: `npm start`
- Configure backend environment variables.
- Set `CLIENT_ORIGIN` to your deployed frontend URL.

---

## 👨‍💻 About Me

Hey! I'm **Anuj Kumar**, a passionate developer who loves building modern web applications, interactive interfaces and creative digital experiences.

I enjoy exploring new technologies, developing full-stack applications and transforming ideas into real-world projects.

I believe in continuous learning, creativity and building meaningful digital experiences.

---

## 🤝 Connect With Me

<p align="center">
  <a href="https://github.com/Anuj-789">
    <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" />
  </a>
  <a href="https://www.linkedin.com/in/anuj-k-549184327ab">
    <img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" />
  </a>
  <a href="https://my-portfolio-woad-eta-x5impxnguw.vercel.app/#home">
    <img src="https://img.shields.io/badge/Portfolio-00D9FF?style=for-the-badge&logo=vercel&logoColor=white" />
  </a>
</p>

---

<p align="center">
  ⭐ If you like my work, don't forget to star this repository!
</p>

<p align="center">
  <b>Designed & Developed with ❤️ by Anuj Kumar</b>
</p>

<p align="center">
  🚀 Turning Ideas Into Interactive Digital Experiences.
</p>
