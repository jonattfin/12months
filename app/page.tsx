import Link from "next/link";

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#" aria-label="12 Months home">
          <span className="brand-mark" aria-hidden="true">
            12
          </span>
          <span>MONTHS</span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#experiments">Experiments</a>
          <a href="#journal">Journal</a>
          <a href="#learnings">Learnings</a>
          <a href="#about">About</a>
        </nav>
        <a className="subscribe-link" href="#newsletter">
          Subscribe
          <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">PUBLIC LEARNING LAB · CLUJ-NAPOCA, RO</p>
          <h1 id="hero-title">
            12 months.
            <br />
            <em>12 experiments.</em>
            <br />
            Infinite lessons.
          </h1>
          <p className="hero-description">
            One year of deliberate experiments in startups, software, AI,
            investing, and personal growth — documented honestly, as it happens.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#experiments">
              Explore experiments
              <span aria-hidden="true">→</span>
            </a>
            <a className="text-button" href="#journal">
              Read the journal
            </a>
          </div>
        </div>

        <div className="experiment-card" aria-label="Featured experiment">
          <div className="card-top">
            <span className="status"><i /> ACTIVE EXPERIMENT</span>
            <span>MONTH 01 / 12</span>
          </div>
          <div className="card-art" aria-hidden="true">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="sun">
              <span>01</span>
            </div>
          </div>
          <div className="card-content">
            <p className="card-kicker">January · Building</p>
            <h2>Building with AI, deliberately</h2>
            <p>
              AI will improve my shipping speed if I use it for implementation
              while keeping architecture and product decisions under my control.
            </p>
            <Link href="/experiments/building-with-ai">
              Follow the experiment <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="ticker" aria-label="Current journey">
        <div className="ticker-track">
          <span>01. BUILD</span><i>·</i>
          <span>02. LEARN</span><i>·</i>
          <span>03. REFLECT</span><i>·</i>
          <span>04. REPEAT</span><i>·</i>
          <span>12. EXPERIMENTS</span>
        </div>
      </section>

      <section className="experiments-section" id="experiments">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE EXPERIMENTS</p>
            <h2>A year of doing, not just thinking.</h2>
          </div>
          <a href="#">View timeline <span aria-hidden="true">→</span></a>
        </div>

        <div className="experiment-grid">
          <Link className="experiment-item featured" href="/experiments/building-with-ai">
            <div className="item-meta">
              <span>JAN</span>
              <span className="item-status">In progress</span>
            </div>
            <div className="month-number">01</div>
            <h3>Building with AI, deliberately</h3>
            <p className="experiment-hypothesis">
              <span>Hypothesis</span>
              AI will improve my shipping speed if I use it for implementation
              while keeping architecture and product decisions under my control.
            </p>
            <dl className="experiment-details">
              <div><dt>Timebox</dt><dd>31 days</dd></div>
              <div><dt>Success</dt><dd>Ship 1 useful tool</dd></div>
            </dl>
            <div className="progress"><span /></div>
          </Link>

          <Link className="experiment-item" href="/experiments/talking-to-users">
            <div className="item-meta"><span>FEB</span><span>Planned</span></div>
            <div className="month-number">02</div>
            <h3>Talk to 30 potential users</h3>
            <p className="experiment-hypothesis">
              <span>Hypothesis</span>
              Structured conversations will reveal a painful recurring problem
              that is more valuable than the idea I already have.
            </p>
            <dl className="experiment-details">
              <div><dt>Timebox</dt><dd>28 days</dd></div>
              <div><dt>Success</dt><dd>30 interviews</dd></div>
            </dl>
          </Link>

          <Link className="experiment-item" href="/experiments/tiny-saas">
            <div className="item-meta"><span>MAR</span><span>Planned</span></div>
            <div className="month-number">03</div>
            <h3>Ship a tiny SaaS</h3>
            <p className="experiment-hypothesis">
              <span>Hypothesis</span>
              A narrow tool solving one expensive problem can earn its first
              paying customer without a large audience or team.
            </p>
            <dl className="experiment-details">
              <div><dt>Timebox</dt><dd>31 days</dd></div>
              <div><dt>Success</dt><dd>First payment</dd></div>
            </dl>
          </Link>
        </div>
      </section>

      <section className="journal-section" id="journal">
        <div className="section-heading">
          <div>
            <p className="eyebrow">FROM THE JOURNAL</p>
            <h2>Notes from the middle of things.</h2>
          </div>
          <a href="#">All entries <span aria-hidden="true">→</span></a>
        </div>

        <div className="journal-list">
          <article>
            <time>JAN 18</time>
            <div>
              <p>Engineering · AI</p>
              <h3>The best output from AI is not code. It is clarity.</h3>
            </div>
            <a href="#" aria-label="Read entry">↗</a>
          </article>
          <article>
            <time>JAN 11</time>
            <div>
              <p>Process · Personal growth</p>
              <h3>Why I am publishing the messy middle.</h3>
            </div>
            <a href="#" aria-label="Read entry">↗</a>
          </article>
          <article>
            <time>JAN 04</time>
            <div>
              <p>Startups · Lessons</p>
              <h3>A hypothesis is more useful than a plan.</h3>
            </div>
            <a href="#" aria-label="Read entry">↗</a>
          </article>
        </div>
      </section>

      <section className="learnings-section" id="learnings">
        <p className="eyebrow">LATEST LEARNING</p>
        <blockquote>
          “The fastest way to understand a problem is to stop describing
          <em> what you will build</em> and start asking
          <em> what others have tried.</em>”
        </blockquote>
        <div className="learning-footer">
          <span>LEARNING 001</span>
          <span>JANUARY 2026</span>
        </div>
      </section>

      <section className="newsletter" id="newsletter">
        <div>
          <p className="eyebrow">THE MONTHLY NOTE</p>
          <h2>One experiment at a time.</h2>
        </div>
        <form>
          <label className="sr-only" htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" placeholder="you@example.com" />
          <button type="submit">Join the journal <span aria-hidden="true">→</span></button>
        </form>
      </section>

      <footer id="about">
        <a className="brand footer-brand" href="#">
          <span className="brand-mark">12</span>
          <span>MONTHS</span>
        </a>
        <p>Built in public by Cătălin Andrei.<br />Cluj-Napoca, Romania.</p>
        <div className="footer-links">
          <a href="#">LinkedIn ↗</a>
          <a href="#">GitHub ↗</a>
          <a href="#">RSS ↗</a>
        </div>
      </footer>
    </main>
  );
}
