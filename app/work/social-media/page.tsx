function TibebLogo() {
  return (
    <svg className="contact-logo" viewBox="0 0 80 90" role="img" aria-label="Tibeb Solutions logo">
      <path d="M16 38a26 26 0 0 1 47-12" /><path d="M61 19l3 12-11-5" />
      <path className="logo-gear" d="M36 23v-5m0 33v-5m-15-11h-5m35 0h-5m-4-11 4-4m-23 27-4 4m0-31 4 4m23 23 4 4" /><circle className="logo-gear" cx="36" cy="34" r="10" />
      <path d="M19 47h35c0 12-6 16-10 20v9H29v-9c-4-4-10-8-10-20Z" /><path d="M29 76h15m-13 6h11m-8-35v15m0 0h5m-5 0v-15" />
    </svg>
  );
}

export default function SocialMediaWorkPage() {
  return (
    <main className="portfolio-page">
      <header className="portfolio-header">
        <a className="portfolio-brand" href="/"><TibebLogo />Tibeb Solutions</a>
        <div><a href="/">Back to home</a></div>
      </header>
      <section className="portfolio-content" aria-labelledby="social-work-title">
        <p className="section-label">Selected work / Social media</p>
        <h1 id="social-work-title">Social media work</h1>
        <p className="portfolio-lede">A collection of strategic content, motion, and campaign work built to make brands feel clear, current, and memorable.</p>
        <div className="portfolio-grid">
          <article className="portfolio-card portfolio-card-wide"><div className="portfolio-visual">Campaign project visual</div><p>Social media management</p><h2>Campaign project title</h2><span>Project details coming soon</span></article>
          <article className="portfolio-card"><div className="portfolio-visual">Motion project visual</div><p>Motion graphics</p><h2>Motion project title</h2><span>Project details coming soon</span></article>
          <article className="portfolio-card"><div className="portfolio-visual">Video project visual</div><p>Video editing</p><h2>Video project title</h2><span>Project details coming soon</span></article>
        </div>
      </section>
    </main>
  );
}
