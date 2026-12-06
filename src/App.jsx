import PropTypes from "prop-types";
import Measure from "./components/Measure";
import Medal from "./components/Medal";
import Tally from "./components/Tally";
import {
  profile,
  measures,
  master,
  highlights,
  projects,
  otherWork,
  record,
  medals,
  experience,
  education,
  skills,
} from "./data";

const nav = [
  { href: "#work", label: "Work" },
  { href: "#record", label: "Kaggle record" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
  { href: profile.cv, label: "CV" },
];

const kaggle = profile.links.find((l) => l.label === "Kaggle");

const linkShape = PropTypes.shape({ label: PropTypes.string.isRequired, href: PropTypes.string.isRequired });

const External = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);
External.propTypes = { href: PropTypes.string.isRequired, children: PropTypes.node.isRequired };

const tallyText = (c) => `${c.gold} gold, ${c.silver} silver, ${c.bronze} bronze`;

// How to read every chart on the page. Shown once, above the first charts. The gray "stopped" bars in
// the ARC entry are explained by their own label.
const Legend = () => (
  <p className="legend">
    <span className="legend-item">
      <span className="key key-base" aria-hidden="true" />
      Baseline or public score
    </span>
    <span className="legend-item">
      <span className="key key-result" aria-hidden="true" />
      My result or held-out private score
    </span>
    <span className="legend-item">
      <span className="key key-fail" aria-hidden="true" />
      Collapsed on held-out data
    </span>
    <span className="legend-item">Bars start at zero. Each chart has its own scale.</span>
  </p>
);

