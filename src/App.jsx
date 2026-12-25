import forkyeah from './assets/forkyeah.webp'

function App() {
  return (
    <>
      <header className="header wrap">
        <a className="mark" href="#home">AK</a>
        <nav>
          <a href="#work">projects</a>
          <a href="#experience">experience</a>
          <a href="#about">about</a>
          <a href="#contact">contact</a>
          {/* PLACEHOLDER: put your resume at public/resume.pdf */}
          <a href="/resume.pdf" target="_blank" rel="noreferrer">resume</a>
        </nav>
      </header>

      <main className="wrap" id="home">
        <section className="hero">
          <div className="intro">
            <h1>
              Avneet
              <br />
              Kaur
            </h1>
            <p className="intro-copy">Computer science at UT Dallas</p>
            <p className="status">Software Engineer Intern at Fidelity, summer 2027</p>
            <a className="primary" href="#work">View projects</a>
          </div>
        </section>

        <section className="project wrap" id="work">
          <div className="project-grid">
            <div className="project-text">
              <span className="label">01 / 02 · mobile app · hackai</span>
              <h2>ForkYeah</h2>
              <p className="lede">
                Making cooking a little more rewarding. A gamified app that teaches global recipes through quests, xp, and a cultural passport.
              </p>

              <dl className="facts">
                <div><dt>placement</dt><dd>3rd place, NRVE track</dd></div>
                <div><dt>team</dt><dd>four people</dd></div>
                <div><dt>my part</dt><dd>home screen, front end and backend</dd></div>
              </dl>
              
              <ul className="tags">
                <li>react native</li>
                <li>expo</li>
                <li>typescript</li>
                <li>firebase</li>
                <li>gemini api</li>
              </ul>

              <a className="visit" href="https://forkyeah-app.vercel.app/" target="_blank" rel="noreferrer">
                visit website ↗
              </a>
            </div>

            <a className="shot" href="https://forkyeah-app.vercel.app/" target="_blank" rel="noreferrer">
              <img src={forkyeah} alt="ForkYeah app on a phone" />
            </a>
          </div>
        </section>

        <section className="project project-flip wrap">
          <div className="project-grid">
            <div className="project-text">
              <span className="label">02 / 02 · full-stack · ai</span>
              <h2>AI Study Notes</h2>
              <p className="lede">
                Making it easier to learn from what you already have. Drop in a lecture, get study material back.
              </p>

              <dl className="facts">
                <div><dt>input</dt><dd>youtube lectures and audio files</dd></div>
                <div><dt>output</dt><dd>summaries, flashcards and quizzes</dd></div>
                <div><dt>how</dt><dd>async background jobs, REST api, JWT auth</dd></div>
              </dl>

              <ul className="tags">
                <li>react</li>
                <li>python</li>
                <li>fastapi</li>
                <li>postgresql</li>
                <li>celery</li>
                <li>redis</li>
                <li>claude api</li>
              </ul>
              {/* No live link yet: add a "visit website ↗" link here once there is one */}
            </div>

            {/* Not clickable until the project has a live link */}
            {/* PLACEHOLDER: replace with src/assets/study-notes.webp */}
            <div className="shot shot-placeholder" role="img" aria-label="AI Study Notes screenshot coming soon">
              <span>screenshot coming soon</span>
            </div>
          </div>
        </section>

        <section className="hackathons" id="hackathons">
          <span className="label">03 / hackathons</span>
          <h2 className="section-title">more from hackathons.</h2>
          <a className="visit" href="https://devpost.com/kauravneet2082" target="_blank" rel="noreferrer">
            see all on devpost ↗
          </a>

          {/* Rows are not clickable on purpose: no links, no hover effects */}
          <ol className="hack-list">
            <li className="hack-row">
              <span className="hack-index">01</span>
              <h3 className="hack-name">Tankful</h3>
              {/* PLACEHOLDER: real description to come */}
              <p className="hack-desc">Built for EOG's "Beat the Shutdown" challenge at HackUTD 2026. Real description to come.</p>
              <span className="hack-event">hackutd 2026 · eog challenge</span>
            </li>
            <li className="hack-row">
              <span className="hack-index">02</span>
              <h3 className="hack-name">EchoVault</h3>
              {/* PLACEHOLDER: real description to come */}
              <p className="hack-desc">Short description of what I built goes here.</p>
              <span className="hack-event">wehack 2026</span>
            </li>
            <li className="hack-row">
              <span className="hack-index">03</span>
              <h3 className="hack-name">CBRExNAAN</h3>
              {/* PLACEHOLDER: real description to come */}
              <p className="hack-desc">Description to come.</p>
              <span className="hack-event">uxperience 2025</span>
            </li>
          </ol>
        </section>

        <section className="experience" id="experience">
          <span className="label">04 / experience</span>
          <h2 className="section-title">where i've worked.</h2>

          <ol className="exp-list">
            <li className="exp-row">
              <span className="exp-date">summer 2027</span>
              <div>
                <h3 className="exp-org">Fidelity Investments</h3>
                <p className="exp-role">Software Engineer Intern · Leap program</p>
              </div>
              <p className="exp-desc">
                Westlake, Texas campus, ten weeks on site, June 7 to August 13, 2027.
              </p>
            </li>
            <li className="exp-row">
              <span className="exp-date">jul – oct 2026</span>
              <div>
                <h3 className="exp-org">Axentra OS</h3>
                <p className="exp-role">AI Engineer Intern · Backend</p>
              </div>
              <div className="exp-desc">
                <p>Worked on the AI assistant for Axentra's Shopify referral program, backend focus.</p>
                <ul className="exp-bullets">
                  <li>Built a Gemini API chatbot using function calling, grounded in live referral data</li>
                  <li>Wrote the FastAPI lookups it calls, with async SQLAlchemy on PostgreSQL</li>
                  <li>Built the React 19 and TypeScript chat widget</li>
                  <li>Tested 50+ query types</li>
                </ul>
              </div>
            </li>
            <li className="exp-row">
              <span className="exp-date">dec 2027 (expected)</span>
              <div>
                <h3 className="exp-org">UT Dallas</h3>
                <p className="exp-role">B.S. Computer Science</p>
              </div>
              <p className="exp-desc"></p>
            </li>
          </ol>
        </section>

        <section className="about" id="about">
          <span className="label">05 / about</span>
          <p className="about-text">
            I enjoy turning ideas into useful, thoughtful software. I'm curious about how technology can make everyday experiences better, and I love learning by building.
          </p>

          {/* PLACEHOLDER: skills list not confirmed yet, review together at the end */}
          <dl className="skills">
            <div>
              <dt>languages</dt>
              <dd>Python, TypeScript, JavaScript, Java, C++, SQL</dd>
            </div>
            <div>
              <dt>frameworks</dt>
              <dd>React, React Native, FastAPI, Node.js, Expo</dd>
            </div>
            <div>
              <dt>data and ai</dt>
              <dd>PostgreSQL, Firebase, Redis, Celery, Gemini, Claude API</dd>
            </div>
            <div>
              <dt>tools</dt>
              <dd>Git, GitHub, Figma, Vite, Vercel</dd>
            </div>
          </dl>
        </section>

        <section className="contact" id="contact">
          <span className="label">06 / contact</span>
          <h2 className="section-title">let's connect.</h2>
          <a className="contact-email" href="mailto:Kauravneet2082@gmail.com">
            Kauravneet2082@gmail.com
          </a>
          <ul className="contact-links">
            <li><a href="mailto:Kauravneet2082@gmail.com">email ↗</a></li>
            <li><a href="https://www.linkedin.com/in/avneet-kaur-434291241" target="_blank" rel="noreferrer">linkedin ↗</a></li>
            <li><a href="https://github.com/avneetkaur17" target="_blank" rel="noreferrer">github ↗</a></li>
            <li><a href="https://devpost.com/kauravneet2082" target="_blank" rel="noreferrer">devpost ↗</a></li>
          </ul>
        </section>
      </main>

      <footer className="footer wrap">
        <p>© 2026 avneet kaur</p>
      </footer>
    </>
  )
}

export default App 