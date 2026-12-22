
# 🌌 Anuj Kumar | 3D Interactive Portfolio

<p align="center">
  <img src="https://github.com/Anuj-789/My-portfolio/raw/main/public/images/profile/profile.png" width="190" alt="Anuj Kumar"/>
</p>

<p align="center">
  <img src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&weight=700&size=28&pause=1000&color=4169E1&center=true&vCenter=true&width=700&lines=Hi%2C+I'm+Anuj+Kumar+%F0%9F%91%8B;Full+Stack+Developer;React+%7C+Three.js+%7C+Node.js;Creating+Immersive+3D+Experiences" alt="Introduction"/>
</p>

<p align="center">
  <img src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&weight=600&size=17&pause=1200&color=4169E1&center=true&vCenter=true&width=800&lines=Creative+Developer+%7C+Full+Stack+Developer;3D+Web+Enthusiast+%7C+Problem+Solver;Turning+Ideas+Into+Digital+Experiences" alt="Developer Roles"/>
</p>

<p align="center">
  <b>Building the Future Through Code, Creativity & Interactive Experiences.</b>
</p>

<p align="center">
  <a href="https://my-portfolio-woad-eta-x5impxnguw.vercel.app/#home">
    <img src="https://img.shields.io/badge/🌐_LIVE_PORTFOLIO-EXPLORE-191970?style=for-the-badge&logo=vercel&logoColor=white"/>
  </a>
  <a href="https://github.com/Anuj-789">
    <img src="https://img.shields.io/badge/GITHUB-FOLLOW-000080?style=for-the-badge&logo=github&logoColor=white"/>
  </a>
  <a href="https://www.linkedin.com/in/anuj-k-549184327ab">
    <img src="https://img.shields.io/badge/LINKEDIN-CONNECT-191970?style=for-the-badge&logo=linkedin&logoColor=white"/>
  </a>
</p>

---

## 🌐 Explore My Portfolio

<p align="center">
  <a href="https://my-portfolio-woad-eta-x5impxnguw.vercel.app/#home">
    <img src="https://img.shields.io/badge/ENTER_THE_3D_WORLD-CLICK_HERE-191970?style=for-the-badge&logo=vercel&logoColor=white"/>
  </a>
</p>

<p align="center">
  <i>Experience my projects, skills, achievements and creative development journey.</i>
</p>

---

## ✨ About The Project

Welcome to my **3D Interactive Developer Portfolio**!

This is my personal digital space, designed to showcase my development journey through modern UI, immersive 3D-inspired visuals and interactive web experiences.

The portfolio combines creativity, functionality and modern technologies to deliver an engaging user experience.

### 🎯 Key Features

- 🌌 Interactive 3D backgrounds and visual elements.
- 🎨 Modern and immersive UI design.
- 📱 Fully responsive layout.
- 🌓 Dark and Light theme support.
- 🚀 Interactive project showcase.
- 👨‍💻 Technical skills and technology sections.
- 🏆 Certifications and achievements.
- 🎓 Education and experience sections.
- 📄 Resume viewing and download.
- 📬 Backend-powered contact form.
- 🛡️ Contact validation and rate limiting.
- ⚡ Fast frontend powered by Vite.

---

## 💻 Tech Stack

### 🎨 Frontend Development

<p align="center">
  <img src="https://skillicons.dev/icons?i=react,js,html,css,tailwind,vite&theme=dark" />
</p>

### ⚙️ Backend Development

<p align="center">
  <img src="https://skillicons.dev/icons?i=nodejs,express&theme=dark" />
</p>

### 🧰 Tools & Platforms

<p align="center">
  <img src="https://skillicons.dev/icons?i=git,github,vscode,vercel&theme=dark" />
</p>

### 🚀 Additional Technologies

<p align="center">
  <img src="https://img.shields.io/badge/Three.js-191970?style=for-the-badge&logo=threedotjs&logoColor=white"/>
  <img src="https://img.shields.io/badge/REST_API-000080?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/MyMail_API-191970?style=for-the-badge"/>
</p>

---

## 📂 Project Structure

<p align="center">
  <img src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&weight=700&size=22&pause=1000&color=4169E1&center=true&vCenter=true&width=550&lines=Explore+The+Project+Architecture+%F0%9F%9A%80" alt="Project Architecture"/>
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

Create a `.env` file inside the `backend` directory.

Use `backend/.env.example` as a reference.

