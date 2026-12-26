import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useTiltCard } from "@/hooks/useTiltCard";

const skillMeta: Record<string, { color: string; abbr: string }> = {
  C: { color: "#2563eb", abbr: "C" },
  "C++": { color: "#00599c", abbr: "C++" },
  Java: { color: "#ed8b00", abbr: "J" },
  "JavaScript (ES6+)": { color: "#f7df1e", abbr: "JS" },
  Python: { color: "#3776ab", abbr: "Py" },
  "React.js": { color: "#61dafb", abbr: "R" },
  "Next.js": { color: "#000000", abbr: "Nxt" },
  "HTML5": { color: "#e34f26", abbr: "HTML" },
  "CSS3": { color: "#1572b6", abbr: "CSS" },
  "Tailwind CSS": { color: "#06b6d4", abbr: "TW" },
  "ShadCN UI": { color: "#000000", abbr: "SH" },
  "Framer Motion": { color: "#0055ff", abbr: "FM" },
  "Axios": { color: "#5a29e4", abbr: "AX" },
  "Vite": { color: "#646cff", abbr: "V" },
  "React Router": { color: "#ca4245", abbr: "RR" },
  "Redux Toolkit": { color: "#764abc", abbr: "Rx" },
  "TypeScript": { color: "#3178c6", abbr: "TS" },
  "Node.js": { color: "#339933", abbr: "N" },
  "Express.js": { color: "#111111", abbr: "Ex" },
  "Flask": { color: "#111111", abbr: "Fl" },
  "FastAPI": { color: "#009688", abbr: "FA" },
  "REST APIs": { color: "#2563eb", abbr: "API" },
  "JWT": { color: "#000000", abbr: "JWT" },
  "Bcrypt": { color: "#64748b", abbr: "BC" },
  "RBAC": { color: "#64748b", abbr: "RB" },
  "Multer": { color: "#64748b", abbr: "Mul" },
  "MongoDB (Mongoose)": { color: "#47a248", abbr: "DB" },
  "MySQL": { color: "#4479a1", abbr: "SQL" },
  "Qdrant": { color: "#dc244c", abbr: "Q" },
  "ChromaDB": { color: "#7c3aed", abbr: "Ch" },
  XGBoost: { color: "#189ab4", abbr: "XG" },
  "Scikit-learn": { color: "#f7931e", abbr: "Sk" },
  TensorFlow: { color: "#ff6f00", abbr: "TF" },
  Keras: { color: "#d00000", abbr: "K" },
  "CNN": { color: "#6366f1", abbr: "CNN" },
  "RNN/LSTM": { color: "#8b5cf6", abbr: "RL" },
  "OpenCV": { color: "#5c3ee8", abbr: "CV" },
  "NLTK": { color: "#059669", abbr: "NL" },
  "Grad-CAM": { color: "#ea580c", abbr: "GC" },
  "LLMs": { color: "#0ea5e9", abbr: "LLM" },
  "RAG": { color: "#dc2626", abbr: "RAG" },
  "Groq": { color: "#f97316", abbr: "GQ" },
  "OpenAI": { color: "#10a37f", abbr: "OA" },
  "Hugging Face": { color: "#ffd21e", abbr: "HF" },
  "MCP": { color: "#64748b", abbr: "MCP" },
  "GitHub Actions": { color: "#2088ff", abbr: "GA" },
  "CI/CD": { color: "#2088ff", abbr: "CI" },
  "Firebase": { color: "#ffca28", abbr: "Fb" },
  "Google OAuth": { color: "#4285f4", abbr: "GO" },
  "Jinja2": { color: "#b91c1c", abbr: "J2" },
  "Data Structures & Algorithms": { color: "#2563eb", abbr: "DS" },
  "OOP": { color: "#7c3aed", abbr: "OO" },
  "DBMS": { color: "#059669", abbr: "DB" },
  "Operating Systems": { color: "#0891b2", abbr: "OS" },
  "Computer Networks": { color: "#dc2626", abbr: "CN" },
  "OpenRouter (LLM)": { color: "#0ea5e9", abbr: "AI" },
  "Gemini API": { color: "#4285f4", abbr: "G" },
  "Firebase Auth": { color: "#ffca28", abbr: "Fb" },
  Razorpay: { color: "#3395ff", abbr: "Rp" },
  Cloudinary: { color: "#3448c5", abbr: "Cl" },
  "LangChain": { color: "#1c3c3c", abbr: "LC" },
  "LangGraph": { color: "#7c3aed", abbr: "LG" },
  "Redis": { color: "#dc382d", abbr: "Rd" },
  "Docker": { color: "#2496ed", abbr: "Dk" },
  "AWS": { color: "#232f3e", abbr: "AWS" },
  "PostgreSQL": { color: "#4169e1", abbr: "Pg" },
  "SQLite": { color: "#003b57", abbr: "Sq" },
  "PyTorch": { color: "#ee4c2c", abbr: "Pt" },
  "NumPy": { color: "#013243", abbr: "Np" },
  "Pandas": { color: "#150458", abbr: "Pd" },
  Git: { color: "#f05032", abbr: "Git" },
  GitHub: { color: "#181717", abbr: "GH" },
  Postman: { color: "#ff6c37", abbr: "P" },
};

