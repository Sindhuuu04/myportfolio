import { useEffect, useRef, useState } from "react";
import {
  profile,
  experience,
  projects,
  skills,
  education,
  achievements,
  certifications,
  stats,
  orbit,
  roles,
} from "./data.js";
import { Ico, LINK_ICONS, FaEnvelope, FaArrowRight } from "./icons.jsx";

const NAV = [
  "about",
  "experience",
  "projects",
  "skills",
  "education",
  "achievements",
  "contact",
];

function useTyped(words) {
  const [t, setT] = useState("");
  useEffect(() => {
    let w = 0,
      i = 0,
      del = false,
      id;
    const tick = () => {
      const cur = words[w];
      setT(cur.slice(0, i));
      if (!del && i === cur.length) {
        del = true;
        id = setTimeout(tick, 1400);
        return;
      }
      if (del && i === 0) {
        del = false;
        w = (w + 1) % words.length;
      }
      i += del ? -1 : 1;
      id = setTimeout(tick, del ? 35 : 75);
    };
    tick();
    return () => clearTimeout(id);
  }, []);
  return t;
}

function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setOn(true), io.disconnect()),
      { threshold: 0.12 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${on ? "in" : ""} ${className}`}>
      {children}
    </div>
  );
}

function Tilt({ children, className, onClick }) {
  const r = useRef();
  const mv = (e) => {
    const b = r.current.getBoundingClientRect(),
      x = (e.clientX - b.left) / b.width - 0.5,
      y = (e.clientY - b.top) / b.height - 0.5;
    r.current.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-6px)`;
    r.current.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    r.current.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };
  return (
    <article
      ref={r}
      className={className}
      onClick={onClick}
      onMouseMove={mv}
      onMouseLeave={() => (r.current.style.transform = "")}
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick?.()}
    >
      {children}
    </article>
  );
}

function Photo() {
  const [ok, setOk] = useState(true);
  const ini = profile.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
  return ok ? (
    <img src={profile.photo} alt={profile.name} onError={() => setOk(false)} />
  ) : (
    <div className="ini">{ini}</div>
  );
}

