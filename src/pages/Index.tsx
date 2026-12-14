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
    title: "Using views about the future",
    text: "Models fit to past data can forecast poorly when the future differs from the past. My work shows how investors can build expert views and forecasts about the future into dynamic models, and finds that a view's value depends on how it relates to returns, not only on how accurate it is.",
  },
  {
    title: "When worst-case isn't robust",
    text: "Does optimizing for the worst case make decisions reliable? Not always. In the secretary problem, where a decision-maker reviews candidates one at a time, my work shows that the classical 1/e rule is also optimal against the worst case, yet remains highly sensitive to errors in the model. Robustness depends instead on how the search is designed, for example by allowing a return to an earlier candidate.",
  },
  {
    title: "Trusting AI in healthcare decisions",
    text: "AI tools, including language models, now give clinicians predictions they cannot fully trust. At CMU, I study how to combine these predictions with clinical judgment in decisions made over time, such as when to rely on the AI, when a clinician should review its output, and when gathering more information is worth the cost.",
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
            <pattern id="zellige" width="150" height="150" patternUnits="userSpaceOnUse">
              <path fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" d="M109.00 75.00L99.52 79.88L106.41 88.01L95.79 88.89L99.04 99.04L88.89 95.79L88.01 106.41L79.88 99.52L75.00 109.00L70.12 99.52L61.99 106.41L61.11 95.79L50.96 99.04L54.21 88.89L43.59 88.01L50.48 79.88L41.00 75.00L50.48 70.12L43.59 61.99L54.21 61.11L50.96 50.96L61.11 54.21L61.99 43.59L70.12 50.48L75.00 41.00L79.88 50.48L88.01 43.59L88.89 54.21L99.04 50.96L95.79 61.11L106.41 61.99L99.52 70.12ZM87.93 80.36L81.36 81.36L80.36 87.93L75.00 84.00L69.64 87.93L68.64 81.36L62.07 80.36L66.00 75.00L62.07 69.64L68.64 68.64L69.64 62.07L75.00 66.00L80.36 62.07L81.36 68.64L87.93 69.64L84.00 75.00ZM109.00 75.00L127.96 85.53L106.41 88.01M106.41 88.01L119.90 105.00L99.04 99.04M99.04 99.04L105.00 119.90L88.01 106.41M88.01 106.41L85.53 127.96L75.00 109.00M75.00 109.00L64.47 127.96L61.99 106.41M61.99 106.41L45.00 119.90L50.96 99.04M50.96 99.04L30.10 105.00L43.59 88.01M43.59 88.01L22.04 85.53L41.00 75.00M41.00 75.00L22.04 64.47L43.59 61.99M43.59 61.99L30.10 45.00L50.96 50.96M50.96 50.96L45.00 30.10L61.99 43.59M61.99 43.59L64.47 22.04L75.00 41.00M75.00 41.00L85.53 22.04L88.01 43.59M88.01 43.59L105.00 30.10L99.04 50.96M99.04 50.96L119.90 45.00L106.41 61.99M106.41 61.99L127.96 64.47L109.00 75.00M30.00 0.00L15.71 6.51L21.21 21.21L6.51 15.71L0.00 30.00L-6.51 15.71L-21.21 21.21L-15.71 6.51L-30.00 0.00L-15.71 -6.51L-21.21 -21.21L-6.51 -15.71L-0.00 -30.00L6.51 -15.71L21.21 -21.21L15.71 -6.51ZM180.00 0.00L165.71 6.51L171.21 21.21L156.51 15.71L150.00 30.00L143.49 15.71L128.79 21.21L134.29 6.51L120.00 0.00L134.29 -6.51L128.79 -21.21L143.49 -15.71L150.00 -30.00L156.51 -15.71L171.21 -21.21L165.71 -6.51ZM30.00 150.00L15.71 156.51L21.21 171.21L6.51 165.71L0.00 180.00L-6.51 165.71L-21.21 171.21L-15.71 156.51L-30.00 150.00L-15.71 143.49L-21.21 128.79L-6.51 134.29L-0.00 120.00L6.51 134.29L21.21 128.79L15.71 143.49ZM180.00 150.00L165.71 156.51L171.21 171.21L156.51 165.71L150.00 180.00L143.49 165.71L128.79 171.21L134.29 156.51L120.00 150.00L134.29 143.49L128.79 128.79L143.49 134.29L150.00 120.00L156.51 134.29L171.21 128.79L165.71 143.49ZM119.90 105.00L120.00 150.00M105.00 119.90L150.00 120.00M45.00 119.90L-0.00 120.00M30.10 105.00L30.00 150.00M30.10 45.00L30.00 -0.00M45.00 30.10L-0.00 30.00M105.00 30.10L150.00 30.00M119.90 45.00L120.00 -0.00M127.96 64.47L150.00 75.00L127.96 85.53M85.53 127.96L75.00 150.00L64.47 127.96M22.04 85.53L0.00 75.00L22.04 64.47M64.47 22.04L75.00 0.00L85.53 22.04" />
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
              <div className="pl">UM6P, Morocco</div>
              <div className="deg">BSc and MSc</div>
              <div className="what">
                Industrial Engineering,{" "}
                <a href="https://um6p.ma" {...ext}>Mohammed VI Polytechnic University (UM6P)</a>
              </div>
            </div>
            <div className="stop done">
              <div className="pl">NUS, Singapore</div>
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
                CMU, Pittsburgh<span className="now">Now</span>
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
            <p>I study how investors, firms and hospitals can use data, expert judgment, and AI predictions to make reliable decisions over time, especially when the underlying models are misspecified.</p>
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
