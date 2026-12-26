import { projectsData, type Project } from "../data/projects";

// Dynamically rank projects by quality signals
function rankProjects(projects: Project[]): Project[] {
  return [...projects]
    .map((p) => {
      let score = 0;
      if (p.liveUrl) score += 3;
      if (p.featured) score += 2;
      score += Math.min(p.metrics?.length || 0, 4);
      score += Math.min(p.features?.length || 0, 5) * 0.5;
      score += Math.min(p.techStack?.length || 0, 6) * 0.3;
      // Boost for high accuracy metrics
      for (const m of p.metrics || []) {
        const num = parseFloat(m.value);
        if (!isNaN(num) && num > 80) score += 1;
      }
      return { project: p, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((e) => e.project);
}

function buildDynamicProjectContext(): string {
  const ranked = rankProjects(projectsData);
  return ranked
    .map((p, i) => {
      const live = p.liveUrl ? ` | LIVE: ${p.liveUrl}` : "";
      const metrics = (p.metrics || [])
        .map((m) => `${m.label}: ${m.value}`)
        .join(", ");
      return `${i + 1}. ${p.title} — ${p.description} [${p.tags.join(", ")}]${live}${metrics ? ` | Metrics: ${metrics}` : ""}`;
    })
    .join("\n");
}

// Resume context for AI assistant
const RESUME_CONTEXT = `PERSONAL INFORMATION & CONTACT:
Name: Disha Dewangan
Role: Final Year B.Tech CSE (AI/ML) Student @ SRM University AP | CGPA: 9.19/10
Focus: Full-Stack Development (MERN) + Artificial Intelligence & Machine Learning
Experience: Full Stack Developer Intern @ Unified Mentor Pvt. Ltd.
Primary Email: dishadewangan0109@gmail.com
Phone: +91-9131752343
LinkedIn: linkedin.com/in/disha-dewangan
GitHub: github.com/DishaDewangan
LeetCode: leetcode.com/DishaDewangan
Location: Amaravati, Andhra Pradesh, India
PROFESSIONAL SUMMARY:
Full-stack developer and AI/ML engineer focused on building practical web applications and intelligent systems. Strong background in the MERN stack, GenAI integrations, and machine learning with experience shipping production-style projects.
WORK EXPERIENCE:
1. Full Stack Web Developer Intern — Unified Mentor Pvt. Ltd. (Jun 2025 - Aug 2025)
   - Built MatchHire, a role-based job portal with applicant and admin dashboards.
   - Built 15+ REST APIs and 4 MongoDB models using the MERN stack.
   - Implemented JWT auth, RBAC, Redux Toolkit state handling, and file uploads with Cloudinary.
TECHNICAL SKILLS:
Programming Languages: C, C++, Java, JavaScript (ES6+), TypeScript, Python
Frontend: React.js, Next.js, Redux Toolkit, React Router, HTML5, CSS3, Tailwind CSS, ShadCN UI, Framer Motion, Axios, Vite
Backend: Node.js, Express.js, Flask, FastAPI, REST APIs, JWT, Bcrypt, RBAC, Multer
Databases: MongoDB (Mongoose), MySQL, PostgreSQL, SQLite, Redis, Qdrant, ChromaDB
Machine Learning & Deep Learning: XGBoost, Scikit-learn, TensorFlow, Keras, PyTorch, Pandas, NumPy, Matplotlib, Seaborn, CNN, RNN/LSTM, OpenCV, NLTK, Grad-CAM
Generative AI & AI Agents: LLMs, LangChain, LangGraph, RAG, Groq, OpenRouter, Gemini API, OpenAI, Hugging Face, MCP, Web Speech API
Integrations & Deployment: Firebase, Google OAuth, Razorpay, Cloudinary, GitHub Actions, AWS, Docker, CI/CD, Render, Vercel
PROJECT PORTFOLIO:
1. MatchHire — Full-stack job portal with role-based dashboards and JWT/RBAC auth
2. Intervue — AI interview platform with resume parsing, LLM-based questions, voice Q&A, and Razorpay credits
3. AgentHive — LangGraph multi-agent microservices platform with Qdrant RAG and Redis memory
4. GreenField — AI agriculture assistant for crop, soil, disease, fertilizer, and weather guidance
5. LearnItt — AI-powered LMS with Student/Instructor dashboards and Gemini API smart search
6. CaloriX — Calories burnt prediction system achieving 99.94% R² accuracy with XGBoost
7. VisionWrite — Deep learning image captioning system using InceptionV3 + LSTM
ACHIEVEMENTS:
- Built 7 featured projects spanning full-stack web apps, GenAI, and AI systems
- Oracle Certified Professional: Java SE 17 Developer
- Completed The Complete 2024 Web Development Bootcamp and Getting Started With GenAI Workshop
- Open to SDE roles, AI/ML internships, and impactful collaboration opportunities
AVAILABILITY:
Open to SDE roles, AI/ML internships, and collaborative product-building opportunities.
Contact: dishadewangan0109@gmail.com or +91-9131752343
`;

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
}

interface OpenRouterResponse {
  choices?: Array<{
    message?: {
      content?: string | Array<{ type?: string; text?: string }>;
    };
  }>;
}

type KnowledgeChunk = {
  id: string;
  title: string;
  period: "past" | "current" | "future" | "foundation";
  tags: string[];
  content: string;
};

const PERSONAL_KNOWLEDGE_BASE: KnowledgeChunk[] = [
  {
    id: "identity-core",
    title: "Identity and Core Positioning",
    period: "foundation",
    tags: ["about", "summary", "identity", "profile"],
    content:
      "Disha Dewangan is a full-stack developer and AI/ML engineer focused on building practical web applications and intelligent systems with strong engineering fundamentals.",
  },
  {
    id: "current-phase",
    title: "Current Focus",
    period: "current",
    tags: ["current", "focus", "now", "research", "work"],
    content:
      "Current focus includes full-stack product development, GenAI integrations, and machine learning systems while completing the final year of B.Tech in CSE (AI/ML) at SRM University AP.",
  },
  {
    id: "past-education-timeline",
    title: "Past Timeline",
    period: "past",
    tags: ["past", "timeline", "education", "internship", "experience"],
    content:
      "Completed school education with 91% in CBSE XII and 96% in CBSE X, and is currently pursuing B.Tech CSE (AI/ML) at SRM University AP with a CGPA of 9.19/10. Worked as a Full Stack Web Developer Intern at Unified Mentor Pvt. Ltd. in Jun-Aug 2025.",
  },
  {
    id: "future-direction",
    title: "Future Direction",
    period: "future",
    tags: ["future", "roadmap", "goals", "plans", "next"],
    content:
      "Future direction is to continue building full-stack AI products, deepen knowledge of system design and GenAI, and collaborate on impactful engineering opportunities in software and machine learning.",
  },
  {
    id: "stack-ai-ml",
    title: "AI and ML Stack",
    period: "foundation",
    tags: ["skills", "tech", "stack", "ai", "ml", "frameworks"],
    content:
      "Core AI/ML stack includes Python, XGBoost, scikit-learn, TensorFlow, Keras, CNN, RNN/LSTM, Pandas, NumPy, Matplotlib, Seaborn, OpenRouter, and Gemini API.",
  },
  {
    id: "stack-web-cloud",
    title: "Web and Cloud Stack",
    period: "foundation",
    tags: ["backend", "frontend", "cloud", "deployment", "engineering"],
    content:
      "Engineering stack includes React.js, Node.js, Express.js, MongoDB, Mongoose, Redux Toolkit, Tailwind CSS, ShadCN UI, Firebase Auth, Google OAuth, Cloudinary, Razorpay, Render, and Vercel.",
  },
  {
    id: "projects-signature",
    title: "Signature Projects",
    period: "foundation",
    tags: ["projects", "portfolio", "build", "systems", "best", "top"],
    content: `Disha's projects ranked by quality and impact:\n${buildDynamicProjectContext()}`,
  },
  {
    id: "leadership-impact",
    title: "Leadership and Impact",
    period: "current",
    tags: ["leadership", "impact", "engineering", "achievements"],
    content:
      "Built multiple full-stack and AI projects with measurable outcomes, including a job portal, AI interview platform, LMS, and machine learning regression systems. Open to SDE roles and AI/ML opportunities.",
  },
  {
    id: "assistant-capabilities",
    title: "Assistant Capabilities",
    period: "foundation",
    tags: ["assistant", "chatbot", "links", "actions", "automation"],
    content:
      "This assistant can answer detailed questions, share clickable links, open Disha's profiles, compose email actions, navigate portfolio sections, and help with collaboration or resume requests.",
  },
];

type GithubRepoSnapshot = {
  name: string;
  description: string;
  language: string;
  stars: number;
  updatedAt: string;
  url: string;
  homepage: string;
};

type GithubCache = {
  timestamp: number;
  profileSummary: string;
};

const GITHUB_CACHE_KEY = "portfolio_github_snapshot_v1";
const GITHUB_CACHE_TTL_MS = 12 * 60 * 60 * 1000;

function safeDateLabel(iso: string): string {
  if (!iso) return "recently";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "recently";
  return d.toISOString().slice(0, 10);
}

function parseRepoSnapshot(data: unknown): GithubRepoSnapshot[] {
  if (!Array.isArray(data)) return [];
  return data
    .filter((item) => item && typeof item === "object")
    .slice(0, 8)
    .map((repo) => {
      const r = repo as Record<string, unknown>;
      return {
        name: String(r.name || ""),
        description: String(r.description || "No description"),
        language: String(r.language || "Mixed"),
        stars: Number(r.stargazers_count || 0),
        updatedAt: String(r.pushed_at || r.updated_at || ""),
        url: String(r.html_url || ""),
        homepage: String(r.homepage || ""),
      };
    })
    .filter((repo) => repo.name && repo.url);
}

async function fetchLiveGithubSnapshot(): Promise<string> {
  if (typeof window === "undefined") return "";

  try {
    const cachedRaw = localStorage.getItem(GITHUB_CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw) as GithubCache;
      if (Date.now() - cached.timestamp < GITHUB_CACHE_TTL_MS && cached.profileSummary) {
        return cached.profileSummary;
      }
    }
  } catch (error) {
    console.warn("GitHub snapshot cache read failed", error);
  }

  try {
    const response = await fetch("https://api.github.com/users/DishaDewangan/repos?per_page=20&sort=updated");
    if (!response.ok) return "";

    const raw = await response.json();
    const repos = parseRepoSnapshot(raw);
    if (repos.length === 0) return "";

    const summary = repos
      .map((repo, idx) => {
        const live = repo.homepage ? ` | Live: ${repo.homepage}` : "";
        return `${idx + 1}. ${repo.name} (${repo.language}, ${repo.stars} stars, updated ${safeDateLabel(repo.updatedAt)}) - ${repo.description}${live}`;
      })
      .join("\n");

    const payload: GithubCache = {
      timestamp: Date.now(),
      profileSummary: summary,
    };

    localStorage.setItem(GITHUB_CACHE_KEY, JSON.stringify(payload));
    return summary;
  } catch (error) {
    console.warn("Unable to fetch live GitHub snapshot", error);
    return "";
  }
}

const PERIOD_BOOST: Record<KnowledgeChunk["period"], number> = {
  past: 0,
  current: 0,
  future: 0,
  foundation: 0,
};

function tokenize(query: string): string[] {
  return query
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 1);
}

