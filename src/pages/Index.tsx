import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import profileImage from "@/assets/me.jpg";
import speakingImage from "@/assets/speaking.jpg";
import NoisyPath from "@/components/NoisyPath";
import { themeIcons } from "@/components/ThemeIcons";
import { papers, talks, teaching } from "@/data/site";
import "./home.css";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const themes = [
  {
    title: "Views about the future",
    text: "Models fit to past data can forecast poorly. How forward-looking views and forecasts can improve predictions and decisions.",
  },
  {
    title: "When worst-case isn't robust",
    text: "Does solving for the worst case make decisions reliable? Not always. In the secretary problem, we show the worst-case policy is the 1/e rule itself, yet it remains highly sensitive to misspecification. In hiring, procurement or sales, robustness instead comes from how the search process is designed.",
  },
  {
    title: "Decisions in healthcare",
    text: "AI tools, including LLMs, now give clinicians predictions they cannot fully trust. I study how to combine these predictions with clinical judgment in decisions made over time, and how gathering the right information can make those decisions reliable.",
  },
];

const Index = () => {
  const [olderOpen, setOlderOpen] = useState(false);

  return (
    <div className="home">
      <nav className="top" aria-label="Site">
        <div className="wrap">
          <a className="name" href="#top">Anas Abdelhakmi</a>
          <div className="links">
            <a href="#research">Research</a>
            <a href="#news">News</a>
            <a href="#talks">Talks</a>
            <a href="#teaching">Teaching</a>
          </div>
          <a className="cv" href="/Resume.pdf" {...ext}>CV</a>
        </div>
      </nav>

      <header className="hero" id="top">
        <svg className="pat" aria-hidden="true">
          <defs>
            <pattern id="zellige" width="112" height="112" patternUnits="userSpaceOnUse">
              <g fill="none" stroke="#27237f" strokeWidth="1.2">
                <g transform="translate(56 56)">
                  <rect x="-26" y="-26" width="52" height="52" />
                  <rect x="-26" y="-26" width="52" height="52" transform="rotate(45)" />
                  <rect x="-13" y="-13" width="26" height="26" transform="rotate(22.5)" />
                </g>
                <path d="M56 19.2V0M56 92.8V112M19.2 56H0M92.8 56H112M30 30L0 0M82 30L112 0M30 82L0 112M82 82L112 112" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#zellige)" />
        </svg>
        <div className="wrap">
          <div>
            <p className="who">
              Postdoctoral fellow, Heinz College, Carnegie Mellon University
            </p>
            <h1>Anas Abdelhakmi</h1>
            <p className="lede">
              I study how to make reliable decisions over time when <b>data</b>,{" "}
              <b>expert judgment</b> and <b>AI forecasts</b> are imperfect.
            </p>
            <div className="row">
              <a className="pri" href="#research">See my research</a>
              <a href="/Resume.pdf" {...ext}>CV</a>
              <a href="https://scholar.google.com/citations?user=xvn2L9MAAAAJ&hl=en&oi=ao" {...ext}>Google Scholar</a>
              <a href="https://www.linkedin.com/in/anas-abdelhakmi-a74331182/" {...ext}>LinkedIn</a>
            </div>
            <p className="mail">anasa [at] andrew.cmu.edu</p>
          </div>
          <div className="arch">
            <img src={profileImage} alt="Portrait of Anas Abdelhakmi" />
          </div>
        </div>
        <NoisyPath />
      </header>

      <section className="journey band" aria-label="Education and positions">
        <div className="wrap">
          <div className="stops">
            <div className="stop done">
              <div className="pl">Morocco</div>
              <div className="deg">BSc and MSc</div>
              <div className="what">
                Industrial Engineering,{" "}
                <a href="https://um6p.ma" {...ext}>Mohammed VI Polytechnic University (UM6P)</a>
              </div>
            </div>
            <div className="stop done">
              <div className="pl">Singapore</div>
              <div className="deg">PhD</div>
              <div className="what">
                Operations Research,{" "}
                <a href="https://iora.nus.edu.sg" {...ext}>IORA, National University of Singapore</a>, with{" "}
                <a href="https://www.andreaslimoncello.net" {...ext}>Andrew Lim</a> and{" "}
                <a href="https://www.jussikeppo.com" {...ext}>Jussi Keppo</a>
              </div>
            </div>
            <div className="stop">
              <div className="pl">
                Pittsburgh<span className="now">Now</span>
              </div>
              <div className="deg">Postdoc, since November 2026</div>
              <div className="what">
                <a href="https://www.heinz.cmu.edu" {...ext}>Heinz College, Carnegie Mellon University</a>, with{" "}
                <a href="https://www.heinz.cmu.edu/faculty-research/profiles/zhang-peter" {...ext}>Peter Zhang</a> and{" "}
                <a href="https://www.heinz.cmu.edu/faculty-research/profiles/wiberg-holly/" {...ext}>Holly Wiberg</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band" id="research">
        <div className="wrap">
          <div className="sh">
            <h2>Research</h2>
            <p>Sequential decisions under uncertainty, robustness, and what happens when the model itself may be wrong.</p>
          </div>
          <div className="themes">
            {themes.map((t, i) => (
              <div className="theme" key={t.title}>
                <span dangerouslySetInnerHTML={{ __html: themeIcons[i] }} />
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </div>
            ))}
          </div>
          <div className="papers">
            {papers.map((p) => (
              <div className="paper" key={p.title}>
                <div className="t">
                  {p.internalLink ? (
                    <Link to={p.internalLink}>{p.title}</Link>
                  ) : p.link ? (
                    <a href={p.link} {...ext}>{p.title}</a>
                  ) : (
                    p.title
                  )}
                </div>
                <div className="m">{p.meta}</div>
                <span className={`chip ${p.kind ?? ""}`}>{p.status}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="news band" id="news">
        <div className="wrap">
          <div className="sh">
            <h2>Recent news</h2>
          </div>
          <div className="items">
            <article className="item">
              <time>November 2026</time>
              <h3>Joined Carnegie Mellon University</h3>
              <p>
                I joined <a href="https://www.heinz.cmu.edu" {...ext}>Heinz College</a> at Carnegie Mellon University as a
                postdoctoral fellow, working with Peter Zhang and Holly Wiberg.
              </p>
            </article>
            <article className="item">
              <time>October 2025</time>
              <h3>Featured in the VOICES alumni interview</h3>
              <p>
                Interviewed by the{" "}
                <a href="https://www.firsi.org" {...ext}>Fondation Ibn Rochd pour les Sciences et l'Innovation (UM6P)</a>{" "}
                about my path from Morocco to a PhD at NUS.{" "}
                <a href="https://lnkd.in/e5zbZAhU" {...ext}>Read the interview</a> (in French).
              </p>
            </article>
            <article className="item">
              <time>October 2025</time>
              <h3>INFORMS Job Market Showcase</h3>
              <p>
                Presented my job market paper, <Link to="/secretary-paper">“When Worst-Case Isn't Robust”</Link>, at
                the INFORMS Annual Meeting in Atlanta.
              </p>
            </article>
            <article className="item">
              <time>September 2025</time>
              <h3>Next-Gen Scholar's Symposium 2025</h3>
              <p>
                Talk at the <a href="https://iora.nus.edu.sg/afx2025/" {...ext}>NUS Next-Gen Scholar's Symposium</a> on
                the interplay between learning and robustness in sequential decision-making.
              </p>
            </article>
          </div>
          {olderOpen && (
            <div className="items older">
              <article className="item">
                <time>September 2025</time>
                <h3>New paper out</h3>
                <p>
                  <a href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5486366" {...ext}>
                    Dynamic Factor Models with Forward-Looking Views
                  </a>{" "}
                  is now online. We show how decision-makers can integrate forward-looking views and forecasts about
                  covariates into dynamic, data-driven models.
                </p>
              </article>
            </div>
          )}
          <button className="more" type="button" onClick={() => setOlderOpen(!olderOpen)} aria-expanded={olderOpen}>
            {olderOpen ? "Hide older news" : "Show older news"}
            <ChevronDown style={{ width: 16, height: 16, transform: olderOpen ? "rotate(180deg)" : undefined }} />
          </button>
        </div>
      </section>

      <section className="talks band" id="talks">
        <div className="wrap">
          <div className="sh">
            <h2>Selected talks</h2>
          </div>
          <div className="grid">
            <figure>
              <img src={speakingImage} alt="Anas presenting When Worst-Case Isn't Robust" loading="lazy" />
              <figcaption>Presenting “When Worst-Case Isn't Robust”</figcaption>
            </figure>
            <div>
              {talks.map((t) => (
                <div className="tk" key={t.title}>
                  <h3>{t.title}</h3>
                  <ul>
                    {t.venues.map((v) => (
                      <li key={v}>{v}</li>
                    ))}
                  </ul>
                  {t.video && (
                    <a className="video" href={t.video} {...ext}>Watch the talk</a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="teach band" id="teaching" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sh">
            <h2>Teaching</h2>
          </div>
          <div className="rows">
            {teaching.map((t) => (
              <div className="r" key={t.course}>
                <div className="role">{t.role}</div>
                <div className="c">{t.course}</div>
                <div className="d">{t.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="site">
        <div className="wrap">
          <span>© {new Date().getFullYear()} Anas Abdelhakmi</span>
          <span>Heinz College, Carnegie Mellon University, Pittsburgh</span>
          <span><a href="#top">Back to top</a></span>
        </div>
      </footer>
    </div>
  );
};

export default Index;