const About = () => {
  const { ref: aboutRef, isVisible: aboutVisible } = useScrollAnimation();
  const tilt = useTiltCard();

  const skills = {
    languages: ["C", "C++", "Java", "JavaScript (ES6+)", "TypeScript", "Python"],
    frontend: ["React.js", "Next.js", "Redux Toolkit", "React Router", "HTML5", "CSS3", "Tailwind CSS", "ShadCN UI", "Framer Motion", "Axios", "Vite"],
    backend: ["Node.js", "Express.js", "Flask", "FastAPI", "REST APIs", "JWT", "Bcrypt", "RBAC", "Multer"],
    databases: ["MongoDB (Mongoose)", "MySQL", "PostgreSQL", "SQLite", "Redis", "Qdrant", "ChromaDB"],
    ml: ["XGBoost", "Scikit-learn", "TensorFlow", "Keras", "PyTorch", "Pandas", "NumPy", "Matplotlib", "Seaborn", "CNN", "RNN/LSTM", "OpenCV", "NLTK", "Grad-CAM"],
    genai: ["LLMs", "LangChain", "LangGraph", "RAG", "Groq", "OpenRouter (LLM)", "Gemini API", "OpenAI", "Hugging Face", "MCP", "Web Speech API"],
    integrations: ["Firebase", "Firebase Auth", "Google OAuth", "Google OAuth 2.0", "Razorpay", "Cloudinary", "GitHub Actions"],
    tools: ["Docker", "AWS", "CI/CD", "Git", "GitHub", "VS Code", "Postman", "Render", "Vercel"],
    coreCs: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
  };

  const stats = [
    { value: "1+", label: "Years Experience" },
    { value: "39", label: "GitHub Repos" },
    { value: "24", label: "GitHub Stars" },
    { value: "9.19", label: "CGPA" },
  ];

  const skillGroups = [
    { title: "Languages", items: skills.languages },
    { title: "Frontend & UI", items: skills.frontend },
    { title: "Backend & APIs", items: skills.backend },
    { title: "Databases", items: skills.databases },
    { title: "ML & Deep Learning", items: skills.ml },
    { title: "GenAI & AI Agents", items: skills.genai },
    { title: "Integrations & Deployment", items: [...skills.integrations, ...skills.tools] },
    { title: "Core Computer Science", items: skills.coreCs },
  ];

  return (
    <section id="about" ref={aboutRef} className="py-24 bg-background relative overflow-hidden">
      <div className="aurora-bg" aria-hidden />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Editorial header */}
        <div className={`mb-14 sm:mb-16 ${aboutVisible ? "scroll-animate" : "opacity-0"}`}>
          <span className="eyebrow">About Me</span>
          <div className="flex items-end gap-6 flex-wrap mt-5">
            <h2 className="display-heading text-[2.6rem] sm:text-5xl md:text-7xl font-bold whitespace-nowrap tracking-tight">
              Disha Dewangan
            </h2>
            <div className="pb-2">
              <p className="text-base text-foreground/80 font-medium">Full-Stack Developer · AI/ML Engineer · SRM University AP</p>
              <p className="text-sm text-muted-foreground">Amaravati, Andhra Pradesh, India</p>
            </div>
          </div>
          <div className="section-rule mt-8" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left — Bio */}
          <div className={`space-y-8 ${aboutVisible ? "scroll-animate scroll-animate-delay-1" : "opacity-0"}`}>
            <div className="space-y-6 text-lg text-muted-foreground">
              <p style={{ textAlign: "justify" }}>
                I build full-stack and AI-powered applications that combine strong engineering foundations with
                thoughtful product design. My work spans MERN applications, GenAI platforms, and machine learning
                systems with a focus on real user impact.
              </p>
              <p style={{ textAlign: "justify" }}>
                I am a final-year B.Tech CSE (AI/ML) student at{" "}
                <span className="text-foreground font-semibold">SRM University AP</span> with a CGPA of 9.19/10 and
                prior experience as a Full Stack Web Developer Intern at Unified Mentor Pvt. Ltd.
              </p>
              <p style={{ textAlign: "justify" }}>
                My key projects include MatchHire, a MERN job portal I built as an internship project with
                role-based dashboards and secure authentication; Intervue, a GenAI interview platform;
                AgentHive, a production-ready multi-agent AI platform; and GreenField, an AI-powered
                agricultural decision-support system.
              </p>
              <p style={{ textAlign: "justify" }}>
                I enjoy building end-to-end products, working across frontend, backend, databases, and AI APIs,
                and turning ideas into reliable, deployable solutions.
              </p>
            </div>

            {/* Stat tiles */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-2">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`stat-tile text-center p-4 rounded-2xl ${
                    aboutVisible ? `scroll-animate scroll-animate-delay-${i + 2}` : "opacity-0"
                  }`}
                >
                  <p className="text-3xl font-bold">{s.value}</p>
                  <p className="text-[11px] text-muted-foreground mt-1 uppercase tracking-wider">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Tech Arsenal (3D tilt) */}
          <div
            ref={tilt.cardRef}
            onMouseMove={tilt.onMouseMove}
            onMouseLeave={tilt.onMouseLeave}
            className={`glass-card rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden ${
              aboutVisible ? "scroll-animate scroll-animate-delay-2" : "opacity-0"
            }`}
          >
            <div ref={tilt.spotRef} className="card-spotlight" />

            <h3 className="text-2xl font-bold mb-6">Tech Arsenal</h3>

            <div className="space-y-6">
              {skillGroups.map((group) => (
                <div key={group.title}>
                  <h4 className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-3 font-semibold">
                    {group.title}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="tech-chip inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white dark:bg-white/5 text-black dark:text-white rounded-full text-xs sm:text-sm font-medium border border-border hover:border-black dark:hover:border-white"
                      >
                        <span
                          className="inline-flex h-4 min-w-4 items-center justify-center rounded-sm px-0.5 text-[8px] font-black text-white"
                          style={{ backgroundColor: skillMeta[skill]?.color || "#64748b" }}
                        >
                          {skillMeta[skill]?.abbr || skill.slice(0, 2)}
                        </span>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