const Header = () => (
  <header className="top wrap">
    <nav aria-label="Sections">
      <ul>
        {nav.map((item) => (
          <li key={item.label}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
    <p className="top-updated">Updated {profile.updated}</p>
  </header>
);

const Hero = () => (
  <section className="hero wrap" id="top" aria-labelledby="hero-name">
    <div className="id">
      <div className="id-text">
        <h1 id="hero-name">{profile.name}</h1>
        <p className="role">{profile.role}</p>
        <p className="avail">
          {profile.availability} {profile.location}
        </p>
      </div>
      <div className="id-actions">
        <div className="buttons">
          <a className="button button-solid" href={profile.cv} target="_blank" rel="noopener noreferrer">
            Download CV (PDF)
          </a>
          <a className="button" href={`mailto:${profile.email}`}>
            Email me
          </a>
        </div>
        <ul className="profile-links" aria-label="Profiles">
          {profile.links.map((l) => (
            <li key={l.label}>
              <External href={l.href}>{l.label}</External>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <div className="proofs" style={{ "--n": highlights.length }}>
      <p className="proof proof-master">
        <Medal kind="master" />
        <span>
          <a className="proof-link" href={master.href}>
            {master.title}
          </a>{" "}
          <span className="proof-what">{master.text}</span>
        </span>
      </p>
      {highlights.map((h) => (
        <div className="proof" key={h.id}>
          <p className="proof-head">
            <Medal kind={h.medal} />
            <a className="proof-link" href={`#${h.id}`}>
              {h.result}
            </a>
          </p>
          <p className="proof-what">{h.what}</p>
        </div>
      ))}
      <Legend />
      {highlights.map((h) => (
        <div className="evidence" key={h.id}>
          <p className="ev-head">{h.short}</p>
          {h.measures.map((k) => (
            <Measure key={k} m={measures[k]} />
          ))}
          <p className="ev-more">
            <a href={`#${h.id}`}>{h.more}</a> in the {h.short} entry
          </p>
        </div>
      ))}
    </div>
  </section>
);

const Project = ({ p }) => (
  <article
    className={p.measures.length === 1 ? "entry entry-single" : "entry"}
    id={p.id}
    aria-labelledby={`${p.id}-title`}
  >
    <header className="entry-head">
      <h3 id={`${p.id}-title`}>{p.title}</h3>
      <p className="entry-result">
        {p.medal && <Medal kind={p.medal} />}
        <span>{p.result}</span>
      </p>
      <p className="entry-meta">{p.meta}</p>
      <ul className="entry-links">
        {p.links.map((l) => (
          <li key={l.href}>
            <External href={l.href}>{l.label}</External>
          </li>
        ))}
      </ul>
    </header>
    <div className="entry-figures">
      {p.measures.map((k) => (
        <Measure key={k} m={measures[k]} />
      ))}
    </div>
    <div className="entry-text">
      {p.body.map((para, i) => (
        <p key={i}>{para}</p>
      ))}
      {p.quote && (
        <blockquote className="entry-quote">
          <p>“{p.quote.text}”</p>
          <footer>{p.quote.cite}</footer>
        </blockquote>
      )}
    </div>
    <dl className="setup">
      {p.setup.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  </article>
);
Project.propTypes = {
  p: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    medal: PropTypes.oneOf(["gold", "silver", "bronze"]),
    result: PropTypes.string.isRequired,
    meta: PropTypes.string.isRequired,
    body: PropTypes.arrayOf(PropTypes.string).isRequired,
    quote: PropTypes.shape({ text: PropTypes.string.isRequired, cite: PropTypes.string.isRequired }),
    measures: PropTypes.arrayOf(PropTypes.oneOf(Object.keys(measures))).isRequired,
    setup: PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.string)).isRequired,
    links: PropTypes.arrayOf(linkShape).isRequired,
  }).isRequired,
};

const Work = () => (
  <section className="section wrap" id="work" aria-labelledby="work-title">
    <h2 id="work-title">Selected work</h2>
    {projects.map((p) => (
      <Project key={p.id} p={p} />
    ))}
    <h3 className="subhead" id="other-title">
      Other work
    </h3>
    <ul className="other" aria-labelledby="other-title">
      {otherWork.map((o) => (
        <li key={o.title}>
          <p className="other-title">
            {o.title}
            {o.year && <span className="other-year">, {o.year}</span>}
          </p>
          <p className="other-text">{o.text}</p>
          <ul className="inline-links">
            {o.links.map((l) => (
              <li key={l.href}>
                <External href={l.href}>{l.label}</External>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  </section>
);

const Record = () => (
  <section className="section wrap" id="record" aria-labelledby="record-title">
    <h2 id="record-title">Kaggle record</h2>
    <ul className="record">
      {record.map((r) => (
        <li key={r.title}>
          <p className="record-title">{r.title}</p>
          <p className="record-text">{r.text}</p>
          {r.tally && (
            <p className="record-tally">
              <Tally counts={r.tally} />
              <span>
                {r.tallyLabel}: {tallyText(r.tally)}
              </span>
            </p>
          )}
        </li>
      ))}
    </ul>
    <div className="table-scroll">
      <table className="medals">
        <caption>Competition medals</caption>
        <thead>
          <tr>
            <th scope="col">Medal</th>
            <th scope="col">Competition</th>
            <th scope="col">Place</th>
            <th scope="col">Team</th>
          </tr>
        </thead>
        <tbody>
          {medals.map((m) => (
            <tr key={m.competition}>
              <td>
                <span className="medal-cell">
                  <Medal kind={m.medal} />
                  {m.medal[0].toUpperCase() + m.medal.slice(1)}
                </span>
              </td>
              <th scope="row">{m.competition}</th>
              <td className="num">{m.place}</td>
              <td>{m.team}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <p className="note">
      <External href={kaggle.href}>All my competitions on Kaggle</External>
    </p>
  </section>
);

const Experience = () => (
  <section className="section wrap" id="experience" aria-labelledby="experience-title">
    <h2 id="experience-title">Experience</h2>
    {experience.map((e) => (
      <article className="sheet-row" key={e.org}>
        <div className="sheet-key">
          <h3>{e.title}</h3>
          <p>{e.org}</p>
          <p className="sheet-dates">{e.dates}</p>
        </div>
        <ul className="points">
          {e.points.map((pt, i) => (
            <li key={i}>{pt}</li>
          ))}
        </ul>
      </article>
    ))}
  </section>
);

const Education = () => (
  <section className="section section-tight wrap" id="education" aria-labelledby="education-title">
    <h2 id="education-title">Education</h2>
    <div className="sheet-row">
      <div className="sheet-key">
        <h3>{education.degree}</h3>
        <p>{education.school}</p>
        <p className="sheet-dates">{education.dates}</p>
      </div>
      <p>Coursework: {education.coursework}.</p>
    </div>
  </section>
);

const Skills = () => (
  <section className="section section-tight wrap" id="skills" aria-labelledby="skills-title">
    <h2 id="skills-title">Skills</h2>
    <dl className="skills">
      {skills.map(([k, v]) => (
        <div className="sheet-row" key={k}>
          <dt className="sheet-key">{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  </section>
);

const Contact = () => (
  <section className="section wrap contact" id="contact" aria-labelledby="contact-title">
    <h2 id="contact-title">Contact</h2>
    <div className="contact-body">
      <img src={profile.photo} alt={`Photo of ${profile.name}`} width="96" height="96" />
      <div>
        <p>Email is the fastest way to reach me. I&apos;m based in New York City.</p>
        <a className="contact-email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <ul className="inline-links contact-links">
          {profile.links.map((l) => (
            <li key={l.label}>
              <External href={l.href}>{l.label}</External>
            </li>
          ))}
          <li>
            <a href={profile.cv} target="_blank" rel="noopener noreferrer">
              CV (PDF)
            </a>
          </li>
        </ul>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="site-footer wrap">
    <p>Updated {profile.updated}.</p>
  </footer>
);

const App = () => (
  <>
    <a className="skip" href="#main">
      Skip to content
    </a>
    <Header />
    <main id="main" tabIndex={-1}>
      <Hero />
      <Work />
      <Record />
      <Experience />
      <Education />
      <Skills />
      <Contact />
    </main>
    <Footer />
  </>
);

export default App;
