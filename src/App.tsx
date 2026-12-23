import { useState } from 'react'
import photo from './assets/joao-pedro.jpg'
import { CopyButton } from './CopyButton'
import { courses, degrees, jobs, links, projects, sections, skills, socials } from './data'
import { VSRepository } from './VSRepository'

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="top" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="wrap top-row">
        <a className="top-name" href="#inicio">
          João Pedro Azevedo
        </a>
        <button
          type="button"
          className="menu"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Fechar' : 'Menu'}
        </button>
        <nav id="menu" className={open ? 'open' : undefined} aria-label="Seções">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} onClick={() => setOpen(false)}>
              {s.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Socials() {
  return socials.map((s) => (
    <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
      {s.label}
    </a>
  ))
}

export default function App() {
  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <section id="inicio" className="hero wrap">
          <h1 aria-label="João Pedro Azevedo">
            <span aria-hidden="true">João</span>
            <span aria-hidden="true">Pedro</span>
            <span aria-hidden="true">Azevedo</span>
          </h1>
          <img
            src={photo}
            alt="João Pedro de óculos e moletom preto, fazendo um hang loose com a mão"
            width="640"
            height="640"
          />
          <div className="hero-text">
            <p>
              Desenvolvedor fullstack em Aracaju, com foco em back-end e cibersegurança. Crio APIs, automações com IA e
              bibliotecas de código aberto.
            </p>
            <div className="hero-links">
              <a className="button" href={`mailto:${links.email}`}>
                Enviar e-mail
              </a>
              <Socials />
            </div>
          </div>
        </section>

        <VSRepository />

        <section id="projetos" className="wrap block">
          <h2>Projetos</h2>
          <div className="rows">
            {projects.map((p) => (
              <article key={p.name}>
                <h3>{p.name}</h3>
                <div>
                  <p>{p.text}</p>
                  {p.tech && <p className="quiet">Feito com {p.tech}.</p>}
                  {p.links && (
                    <p className="row-links">
                      {p.links.map((l) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                          {l.label}
                        </a>
                      ))}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experiencia" className="wrap block">
          <h2>Experiência</h2>
          <div className="rows">
            {jobs.map((j) => (
              <article key={j.company}>
                <div>
                  <h3>{j.company}</h3>
                  <p>{j.role}</p>
                  <p className="quiet">{j.period}</p>
                </div>
                <ul>
                  {j.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="habilidades" className="wrap block">
          <h2>Habilidades</h2>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.name}>
                <dt>{s.name}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="formacao" className="wrap block">
          <h2>Formação</h2>
          <div className="degrees">
            {degrees.map((d) => (
              <article key={d.name}>
                <h3>{d.name}</h3>
                <p>{d.place}</p>
                <p className="quiet">{d.period}</p>
              </article>
            ))}
            <article>
              <h3>Idiomas</h3>
              <p>Português nativo</p>
              <p>Inglês intermediário (B2), em curso</p>
            </article>
          </div>
          <h3>Cursos</h3>
          <ul className="courses">
            {courses.map((c) => (
              <li key={c.name}>
                <span>{c.name}</span>
                <span className="quiet">
                  {c.place}, {c.when.toLowerCase()}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="contato" className="wrap block contact">
          <h2>Contato</h2>
          <p>Tem uma vaga, um projeto ou uma dúvida sobre o VSRepository? Me envie um e-mail.</p>
          <a className="mail" href={`mailto:${links.email}`}>
            {links.email.split('@')[0]}
            <wbr />@{links.email.split('@')[1]}
          </a>
          <div className="hero-links">
            <CopyButton text={links.email} label="Copiar e-mail" />
            <Socials />
          </div>
        </section>
      </main>
    </>
  )
}