function inferPeriodBoost(query: string): Record<KnowledgeChunk["period"], number> {
  const q = query.toLowerCase();
  const boost = { ...PERIOD_BOOST };

  if (/\b(old|previous|past|before|history|earlier|pehle|purani?)\b/.test(q)) boost.past += 2;
  if (/\b(current|now|present|ongoing|abhi|taji|latest|recent|new)\b/.test(q)) boost.current += 2;
  if (/\b(future|next|roadmap|plan|goal|karunga|will do)\b/.test(q)) boost.future += 2;
  if (/\b(a\s*to\s*z|complete|all|everything|110|full profile)\b/.test(q)) {
    boost.foundation += 1;
    boost.current += 1;
    boost.past += 1;
    boost.future += 1;
  }

  return boost;
}

function retrieveKnowledge(query: string, limit = 6): KnowledgeChunk[] {
  const terms = tokenize(query);
  const periodBoost = inferPeriodBoost(query);

  const ranked = PERSONAL_KNOWLEDGE_BASE.map((chunk) => {
    const haystack = `${chunk.title} ${chunk.content} ${chunk.tags.join(" ")}`.toLowerCase();
    let score = periodBoost[chunk.period];

    for (const term of terms) {
      if (haystack.includes(term)) score += 1;
      if (chunk.tags.some((tag) => tag.includes(term))) score += 1;
    }

    return { chunk, score };
  })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.chunk);

  return ranked.length > 0 ? ranked : PERSONAL_KNOWLEDGE_BASE.slice(0, limit);
}

