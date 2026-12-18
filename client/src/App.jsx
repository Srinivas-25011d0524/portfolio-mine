import React, { useEffect, useState } from 'react';

const NAV = [
  ['home', 'Home'],
  ['about', 'About'],
  ['education', 'Education'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['certifications', 'Certifications'],
  ['responsibilities', 'Responsibilities'],
  ['achievements', 'Achievements'],
];

function Logo() {
  return (
    <img
      className="logo"
      src="/assets/images.jpg"
      alt="JNTUH Logo"
    />
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#home" className="brand"><Logo /></a>
        <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
        <nav className={open ? 'open' : ''}>
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero({ p }) {
  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <h1>Hi, I'm <span>{p.name}</span></h1>
          <h2>{p.title}</h2>
          <p>{p.tagline}</p>
          <div className="btns">
            <a className="btn primary" href={p.links.resume}>Download Resume</a>
            <a className="btn" href={p.links.lor}>View LoR</a>
            <a className="btn" href={p.links.email}>Email</a>
            <a className="btn" href={p.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn" href="#footer">Contact Me</a>
          </div>
        </div>
        <div className="hero-photo">
          <img src={p.photo} alt={p.name} />
        </div>
      </div>
    </section>
  );
}

function About({ a }) {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="title">About Me</h2>
        <div className="grid2">
          <div className="card">
            <h3>Who I Am</h3>
            {a.who.map((t, i) => <p key={i}>{t}</p>)}
            <div className="badges">
              <span className="badge">{a.degree}</span>
              <span className="badge">{a.rank}</span>
            </div>
          </div>
          <div className="card">
            <h3>What I Build</h3>
            <ul className="plain">
              {a.whatIBuild.map((w) => (
                <li key={w.label}><strong>{w.label}:</strong> {w.text}</li>
              ))}
            </ul>
            <h3>Engineering Philosophy</h3>
            <p>{a.philosophy}</p>
            <div className="chips">
              {a.interests.map((i) => <span className="chip" key={i}>{i}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Timeline({ items, title, id, alt }) {
  return (
    <section id={id} className={`section ${alt ? 'alt' : ''}`}>
      <div className="container">
        <h2 className="title">{title}</h2>
        <div className="timeline">
          {items.map((e, i) => (
            <div className="t-item" key={i}>
              <span className="t-date">{e.period}</span>
              <h3>{e.role}</h3>
              <div className="org"><Logo />{e.org}</div>
              <strong className="unit">{e.unit}</strong>
              {e.tag && <span className="chip">{e.tag}</span>}
              <p>{e.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education({ items }) {
  return (
    <section id="education" className="section alt">
      <div className="container">
        <h2 className="title">Education</h2>
        <div className="grid3">
          {items.map((e, i) => (
            <div className="card" key={i}>
              <h3>{e.degree}</h3>
              <h4>{e.field}</h4>
              <h4>{e.institute}</h4>
              <p className="muted">{e.years}</p>
              <p className="score">{e.score}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects({ items }) {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="title">Projects</h2>
        <div className="grid3">
          {items.map((p, i) => (
            <div className="card project" key={i}>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="chips">{p.tags.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
              <div className="links">
                {p.code && <a href={p.code} target="_blank" rel="noreferrer">Code</a>}
                {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">Demo</a>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills({ items }) {
  return (
    <section id="skills" className="section alt">
      <div className="container">
        <h2 className="title">Technical Skills</h2>
        <div className="grid3">
          {items.map((s) => (
            <div className="card" key={s.category}>
              <h3>{s.category}</h3>
              <div className="chips">{s.items.map((i) => <span className="chip" key={i}>{i}</span>)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Certifications({ items }) {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <h2 className="title">Certifications</h2>
        <div className="grid3">
          {items.map((c) => (
            <div className="card" key={c.title}>
              <h3>{c.title}</h3>
              <p className="muted">{c.issuer}</p>
              <div className="links"><a href={c.link}>View Certificate</a></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Achievements({ items }) {
  return (
    <section id="achievements" className="section alt">
      <div className="container">
        <h2 className="title">Achievements</h2>
        <div className="grid3">
          {items.map((a) => (
            <div className="card" key={a.title}>
              <h3>{a.title}</h3>
              {a.subtitle && <p className="muted">{a.subtitle}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer({ p }) {
  const initials = p.name.split(' ').map((w) => w[0]).join('').slice(0, 2);
  return (
    <footer id="footer">
      <div className="container foot">
        <div className="avatar">{initials}</div>
        <h3>{p.name}</h3>
        <p><a href={`mailto:${p.contact.academicEmail}`}>{p.contact.academicEmail}</a> (Academic)</p>
        <p><a href={`mailto:${p.contact.personalEmail}`}>{p.contact.personalEmail}</a> (Personal)</p>
        <p>{p.contact.address}</p>
        <p className="muted">© {new Date().getFullYear()} {p.name}. All rights reserved.</p>
        <p>
          <a href={p.links.github} target="_blank" rel="noreferrer">GitHub</a> ·{' '}
          <a href={p.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> ·{' '}
          <a href={p.links.email}>Email</a>
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  const [p, setP] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    fetch('/api/profile')
      .then((r) => (r.ok ? r.json() : r.json().then((j) => Promise.reject(new Error(j.message)))))
      .then(setP)
      .catch((e) => setErr(e.message));
  }, []);

  if (err) return <div className="status">Could not load profile: {err}</div>;
  if (!p) return <div className="status">Loading…</div>;

  return (
    <>
      <Navbar />
      <Hero p={p} />
      <About a={p.about} />
      <Education items={p.education} />
      <Timeline id="experience" title="Work Experience" items={p.experience} />
      <Projects items={p.projects} />
      <Skills items={p.skills} />
      <Certifications items={p.certifications} />
      <Timeline id="responsibilities" title="Position of Responsibility" items={p.responsibilities} alt />
      <Achievements items={p.achievements} />
      <Footer p={p} />
    </>
  );
}