```env
MYMAIL_API_KEY=your_mymail_api_key
MYMAIL_AUTH_HEADER=x-api-key
MYMAIL_AUTH_SCHEME=
MYMAIL_TO_NAME_FIELD=toName
CLIENT_ORIGIN=http://localhost:5173
```

🔐 **Security:** Never commit your `.env` file or expose secret API credentials in frontend code.

### 5. Run the Application

```bash
npm run dev:all
```

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-LOCALHOST:5173-191970?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/Backend-LOCALHOST:5000-000080?style=for-the-badge"/>
</p>

---

## 📬 Contact Form Architecture

<p align="center">
  <img src="https://img.shields.io/badge/SECURE_BACKEND_EMAIL_INTEGRATION-191970?style=for-the-badge"/>
</p>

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

### Backend Highlights

- Contact request validation.
- Rate limiting middleware.
- Dedicated contact controller.
- Separate email service.
- Environment-based API credentials.

The MyMail API key is stored securely in backend environment variables and is never exposed to the browser.

---

## 📁 Assets & Resources

| Asset | Location |
|---|---|
| Profile Photo | `public/images/profile/profile.png` |
| Project Images | `public/images/projects/` |
| Certificates | `public/certificates/` |
| Resume | `public/resume/` |

Portfolio content is managed through JavaScript files inside `src/data/`.

---

## ☁️ Deployment

### Frontend — Vercel

Build command:

```bash
npm run build
```

Output directory:

```text
dist
```

Configure frontend environment variable:

```env
VITE_API_URL=https://your-backend-url
```

### Backend — Render / Railway

- Root directory: `backend`
- Start command: `npm start`
- Configure backend environment variables.
- Set `CLIENT_ORIGIN` to the deployed frontend URL.

---

## 📊 GitHub Statistics

<p align="center">
  <img src="https://github-readme-stats.vercel.app/api?username=Anuj-789&show_icons=true&theme=tokyonight&hide_border=true&bg_color=0D1117&title_color=4169E1&icon_color=4169E1&text_color=FFFFFF" height="165" alt="GitHub Stats"/>
  <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=Anuj-789&layout=compact&theme=tokyonight&hide_border=true&bg_color=0D1117&title_color=4169E1&text_color=FFFFFF" height="165" alt="Top Languages"/>
</p>

<p align="center">
  <img src="https://streak-stats.demolab.com?user=Anuj-789&theme=tokyonight&hide_border=true&background=0D1117&ring=4169E1&fire=4169E1&currStreakLabel=4169E1" alt="GitHub Streak"/>
</p>

---

## 🐍 Contribution Activity

<p align="center">
  <img src="https://github-readme-activity-graph.vercel.app/graph?username=Anuj-789&bg_color=0D1117&color=4169E1&line=4169E1&point=FFFFFF&area=true&hide_border=true" alt="Contribution Graph"/>
</p>

---

## 👨‍💻 About Me

Hey! I'm **Anuj Kumar**, a passionate developer who loves creating modern web applications, interactive interfaces and immersive digital experiences.

I enjoy:

- Building creative frontend experiences.
- Developing full-stack applications.
- Exploring 3D web technologies.
- Learning new tools and frameworks.
- Solving real-world development problems.

My goal is to transform ideas into meaningful digital experiences through code and creativity.

---

## 🤝 Let's Connect

<p align="center">
  <a href="https://github.com/Anuj-789">
    <img src="https://img.shields.io/badge/GitHub-000080?style=for-the-badge&logo=github&logoColor=white"/>
  </a>
  <a href="https://www.linkedin.com/in/anuj-k-549184327ab">
    <img src="https://img.shields.io/badge/LinkedIn-191970?style=for-the-badge&logo=linkedin&logoColor=white"/>
  </a>
  <a href="https://my-portfolio-woad-eta-x5impxnguw.vercel.app/#home">
    <img src="https://img.shields.io/badge/Portfolio-4169E1?style=for-the-badge&logo=vercel&logoColor=white"/>
  </a>
</p>

---

<p align="center">
  <img src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&weight=700&size=20&pause=1000&color=4169E1&center=true&vCenter=true&width=600&lines=Thanks+For+Visiting+My+Profile+%F0%9F%92%99;Keep+Building+Keep+Learning+%F0%9F%9A%80;Code.+Create.+Innovate." alt="Thank You"/>
</p>

<p align="center">
  ⭐ If you like my work, consider giving this repository a star!
</p>

<p align="center">
  <b>Designed & Developed with ❤️ by Anuj Kumar</b>
</p>

<p align="center">
  🌌 Turning Ideas Into Interactive Digital Experiences.
</p>