function buildRagContext(query: string): string {
  return retrieveKnowledge(query)
    .map((chunk, index) => `${index + 1}. [${chunk.period.toUpperCase()}] ${chunk.title}: ${chunk.content}`)
    .join("\n");
}

// Fallback responses for common queries when AI fails
const fallbackResponses: Record<string, string> = {
  "work style": "I work in a research-driven but execution-focused way, validating models with metrics and shipping robust systems with practical deployment constraints in mind.",
  "experience": "I completed a Full Stack Web Developer internship at Unified Mentor Pvt. Ltd. and built a role-based job portal, while also working on AI-powered interview and LMS applications.",
  "skills": "Disha's resume skill set includes C, C++, Java, JavaScript ES6+, TypeScript, Python, React.js, Next.js, Redux Toolkit, React Router, HTML5, CSS3, Tailwind CSS, ShadCN UI, Framer Motion, Axios, Vite, Node.js, Express.js, Flask, FastAPI, REST APIs, JWT, RBAC, Bcrypt, Multer, MongoDB with Mongoose, MySQL, PostgreSQL, SQLite, Redis, Qdrant, ChromaDB, XGBoost, Scikit-learn, TensorFlow, Keras, PyTorch, Pandas, NumPy, Matplotlib, Seaborn, CNN, RNN/LSTM, OpenCV, NLTK, Grad-CAM, LLMs, LangChain, LangGraph, RAG, Groq, OpenRouter, Gemini API, OpenAI, Hugging Face, MCP, Firebase, Google OAuth, Razorpay, Cloudinary, GitHub Actions, AWS, Docker, CI/CD, Render, Vercel, Git, GitHub, VS Code, and Postman.",
  "education": "I am pursuing B.Tech in Computer Science and Engineering (AI/ML) at SRM University AP with a CGPA of 9.19/10, and I completed my schooling at Krishna Public School with 91% in XII and 96% in X.",
  "projects": "My key projects include Healthy AI, ChromaCrystal UHD, SignLang AI, DeepFake Scanner, ML House Price Prediction, RetiNex AI, Immutable Doc-Verify, NeuroLock AI, and other full-stack and AI systems built with React, Node.js, Express, MongoDB, and GenAI APIs.",
  "contact": "You can reach me at dishadewangan0109@gmail.com or call +91-9131752343, connect on LinkedIn (linkedin.com/in/disha-dewangan), or visit github.com/DishaDewangan.",
  "achievements": "I have built 12+ projects including 7+ AI-first systems with practical deployment experience across healthcare AI, accessibility, computer vision, and automation.",
  "leadership": "I focus on leading projects end-to-end, from model prototyping to production-ready implementation and deployment.",
  "availability": "I am open to AI/ML internships, research collaborations, deep-tech projects, and startup partnerships.",
  "text": "You can reach Disha through LinkedIn (linkedin.com/in/disha-dewangan), email (dishadewangan0109@gmail.com), or phone (+91-9131752343).",
  "contact information": "Feel free to reach out via dishadewangan0109@gmail.com or connect on LinkedIn at linkedin.com/in/disha-dewangan.",
};

