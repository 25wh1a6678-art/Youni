# DOC: Youni — SIH Internal Hackathon Documentation

## Project Overview
**Youni** is an AI-Powered Student Learning, Skill & Campus Intelligence Platform.
Theme: Smart Education

The core loop:
`LEARN → PRACTICE → ASSESS → BUILD SKILLS → IMPROVE → CONNECT → BUILD → GAIN EVIDENCE`

---

## Problem Statement
Students' learning, skill development, project collaboration and campus opportunities are fragmented across different platforms. Important campus knowledge (events, workshops, company visits, recruitment experiences) is scattered among seniors and student communities. There is no unified system connecting academic evidence → skills → improvement → projects → people → campus opportunities.

---

## Proposed Solution
Youni creates an evolving student profile from academic performance, assessments, projects, achievements and interests, then connects that evidence with learning, planning, collaboration and campus opportunities.

---

## Major Modules

| Module | Description |
|--------|-------------|
| A. Academic Intelligence | Syllabus-grounded Q&A, quizzes, assignments, PYQs |
| B. Student Profile & Progress Dashboard | Single view of progress, skills, evidence, goals, gaps |
| C. Skill Intelligence | Evidence-based skill estimation, gap detection, readiness scoring |
| D. Adaptive Study Planning | Auto-rescheduling study plans based on progress |
| E. Campus & Senior Network | Events, company visits, interview experiences, senior connections |
| F. Projects & Collaboration | Project/hackathon matching, complementary team formation |
| G. AI Tool Advisor | Context-aware AI tool recommendations with explainability |

---

## System Architecture

```
STUDENT
  ↓
ACADEMIC SIDE: Syllabus • Materials • Quizzes • Assignments • PYQs
CAMPUS SIDE:   Events • Companies • Seniors • Workshops • Competitions
  ↓
STUDENT PROFILE & PROGRESS
  ↓
SKILLS • GOALS • EVIDENCE
  ↓
SKILL INTELLIGENCE
  ↓
Skill Gaps • Project/Hackathon Readiness • AI Tool Advisor
  ↓
ADAPTIVE PLANNING + AUTOMATIC RESCHEDULING
  ↓
COLLABORATION: Peers • Seniors • Hackathons
  ↓
TEAM SKILL ANALYSIS → COMPLEMENTARY TEAM MATCHING
  ↓
PROJECT / REAL-WORLD BUILD
  ↓
NEW SKILL EVIDENCE → UPDATED STUDENT PROFILE
```

---

## Technology Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js + Tailwind CSS |
| Backend | FastAPI (Python) |
| Database | PostgreSQL + Redis (session caching) |
| AI / ML | Gemini API / OpenAI API + LangChain RAG |
| Document Processing | PyMuPDF / pdfplumber + FAISS vector store |
| Authentication | JWT-based auth (student / senior / admin roles) + bcrypt |
| Deployment | Render/Railway (backend) + Vercel (frontend) + GitHub Actions (CI/CD) |

---

## Team Responsibilities (6 Members)

### Member 1 — Student Profile & Auth (Tanmaya)
**Full ownership:**
- JWT auth system (register, login, token refresh)
- Student onboarding flow
- Profile DB schema: `users`, `goals`, `interests` tables
- Progress dashboard UI (React)
- Profile APIs (FastAPI)
- Evidence aggregation into profile

### Member 2 — Academic Intelligence
**Full ownership:**
- Syllabus PDF upload + pdfplumber extraction
- Subject-grounded Q&A (RAG + LangChain + FAISS)
- Quiz engine (LLM-generated MCQs)
- PYQ storage & retrieval
- Academic module UI

### Member 3 — Skill Intelligence
**Full ownership:**
- Evidence DB schema (assessments, projects)
- Skill gap detection logic (rule-based scoring)
- Project/hackathon readiness scoring
- Skill profile update pipeline
- Skill dashboard UI

### Member 4 — Adaptive Study Planning & Collaboration
**Full ownership:**
- Study plan generation API
- Auto-rescheduling logic
- Complementary team matching (cosine similarity on skill vectors)
- Team gap analysis API
- Planner + team matching UI

### Member 5 — Campus & Senior Network
**Full ownership:**
- Campus events DB
- Company visit records
- Student-reported interview experiences
- Senior profile schema
- Junior→senior matching API
- Moderation flag logic
- Campus layer UI

### Member 6 — AI Tool Advisor & Presentation
**Full ownership:**
- Context-aware AI tool recommendation engine
- Explainability layer (why this tool)
- AI Tool Advisor UI
- Figma wireframes for all modules
- Demo script + presentation deck

---

## Development Roadmap (36-Hour Hackathon)

| Phase | Hours | Work |
|-------|-------|------|
| Phase 1 | 0–6 | Parallel setup — all members scaffold their modules |
| Phase 2 | 6–14 | Core module build — each member builds their full module |
| Phase 3 | 14–20 | Cross-module integration |
| Phase 4 | 20–28 | Full end-to-end flow test + bug fixes |
| Phase 5 | 28–34 | Deploy (Render + Vercel) + rehearse demo |
| Phase 6 | 34–36 | Presentation (M6 slides, M1 live demo) |

---

## MVP Demo Path
1. Login → Upload syllabus → Take quiz → See skill gap → Check readiness → Match teammate → Find senior → Get AI tool suggestion → Evidence updates profile

---

## Member 1 Task Breakdown (Tanmaya)

### Phase 1 (Hours 0–6): Setup
- FastAPI + PostgreSQL scaffold
- JWT auth system
- `users`, `goals`, `interests`, `profile` tables

### Phase 2 (Hours 6–14): Core Build
- Profile dashboard UI (React)
- Profile APIs (FastAPI): GET/PUT profile, goals, interests
- Evidence aggregation endpoint

### Phase 3 (Hours 14–20): Integration
- Connect all modules through student profile
- Evidence from M2/M3 updates profile
- Gaps feed M4/M5

### Phase 5 (Hours 28–34): Deploy
- Deploy backend (Render/Railway) + frontend (Vercel)
- Share live URL with team

### Phase 6 (Hours 34–36): Presentation
- Live demo walkthrough — full end-to-end path (8 min)

---

## Risks & Responsible Design
- Skill estimates are indicators, not certifications — show evidence + confidence
- AI-generated content must stay grounded in uploaded course material
- Avoid collecting unnecessary PII; use appropriate access controls
- Student-reported experiences must be labelled as historical, not official

---

## Future Scope
- Integration with official college academic/event systems
- Verified senior/alumni profiles
- Advanced skill-graph and recommendation models
- Portfolio generation from verified project evidence
- Placement/internship preparation pathways
- Mobile app + multilingual support

---

## References
1. SIH 2024 — https://www.sih.gov.in
2. Bloom's Taxonomy (1956) — evidence-based skill classification
3. Lewis et al. (2020) — RAG for NLP (Meta AI)
4. LangChain Docs — https://docs.langchain.com
5. FAISS — https://faiss.ai
