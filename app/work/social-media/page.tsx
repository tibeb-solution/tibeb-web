import TikTokPlayer from "../../tiktok-player";

export default function SocialMediaWorkPage() {
  return (
    <main className="portfolio-page">
      <header className="portfolio-header">
        <a className="portfolio-brand" href="/" aria-label="Tibeb Solutions home">
          <img className="page-brand-logo" src="/tibeb-portfolio-logo.png?v=white-cutouts" alt="Tibeb Solutions" />
        </a>
        <div><a href="/">Back to home</a></div>
      </header>
      <section className="portfolio-content" aria-labelledby="social-work-title">
        <p className="section-label">Selected work / Social media</p>
        <h1 id="social-work-title">Social media work</h1>
        <p className="portfolio-lede">A collection of strategic content, motion, and campaign work built to make brands feel clear, current, and memorable.</p>
        <div className="portfolio-grid">
          <article className="social-showcase">
            <div className="social-player">
              <TikTokPlayer videoId="7650555374302432520" title="Atlantic Trading PLC TikTok video" />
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
              <TikTokPlayer videoId="7639706805068664072" title="Yidnekachew Tesema Gardening TikTok video" />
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
          <article className="social-showcase">
            <div className="social-player">
              <TikTokPlayer videoId="7691372506678070580" title="Empower Abilities for Youth and Children TikTok video" />
            </div>
            <div className="social-showcase-content">
              <div className="social-profile">
                <span className="social-profile-mark social-profile-mark-empower" aria-hidden="true">EA</span>
                <div>
                  <p className="social-profile-label">Featured organization</p>
                  <a href="https://vt.tiktok.com/ZSgPKghB9/" target="_blank" rel="noreferrer">
                    Empower Abilities for Youth and Children <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
              <p className="social-type">NGO social media</p>
              <h2>Stories that empower the next generation</h2>
              <p className="social-description">Purposeful social media work for an NGO helping youth and children, shaped to make its mission easier to understand, share, and support.</p>
              <a className="social-profile-link" href="https://vt.tiktok.com/ZSgPKghB9/" target="_blank" rel="noreferrer">
                View TikTok story <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
