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
          <article className="social-showcase">
            <div className="social-player">
              <iframe
                src="https://www.tiktok.com/player/v1/7650555374302432520?autoplay=1&muted=1&description=1&music_info=1&loop=1"
                title="Atlantic Trading PLC TikTok video"
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            </div>
            <div className="social-showcase-content">
              <div className="social-profile">
                <span className="social-profile-mark" aria-hidden="true">AT</span>
                <div>
                  <p className="social-profile-label">Featured profile</p>
                  <a href="https://www.tiktok.com/@atlantic.trading" target="_blank" rel="noreferrer">
                    Atlantic Trading PLC <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
              <p className="social-type">Social media management</p>
              <h2>Sales-driven engagement</h2>
              <p className="social-description">A short-form content piece created to support stronger product attention, audience interaction, and sales-focused engagement.</p>
              <a className="social-profile-link" href="https://www.tiktok.com/@atlantic.trading" target="_blank" rel="noreferrer">
                View TikTok profile <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
          <article className="social-showcase">
            <div className="social-player">
              <iframe
                src="https://www.tiktok.com/player/v1/7639706805068664072?autoplay=1&muted=1&description=1&music_info=1&loop=1"
                title="Yidnekachew Tesema Gardening TikTok video"
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            </div>
            <div className="social-showcase-content">
              <div className="social-profile">
                <span className="social-profile-mark" aria-hidden="true">YT</span>
                <div>
                  <p className="social-profile-label">Featured profile</p>
                  <a href="https://www.tiktok.com/@yidenkachew.garde" target="_blank" rel="noreferrer">
                    Yidnekachew Tesema Gardening <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
              <p className="social-type">Social media management</p>
              <h2>Greener spaces, better living</h2>
              <p className="social-description">Content created for a company dedicated to gardening, green spaces, and terrace work—showing how thoughtful outdoor design can transform everyday environments.</p>
              <a className="social-profile-link" href="https://www.tiktok.com/@yidenkachew.garde" target="_blank" rel="noreferrer">
                View TikTok profile <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
