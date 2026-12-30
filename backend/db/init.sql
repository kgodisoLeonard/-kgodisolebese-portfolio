CREATE TABLE IF NOT EXISTS profile (
  id SERIAL PRIMARY KEY,
  full_name TEXT NOT NULL,
  headline TEXT,
  summary TEXT,
  email TEXT,
  phone TEXT,
  location TEXT,
  github TEXT,
  linkedin TEXT,
  relocation TEXT
);

CREATE TABLE IF NOT EXISTS skills (
  id SERIAL PRIMARY KEY,
  category TEXT NOT NULL,
  name TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  tech TEXT[],
  year TEXT,
  link TEXT,
  accent TEXT
);

CREATE TABLE IF NOT EXISTS experience (
  id SERIAL PRIMARY KEY,
  role TEXT NOT NULL,
  org TEXT,
  period TEXT,
  details TEXT[]
);

CREATE TABLE IF NOT EXISTS certifications (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  issuer TEXT,
  issued_date TEXT,
  code TEXT
);

CREATE TABLE IF NOT EXISTS awards (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  org TEXT,
  date TEXT,
  tag TEXT,
  note TEXT
);

CREATE TABLE IF NOT EXISTS education (
  id SERIAL PRIMARY KEY,
  qualification TEXT NOT NULL,
  institution TEXT,
  period TEXT,
  note TEXT,
  file TEXT
);

-- Seed profile
INSERT INTO profile (full_name, headline, summary, email, phone, location, github, linkedin, relocation)
SELECT
  'Kgodiso Johannes Lebese',
  'Software Developer · Java · Spring Boot · C# · SQL · JavaScript · TypeScript · Python',
  'I design and build software, data and network solutions — from emergency-response apps to award-winning hackathon projects. Computer Science diploma graduate (Tshwane University of Technology), ready to bring energy to your team.',
  'kgodisolebese@gmail.com',
  '079 224 9745',
  'Tembisa, Gauteng',
  'https://github.com/kgodisoLeonard',
  'https://linkedin.com/in/kgodisolebese',
  'Open to relocation (Durban)'
WHERE NOT EXISTS (SELECT 1 FROM profile);

-- Seed skills
INSERT INTO skills (category, name)
SELECT * FROM (VALUES
  ('Languages', 'Python'),
  ('Languages', 'Java'),
  ('Languages', 'JavaScript'),
  ('Languages', 'TypeScript'),
  ('Languages', 'C#'),
  ('Languages', 'SQL'),
  ('Languages', 'HTML5'),
  ('Languages', 'CSS3'),
  ('Databases', 'PostgreSQL'),
  ('Databases', 'SQL Server'),
  ('Databases', 'MySQL'),
  ('DevOps', 'Docker'),
  ('DevOps', 'Git & GitHub'),
  ('Cloud', 'Azure'),
  ('Cloud', 'HCIA-Datacom'),
  ('Frameworks', '.NET'),
  ('Frameworks', 'Bootstrap'),
  ('Tools', 'VS Code')
) AS v(category, name)
WHERE NOT EXISTS (SELECT 1 FROM skills);