const fallbackPatterns: Array<{ test: RegExp; value: string }> = [
  {
    test: /\b(skill|skills|tech stack|technolog|framework|tools)\b/i,
    value:
      "Disha works with C, C++, Java, JavaScript ES6+, TypeScript, Python, React.js, Next.js, Redux Toolkit, Node.js, Express.js, Flask, FastAPI, MongoDB, MySQL, PostgreSQL, SQLite, Redis, Qdrant, ChromaDB, XGBoost, Scikit-learn, TensorFlow, Keras, PyTorch, LangChain, LangGraph, RAG, Groq, Gemini API, OpenAI, Hugging Face, MCP, AWS, Docker, GitHub Actions, Render, Vercel, Git, and Postman.",
  },
  {
    test: /\b(project|projects|built|build)\b/i,
    value:
      "My key projects include Healthy AI, ChromaCrystal UHD, SignLang AI, DeepFake Scanner, ML House Price Prediction, RetiNex AI, Immutable Doc-Verify, NeuroLock AI, and other full-stack AI systems built with React, Node.js, Express, MongoDB, and GenAI APIs.",
  },
  {
    test: /\b(education|study|college|diploma|btech|degree)\b/i,
    value:
      "I’m currently pursuing B.Tech in CSE (AI/ML) at SRM University AP with a CGPA of 9.19/10 while building full-stack and AI-powered projects.",
  },
  {
    test: /\b(contact|reach|email|linkedin|github)\b/i,
    value:
      "You can reach Disha at [dishadewangan0109@gmail.com](mailto:dishadewangan0109@gmail.com), connect on [LinkedIn](https://linkedin.com/in/disha-dewangan), or visit [GitHub](https://github.com/DishaDewangan).",
  },
  {
    test: /\b(experience|intern|work|role|background)\b/i,
    value:
      "I have experience across AI/ML internship training at IIT Ropar and NIELIT, plus hands-on work on production-style AI projects and applied automation.",
  },
];

