import { profile, nav, projects, skills, links } from './data'
import Moon from './moon'

function Header() {
  return (
    <div className="topbar">
      <header className="wrap top">
        <a className="logo" href="#inicio">{profile.name}</a>
        <nav aria-label="Principal">
          <ul>
            {nav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </div>
  )
}

function Hero() {
  return (
    <main id="inicio" className="hero">
      <div className="status">{profile.status}</div>
      <h1>{profile.heroTitle}</h1>
      <p>{profile.intro}</p>
      <div className="actions">
        <a className="btn primary" href="#projetos">Ver projetos</a>
        <a className="btn" href="#contato">Entrar em contato</a>
        <Moon />
      </div>
    </main>
  )
}

function Section({ id, title, className = '', children }) {
  return (
    <section id={id} className={className}>
      <div className="wrap">
        <h2>{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  )
}

function About() {
  return (
    <Section id="sobre" title="Sobre o tripulante" className="about">
      {profile.about.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </Section>
  )
}

function Projects() {
  return (
    <Section id="projetos" title="Missões concluídas">
      <ul className="projects">
        {projects.map((p) => (
          <li key={p.title}>
            <a href={p.url} target="_blank" rel="noopener noreferrer">
              <h3>{p.title}</h3>
              <span className="tags">{p.tags}</span>
              <p>{p.description}</p>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function Skills() {
  return (
    <Section id="habilidades" title="Equipamento de bordo">
      <div className="skills">
        {skills.map((s) => (
          <div key={s.group}>
            <h3>{s.group}</h3>
            <ul>
              {s.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Contact() {
  return (
    <Section id="contato" title="Abrir transmissão" className="contact">
      <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
      <ul>
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <div className="wrap">
        <Hero />
      </div>
      <About />
      <Projects />
      <Skills />
      <Contact />
      <div className="wrap">
        <footer>© {new Date().getFullYear()} {profile.name}. Todos os direitos reservados.</footer>
      </div>
    </>
  )
}