-- Seed projects
INSERT INTO projects (title, description, tech, year, link, accent)
SELECT * FROM (VALUES
  ('Emergency Rescue App', 'Real-time alerts, location sharing, and step-by-step guidance for emergencies.', ARRAY['JavaScript','HTML/CSS','Bootstrap'], '2025', 'https://emergency-rescue-web-app.onrender.com', '#b91c1c'),
  ('DevRift — Huawei Developer Competition', 'Huawei Developer Competition-winning project, recognised for technical execution and audience impact. Winner + People''s Choice Award.', ARRAY['Huawei','Competition'], '2026', '', '#1e3a8a'),
  ('Seyabona', 'Third-place project at the ITWeb Security Summit hackathon, focused on practical security solutions.', ARRAY['Security','Hackathon'], '2026', '', '#0e7490'),
  ('CivicCipher — VoteIntegrity SA', 'Web-based e-voting simulation modelling South Africa''s national, provincial and municipal electoral structure. 4,488 wards baseline, role separation, Luhn ID checks, anonymous ballots and aggregate-only results. Team: Matome Tjale and Kgodiso Lebese.', ARRAY['Next.js','TypeScript','PostgreSQL'], '2026', 'assets/docs/CivicCipher_VoteIntegrity_SA_Proposal.pdf', '#92400e'),
  ('KasiBusket', 'Digital trading platform for township spaza shops — inventory, orders, payments and delivery in one app. Top 100 BRICS Entrepreneurs winner and Huawei Code4Mzansi People''s Choice.', ARRAY['React','SQL','JavaScript'], '2025 – 2026', '', '#065f46'),
  ('Hlokomela AI', 'Predictive water-leak monitoring REST API combining simulated IoT sensor data with community reports to prioritise leaks — featured in BYU Management Society Asia Pacific Business Plan Competition 2026 (Team VoltIQ).', ARRAY['Java 17','Spring Boot','JPA','JWT'], '2026', 'assets/docs/Hlokomela_AI_Business_Plan.pptx', '#4c1d95'),
  ('Blackout Brain', 'Prepaid electricity tracker that warns users before credit runs out and suggests appliance-aware savings. 2nd Place at She Builds Tomorrow (WeThinkCode × Cisco).', ARRAY['Java','Javalin','SQLite'], '2026', '', '#b45309'),
  ('Database Design Project', 'Normalised relational database with stored procedures and complex queries.', ARRAY['SQL Server','MySQL'], '2024', '', '#334155'),
  ('Huawei ICT Competition Project', 'Simulated enterprise network solution demonstrating routing, switching, and network security.', ARRAY['Networking','Cloud'], '2026', '', '#1f2937'),
  ('IBM SkillsBuild Team Project', 'Collaborative agile project covering version control, documentation, and professional presentation.', ARRAY['Agile','Cloud basics'], '2026', '', '#1e40af')
) AS v(title, description, tech, year, link, accent)
WHERE NOT EXISTS (SELECT 1 FROM projects);

-- Seed experience
INSERT INTO experience (role, org, period, details)
SELECT * FROM (VALUES
  ('Work-Integrated Learning (WIL) Trainee', 'Data Science Academy — MICT SETA WIL placement · AgriTech Java 21 / Spring Boot backend', 'Completed',
   ARRAY['Designed a multi-tier solution (React front end, REST API, PostgreSQL) with Spring Data JPA, Spring Security + JWT, Flyway migrations and OpenAPI docs.',
         'Containerised with Docker Compose, added automated tests, Actuator health checks and GitHub Actions CI/CD.',
         'Protected access with JWT authentication and role-based access; handled personal data with consent and encrypted document storage.',
         'Built features for non-technical users with clear reports and error handling; documented workflows and met deadlines.']),
  ('Co-founder & Developer', 'KasiBusket — digital trading platform for township spaza shops', '2025 – 2026',
   ARRAY['Co-founded and built a full-stack platform (JavaScript/TypeScript, React, SQL) unifying inventory, orders, payments and delivery.',
         'Recognised as one of 100 winners at the II International Award "Top 100 BRICS Entrepreneurs".',
         'People''s Choice Award at Huawei''s Code4Mzansi competition.']),
  ('Student Assistant (Administrative)', 'Tshwane University of Technology', 'January 2024',
   ARRAY['Provided administrative support to students and staff, managed data with Microsoft Excel to improve workflow efficiency, and built strong communication and problem-solving skills.']),
  ('Diploma in Computer Science (NQF 6)', 'Tshwane University of Technology — Polokwane Campus', '2022 – 2026',
   ARRAY['Completed — Distinctions in Discrete Structures (86%), Computing Fundamentals B (83%) and Information Security (80%).',
         'Coursework in programming, database systems, networking, software development, and systems analysis.'])
) AS v(role, org, period, details)
WHERE NOT EXISTS (SELECT 1 FROM experience);

