import forkyeah from './assets/forkyeah.webp'

function App() {
  return (
    <>
      <header className="header wrap">
        <a className="mark" href="#home">AK</a>
        <nav>
          <a href="#work">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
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
      </main>
    </>
  )
}

export default App 