function Terminal() {
  const cmds = {
    help: () =>
      "Commands: about, skills, experience, projects, education, contact, clear",
    about: () => profile.about.join("\n\n"),
    skills: () =>
      Object.entries(skills)
        .map(([k, v]) => `${k}: ${v.join(", ")}`)
        .join("\n"),
    experience: () =>
      experience.map((e) => `${e.when}  ${e.role} @ ${e.org}`).join("\n"),
    projects: () => projects.map((p) => `[${p.status}] ${p.title}`).join("\n"),
    education: () => education.join("\n"),
    contact: () =>
      `${profile.email}\n${profile.links.map((l) => l.href).join("\n")}`,
  };
  const [log, setLog] = useState([{ c: "cat about_me.txt", o: cmds.about() }]);
  const [v, setV] = useState("");
  const box = useRef();
  const run = (c) => {
    c = c.trim().toLowerCase();
    if (!c) return;
    if (c === "clear") return setLog([]);
    setLog((l) => [
      ...l,
      { c, o: cmds[c] ? cmds[c]() : `command not found: ${c}. Try "help"` },
    ]);
  };
  useEffect(() => {
    box.current.scrollTop = box.current.scrollHeight;
  }, [log]);
  return (
    <div className="term">
      <div className="term-bar">
        <i />
        <i />
        <i />
        <span>sindhu@portfolio ~</span>
      </div>
      <div className="term-body" ref={box}>
        {log.map((l, i) => (
          <div key={i}>
            <p className="cmd">$ {l.c}</p>
            <p className="out">{l.o}</p>
          </div>
        ))}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            run(v);
            setV("");
          }}
          className="prompt"
        >
          <span>$</span>
          <input
            value={v}
            onChange={(e) => setV(e.target.value)}
            placeholder='type "help"'
            aria-label="Terminal command"
          />
        </form>
      </div>
      <div className="quick">
        {["help", "skills", "projects", "contact"].map((c) => (
          <button key={c} onClick={() => run(c)}>
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}

function Chat() {
  const [msgs, setMsgs] = useState([
    { me: false, t: "👋 Hi! I'm Sindhu. What brings you here today?" },
  ]);
  const [topic, setTopic] = useState("");
  const pick = (t) => {
    setTopic(t);
    setMsgs((m) => [
      ...m,
      { me: true, t },
      {
        me: false,
        t: `Great, I'd love to talk about that. Send me a note and I'll reply soon.`,
      },
    ]);
  };
  return (
    <div className="chat">
      <div className="chat-head">
        <b>SH</b>
        <div>
          <strong>{profile.name}</strong>
          <small>Online · replies within 24 hours</small>
        </div>
      </div>
      <div className="chat-body">
        {msgs.map((m, i) => (
          <p key={i} className={m.me ? "me" : ""}>
            {m.t}
          </p>
        ))}
      </div>
      {topic ? (
        <a
          className="btn main"
          href={`mailto:${profile.email}?subject=${encodeURIComponent(topic)}`}
        >
          Email me about "{topic}"
        </a>
      ) : (
        <div className="quick">
          {[
            "Discuss a project",
            "Job opportunity",
            "Collaboration",
            "Just saying hi!",
          ].map((q) => (
            <button key={q} onClick={() => pick(q)}>
              {q}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "dark",
  );
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(null);
  const [prog, setProg] = useState(0);
  const frame = useRef();
  const role = useTyped(roles);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);
  useEffect(() => {
    const m = (e) => {
      document.documentElement.style.setProperty("--cx", e.clientX + "px");
      document.documentElement.style.setProperty("--cy", e.clientY + "px");
    };
    const s = () =>
      setProg((scrollY / (document.body.scrollHeight - innerHeight)) * 100);
    const k = (e) => e.key === "Escape" && setOpen(null);
    addEventListener("mousemove", m);
    addEventListener("scroll", s);
    addEventListener("keydown", k);
    return () => {
      removeEventListener("mousemove", m);
      removeEventListener("scroll", s);
      removeEventListener("keydown", k);
    };
  }, []);
  const par = (e) => {
    const b = e.currentTarget.getBoundingClientRect();
    frame.current.style.transform = `translate(${(e.clientX - b.left - b.width / 2) / 40}px,${(e.clientY - b.top - b.height / 2) / 40}px)`;
  };
  const shown = projects.filter((p) => filter === "all" || p.status === filter);
  return (
    <>
      <div className="progress" style={{ width: prog + "%" }} />
      <div className="spot" aria-hidden="true" />
      <div className="aurora" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <header className="top">
        <a className="logo" href="#top">
          SH
        </a>
        <nav aria-label="Sections">
          {NAV.map((n) => (
            <a key={n} href={`#${n}`}>
              {n}
            </a>
          ))}
        </nav>
        <button
          className="tbtn"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
      </header>

      <main id="top">
        <section className="hero" onMouseMove={par}>
          <div className="hero-text">
            {profile.available && (
              <p className="avail">
                <span className="dot" />
                {profile.available}
              </p>
            )}
            <h1>
              Hi, I'm <span className="grad">{profile.name}</span>
            </h1>
            <p className="role">
              I'm a <b>{role}</b>
              <span className="caret" />
            </p>
            <p className="tag">{profile.tagline}</p>
            <div className="btns">
              <a className="btn main" href="#projects">
                View projects <FaArrowRight />
              </a>
              <a className="btn" href="#contact">
                <FaEnvelope /> Get in touch
              </a>
            </div>
            <div className="socials">
              {profile.links.map((l) => {
                const I = LINK_ICONS[l.label];
                return (
                  <a
                    key={l.label}
                    className="social"
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    title={l.label}
                  >
                    {I && <I />}
                    <span>{l.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
          <div className="frame" ref={frame}>
            <div className="ring" />
            <div className="pic">
              <Photo />
            </div>
            {orbit.map((o, i) => (
              <span
                key={o}
                className="chip"
                style={{ "--i": i, "--n": orbit.length }}
              >
                {o}
              </span>
            ))}
          </div>
        </section>

        <Reveal className="stats">
          {stats.map((s) => (
            <div key={s.l}>
              <b>{s.n}</b>
              <span>{s.l}</span>
            </div>
          ))}
        </Reveal>

        <section id="about">
          <Reveal>
            <h2>About me</h2>
            <Terminal />
          </Reveal>
        </section>

        <section id="experience">
          <Reveal>
            <h2>Experience</h2>
            <div className="xp">
              {experience.map((job) => (
                <div className="xp-row" key={`${job.role}-${job.when}`}>
                  <div className="logo-badge" aria-hidden="true">
                    <span>
                      {job.org
                        .split(",")[0]
                        .split(" ")
                        .map((word) => word[0])
                        .slice(0, 2)
                        .join("")}
                    </span>
                  </div>
                  <article className="xp-card">
                    <h3>{job.role}</h3>
                    <p className="when">{job.when}</p>
                    <p className="org">{job.org}</p>
                    <ul>
                      {job.points.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  </article>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <div className="filters">
            {["all", "completed", "ongoing"].map((f) => (
              <button
                key={f}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="cards">
            {shown.map((p, i) => (
              <Tilt
                key={p.title}
                className={`card ${p.status}`}
                onClick={() => setOpen(p)}
              >
                <div className="art project-art" style={{ "--h": (i * 57 + 210) % 360 }}>
                  {p.image ? (
                    <img src={p.image} alt={`${p.title} project preview`} />
                  ) : (
                    <span>{p.icon}</span>
                  )}
                  <em className="badge">{p.status}</em>
                </div>
                <div className="body">
                  <h3>{p.title}</h3>
                  <p className="org">{p.sub}</p>
                  <div className="chips">
                    {p.stack.map((s) => (
                      <span key={s}>
                        <Ico name={s} />
                        {s}
                      </span>
                    ))}
                  </div>
                  <p className="more">Click for details →</p>
                </div>
              </Tilt>
            ))}
          </div>
        </section>

        <section id="skills">
          <Reveal>
            <h2>My skill set</h2>
            <div className="skill-grid">
              {Object.entries(skills).map(([category, items]) => (
                <article
                  className={`skill-card${category === "Programming Languages" ? " skill-card-featured" : ""}`}
                  key={category}
                >
                  <h3>{category}</h3>
                  <div className="skillpop">
                    {items.map((item, i) => (
                      <span key={item} style={{ animationDelay: i * 70 + "ms" }}>
                        <Ico name={item} />
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="education">
          <Reveal>
            <h2>Education</h2>
            <div className="education-list">
              {education.map((item) => (
                <article className="education-card" key={item.degree}>
                  <div className="education-mark">🎓</div>
                  <div>
                    <h3>{item.degree}</h3>
                    <p className="org">{item.institution}</p>
                    <p className="when">{item.period} · {item.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="achievements">
          <Reveal>
            <h2>Achievements</h2>
            <div className="achievement-grid">
              {achievements.map((item) => (
                <article className="achievement-card" key={item}>
                  <span aria-hidden="true">🏆</span>
                  <p>{item}</p>
                </article>
              ))}
            </div>
            <h2 className="cert-title">Certifications</h2>
            <div className="certification-list">
              {certifications.map((item) => (
                <div className="certification-card" key={item}>
                  <span aria-hidden="true">✓</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="contact" className="contact">
          <Reveal>
            <h2>
              Let's <span className="grad">chat</span>
            </h2>
            <Chat />
            <p className="org">
              Prefer traditional methods?{" "}
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>
            <p className="org coding-note">
              Some of my best coding sessions happen late at night—with a good
              playlist and lots of ice cream!
            </p>
          </Reveal>
        </section>
      </main>
      <footer>
        © {new Date().getFullYear()} {profile.name}
      </footer>

      {open && (
        <div className="modal" onClick={() => setOpen(null)}>
          <div
            className="sheet"
            role="dialog"
            aria-modal="true"
            aria-label={open.title}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="x"
              onClick={() => setOpen(null)}
              aria-label="Close"
            >
              ✕
            </button>
            {open.image && (
              <img
                className="sheet-preview"
                src={open.image}
                alt={`${open.title} project preview`}
              />
            )}
            <span className={`pill ${open.status}`}>{open.status}</span>
            <h3>
              {open.icon} {open.title}
            </h3>
            <p className="org">{open.sub}</p>
            <p>{open.text}</p>
            <div className="chips">
              {open.stack.map((s) => (
                <span key={s}>
                  <Ico name={s} />
                  {s}
                </span>
              ))}
            </div>
            <p className="plinks">
              {open.links.length ? (
                open.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {l.label} →
                  </a>
                ))
              ) : (
                <span className="org">Repository coming soon</span>
              )}
            </p>
          </div>
        </div>
      )}
    </>
  );
}