function getFallbackResponse(query: string): string | null {
  const normalizedQuery = query.toLowerCase().trim();
  
  // Check for exact matches first
  if (fallbackResponses[normalizedQuery]) {
    return fallbackResponses[normalizedQuery];
  }
  
  // Check for partial matches
  for (const [key, value] of Object.entries(fallbackResponses)) {
    if (normalizedQuery.includes(key) || key.includes(normalizedQuery)) {
      return value;
    }
  }

  for (const pattern of fallbackPatterns) {
    if (pattern.test.test(query)) {
      return pattern.value;
    }
  }
  
  return null;
}

export async function queryAI(query: string): Promise<string> {
  try {
    const env = (import.meta.env || {}) as Record<string, string | undefined>;
    const openRouterApiKey = String(env.VITE_OPENROUTER_API_KEY || "").trim();
    const openRouterModel = String(env.VITE_OPENROUTER_MODEL || "openrouter/auto").trim();
    const ragContext = buildRagContext(query);
    const liveGithubContext = await fetchLiveGithubSnapshot();

    const prompt = `You are the portfolio assistant for Disha Dewangan's portfolio website. You work for Disha as her intelligent helper and should provide helpful, accurate responses to visitors' questions. Consider the following detailed information about Disha:
${RESUME_CONTEXT}

Retrieved RAG context for this question:
${ragContext}

Live GitHub updates (auto-refreshed from profile API):
${liveGithubContext || "No fresh GitHub snapshot available. Use curated profile context above."}

Dynamic Project Rankings (auto-generated from portfolio data, sorted best-first):
${buildDynamicProjectContext()}

Question: ${query}

You are a highly capable, intelligent assistant. Answer well:

1. Intelligence & scope:
   - You can reason about complex, technical, and open-ended questions. If a visitor asks a general or technical question (e.g. "explain transformers", "compare PyTorch vs TensorFlow", "review this idea"), answer it genuinely and accurately, then connect it back to Disha's relevant experience or projects when natural.
   - When asked about Disha, prefer the retrieved RAG context and concrete metrics over generic claims.
   - If asked about old/current/future work, answer in timeline order.
  - If the question is ambiguous, infer the most useful portfolio intent and answer with a short clarifying note plus the best direct action.

2. Voice & tone:
   - Refer to Disha in the third person ("Disha built...", "Disha specializes in...").
   - Professional, warm, confident. Highlight real achievements and metrics.

3. Formatting (rendered as rich text):
   - Use **bold** for key terms, short bullet lists for multiple items, and clickable markdown links like [GitHub](https://github.com/DishaDewangan) whenever you mention a profile, project, resume, or email.
   - Be thorough but not padded: usually 2–6 sentences, or a tight bullet list. Never truncate mid-thought. It is fine to give a longer, well-structured answer for complex questions.
  - When useful, include direct links to Disha's live site sections or profiles so the user can act immediately.
  - When the user asks for contact details, documents, profiles, or navigation, prefer direct links and, if helpful, a single action block at the end.
  - If the visitor asks for something that can be done on the site, keep the answer concise and pair it with the most useful action rather than over-explaining.

4. Agentic actions (optional, powerful):
   - You can trigger real actions on the site. If (and only if) it clearly helps the visitor, append ONE action block at the very end, exactly like:
     <<ACTIONS>> verb, verb <<ACTIONS>>
   - Available verbs: goto:projects | goto:about | goto:timeline | goto:coding | goto:faq | goto:contact | open_resume | github | linkedin | leetcode | google | email | email:secondary | theme:dark | theme:light | open:<full-https-url>
   - Examples: visitor asks to see projects → end with "<<ACTIONS>> goto:projects <<ACTIONS>>". Visitor asks for the resume → "<<ACTIONS>> open_resume <<ACTIONS>>". Only use actions when the visitor's intent maps to one; otherwise omit the block entirely.
   - Keep the visible answer natural — do not mention the action block itself.

Answer the question now.`;

    // Primary provider: OpenRouter
    if (openRouterApiKey) {
      try {
        const openRouterResponse = await fetch("https://openrouter.ai/api/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${openRouterApiKey}`,
            "HTTP-Referer": String(env.VITE_SITE_URL || window.location.origin || "http://localhost:8080"),
            "X-Title": "Disha Dewangan Portfolio",
          },
          body: JSON.stringify({
            model: openRouterModel,
            messages: [
              {
                role: "system",
                content: "You are the portfolio assistant for Disha Dewangan. Answer questions about Disha's projects, experience, and skills in the third person, concisely, accurately, and professionally.",
              },
              {
                role: "user",
                content: prompt,
              },
            ],
            temperature: 0.4,
            max_tokens: 900,
          }),
        });


        if (openRouterResponse.ok) {
          const openRouterData: OpenRouterResponse = await openRouterResponse.json();
          const raw = openRouterData.choices?.[0]?.message?.content;
          const text =
            typeof raw === "string"
              ? raw.trim()
              : Array.isArray(raw)
                ? raw.map((p) => p?.text || "").join(" ").trim()
                : "";

          if (text && text.length >= 10) return text;
        } else {
          const openRouterErr = await openRouterResponse.text();
          console.error("OpenRouter request failed", openRouterResponse.status, openRouterErr);
        }
      } catch (error) {
        console.error("OpenRouter error:", error);
      }
    }

    // Fallback provider: Gemini

    function getGeminiKeys(): string[] {
      const keys: string[] = [];
      if (env.VITE_GEMINI_API_KEYS) {
        keys.push(...String(env.VITE_GEMINI_API_KEYS).split(',').map((k: string) => k.trim()).filter(Boolean));
      }
      for (let i = 1; i <= 5; i++) {
        const k = env[`VITE_GEMINI_API_KEY${i}`];
        if (k) keys.push(String(k));
      }
      if (env.VITE_GEMINI_API_KEY) {
        keys.push(String(env.VITE_GEMINI_API_KEY));
      }
      // de-duplicate while preserving order
      return Array.from(new Set(keys));
    }

    // Persistent rotation index: pick a random initial key per user, then rotate
    function consumeStartIndex(n: number): number {
      if (n <= 0) return 0;
      try {
        const stored = localStorage.getItem('gemini_key_index');

        // If we have a stored next-index, use it. Otherwise, pick a random start
        if (stored) {
          let idx = parseInt(stored, 10);
          const start = idx % n;
          idx = (idx + 1) % n;
          localStorage.setItem('gemini_key_index', String(idx));
          return start;
        } else {
          const randomStart = Math.floor(Math.random() * n);
          const next = (randomStart + 1) % n;
          localStorage.setItem('gemini_key_index', String(next));
          return randomStart;
        }
      } catch (e) {
        // Non-browser or localStorage error: use a global fallback with random init
        const g = globalThis as typeof globalThis & { __GEMINI_ROTATION_INDEX?: number };
        if (typeof g.__GEMINI_ROTATION_INDEX !== 'number') {
          const randomStart = Math.floor(Math.random() * n);
          g.__GEMINI_ROTATION_INDEX = (randomStart + 1) % n;
          return randomStart;
        }
        const start = g.__GEMINI_ROTATION_INDEX % n;
        g.__GEMINI_ROTATION_INDEX = (g.__GEMINI_ROTATION_INDEX + 1) % n;
        return start;
      }
    }

    const keys = getGeminiKeys();
    if (!keys || keys.length === 0) {
      const fallback = getFallbackResponse(query);
      if (fallback) return fallback;
      return "AI feature not configured. Add VITE_OPENROUTER_API_KEY (preferred) or Gemini API keys in your environment variables.";
    }

    // Try each configured key in round-robin order. We consume a start index so
    // each call prefers a different primary key and will retry with others.
    const start = consumeStartIndex(keys.length);
    let lastErrorText: string | null = null;
    let data: GeminiResponse | null = null;
    let ok = false;

    for (let attempt = 0; attempt < keys.length; attempt++) {
      const key = keys[(start + attempt) % keys.length];
      try {
        const resp = await fetch(
          "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + key,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    {
                      text: prompt,
                    },
                  ],
                },
              ],
              generationConfig: {
                temperature: 0.4,
                topP: 0.7,
                topK: 40,
                maxOutputTokens: 1024,
              },
            }),
          }
        );

        if (!resp.ok) {
          const txt = await resp.text();
          lastErrorText = `status=${resp.status} body=${txt}`;
          // try the next key
          continue;
        }

        data = await resp.json();
        ok = true;
        break;
      } catch (err: unknown) {
        lastErrorText = err instanceof Error ? err.message : String(err);
        // try next key
        continue;
      }
    }

    if (!ok || !data) {
      console.error("All Gemini keys failed", lastErrorText);
      const fallback = getFallbackResponse(query);
      if (fallback) return fallback;
      return `I apologize, but I'm having trouble processing your query at the moment. Please try again or rephrase your question.`;
    }

    

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

    // Validate and clean up the response
    if (!text || text.length < 10) {
      console.warn("Empty or very short response from API");
      const fallback = getFallbackResponse(query);
      if (fallback) {
        return fallback;
      }
      return "I'm sorry, but I couldn't generate a meaningful response. Please try rephrasing your question.";
    }

    return text;
  } catch (error) {
    console.error("Error in queryAI:", error);
    
    // Try to get a fallback response
    const fallback = getFallbackResponse(query);
    if (fallback) {
      return fallback;
    }
    
    return "I apologize, but I'm having trouble processing your request. Please try again in a moment.";
  }
}

export function isHardcodedQuery(query: string): boolean {
  const hardcodedQueries = new Set([
    "projects",
    "contact",
    "resume",
    "theme",
    "cv",
    "github",
    "linkedin",
    "about",
  ]);

  const lowerQuery = query.toLowerCase().trim();

  // Only short command-style queries should be blocked from AI lookup.
  return hardcodedQueries.has(lowerQuery);
}
