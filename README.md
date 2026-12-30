# Kgodiso Johannes Lebese — Portfolio

Live site: https://kgodisoLeonard.github.io/-kgodisolebese-portfolio/

A multi-page portfolio (Home, About, Skills, Portfolio, Experience, Achievements, Education, Contact) built with semantic HTML, CSS and vanilla JavaScript, backed by a concrete Node.js + Express + PostgreSQL REST API running in Docker Compose.

## Highlights

- 8-page static frontend hosted on GitHub Pages
- Animated math background (stars, math glyphs, triangles, Jupiter)
- 3 tailored CVs: Software Developer (DOCX), Frontend (PDF), Backend (PDF)
- All documents downloadable: CV, transcript, matric, WIL certificate, CivicCipher certificate and proposal, Hlokomela AI business plan
- AgriTech Command Center WIL Industry Project featured with live demo, API docs and source
- Backend: Node.js 20, Express, PostgreSQL 16, Docker Compose, SQL schema and seed, 5 passing tests
- REST endpoints: /api/health, /api/profile, /api/skills, /api/projects, /api/experience, /api/certifications, /api/awards, /api/education

## Run the backend locally

    docker compose up --build -d
    docker compose ps
    curl http://localhost:8090/api/health

Expected: {"status":"UP","service":"portfolio-api","database":"connected"}

### API quick reference

| Endpoint | Description |
|---|---|
| GET /api/health | Service + database health |
| GET /api/profile | Name, headline, summary, contact, links |
| GET /api/skills | Skills grouped by category |
| GET /api/projects | Projects with tech stacks and links |
| GET /api/experience | Work-integrated learning, founder, student assistant, education |
| GET /api/certifications | SCSP, Huawei, IBM SkillsBuild, Cisco |
| GET /api/awards | Huawei Developer Competition winner, WISA, ITWeb, CivicCipher 3rd place, Top 100 BRICS |
| GET /api/education | Diploma, matric, WIL certificate |

## Run the frontend locally

    npx http-server . -p 5500 -c-1

Open http://127.0.0.1:5500/index.html

With the backend running, the footer shows API connected (8090).

## Run the backend tests

    cd backend
    npm install
    npm test

Expected: 5 tests pass (health, profile, projects, certifications, education).

## Project structure

    index.html / about.html / skills.html / projects.html
    experience.html / achievements.html / education.html / contact.html
    assets/styles.css
    assets/app.js
    assets/api-bridge.js
    assets/img/profile.jpeg
    assets/img/hackathon-hands.jpeg
    assets/docs/ (CV, 3 tailored CVs, certificates, transcript, matric, WIL, proposal, business plan)
    backend/src/server.js
    backend/src/routes/portfolio.js
    backend/src/db/pool.js
    backend/db/init.sql
    backend/tests/api.test.js
    backend/Dockerfile
    backend/package.json
    backend/.env.example
    docker-compose.yml
    .github/workflows/static.yml
    .github/workflows/backend-ci.yml

## Author

Kgodiso Johannes Lebese
- 079 224 9745
- kgodisolebese@gmail.com
- GitHub: https://github.com/kgodisoLeonard
- LinkedIn: https://linkedin.com/in/kgodisolebese
- Open to relocation (Durban)