-- Seed certifications
INSERT INTO certifications (name, issuer, issued_date, code)
SELECT * FROM (VALUES
  ('Subverted Certified Security Practitioner (SCSP) — Associate Level', 'Subverted', '17 November 2026', 'a3c98933-4849-4698-b4a9-4fe9330b15ce'),
  ('Artificial Intelligence Fundamentals', 'Huawei ICT Academy', '10 December 2026', 'ICT20261210002857'),
  ('Network Architecture and Technical Practices', 'Huawei ICT Academy', '10 December 2026', 'ICT000602'),
  ('HCIP-Big Data Developer V2.0 Course', 'Huawei ICT Academy', '10 December 2026', '20261210000001'),
  ('HCIA-Datacom V1.0', 'Huawei', '2026', ''),
  ('Software Development & Cloud Computing', 'IBM SkillsBuild', '2026', ''),
  ('Modern AI, Cybersecurity & IoT', 'Cisco Networking Academy', 'November 2026', '')
) AS v(name, issuer, issued_date, code)
WHERE NOT EXISTS (SELECT 1 FROM certifications);

-- Seed awards
INSERT INTO awards (title, org, date, tag, note)
SELECT * FROM (VALUES
  ('Huawei Developer Competition', 'Huawei', '2026', 'Winner', 'Won first place with DevRift, also awarded the People''s Choice Award.'),
  ('WISA Hackathon', 'WISA', '2026', '3rd Place', 'Placed third, delivering a working solution under competitive time pressure.'),
  ('ITWeb Security Summit Hackathon', 'ITWeb', '2026', '3rd Place', 'Placed third with Seyabona, a security-focused project built and presented to industry judges.'),
  ('E-Voting System Challenge — Fundedzani Edutech', 'Fundedzani Edutech', '17–24 December 2026', '3rd Place (tie)', 'CivicCipher — VoteIntegrity SA. First hackathon (online).'),
  ('She Builds Tomorrow Hackathon', 'WeThinkCode × Cisco', '2026', '2nd Place', 'Blackout Brain — prepaid electricity tracker.'),
  ('Top 100 BRICS Entrepreneurs', 'II International Award', '2025 – 2026', 'Top 100', '100 winners across 10 nominations. KasiBusket — co-founder and developer.'),
  ('Huawei Code4Mzansi', 'Huawei', '2026', 'People''s Choice', 'KasiBusket — digital trading platform for spaza shops.'),
  ('TCS Sustainathon South Africa 2026', 'TCS', '2026', 'Participant', 'Collaborated on sustainability-driven technology solutions with a national cohort of participants.'),
  ('Geekulcha Annual Hackathon', 'Geekulcha', '2026', 'Participant', 'Built and pitched a solution alongside developers from across South Africa.'),
  ('Huawei ICT Competition', 'Huawei', '2026', 'Excellent Student', 'South Africa National Final, Network Track — Certificate of Achievement.')
) AS v(title, org, date, tag, note)
WHERE NOT EXISTS (SELECT 1 FROM awards);

-- Seed education
INSERT INTO education (qualification, institution, period, note, file)
SELECT * FROM (VALUES
  ('Diploma in Computer Science (NQF 6)', 'Tshwane University of Technology — Polokwane Campus', '2022 – 2026 (completed)', 'Distinctions: Discrete Structures 86%, Computing Fundamentals B 83%, Information Security 80%.', 'assets/docs/Academic_Transcript.pdf'),
  ('National Senior Certificate', 'Mahlogedi High School', '2018', 'Sepedi 69% (Level 5), English 49% (Level 3), Mathematics 53% (Level 4), Life Orientation 71% (Level 6), Agricultural Science 49% (Level 3), Life Sciences 58% (Level 4), Physical Sciences 56% (Level 4).', 'assets/docs/Matric_Results.pdf'),
  ('Work-Integrated Learning Certificate', 'Data Science Academy — MICT SETA WIL placement', '2026', 'Certificate confirming completion of Work-Integrated Learning on the AgriTech Java 21 / Spring Boot backend.', 'assets/docs/WIL_Certificate.pdf')
) AS v(qualification, institution, period, note, file)
WHERE NOT EXISTS (SELECT 1 FROM education);

