function TibebLogo() {
  return (
    <svg className="logo-icon" viewBox="0 0 80 90" role="img" aria-label="Tibeb Solutions logo">
      <path d="M16 38a26 26 0 0 1 47-12" />
      <path d="M61 19l3 12-11-5" />
      <path className="logo-gear" d="M36 23v-5m0 33v-5m-15-11h-5m35 0h-5m-4-11 4-4m-23 27-4 4m0-31 4 4m23 23 4 4" />
      <circle className="logo-gear" cx="36" cy="34" r="10" />
      <path d="M19 47h35c0 12-6 16-10 20v9H29v-9c-4-4-10-8-10-20Z" />
      <path d="M29 76h15m-13 6h11m-8-35v15m0 0h5m-5 0v-15" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <section className="hero" id="home">
        <div className="hero-card">
          <header className="site-header">
            <a className="brand" href="#home" aria-label="Tibeb Solutions home">
              <TibebLogo />
              <span className="brand-copy">Tibeb Solutions</span>
            </a>
            <nav aria-label="Main navigation">
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <div className="work-menu">
                <button className="work-trigger" type="button">Work</button>
                <div className="work-dropdown">
                  <a href="/work/software">Software Development</a>
                  <a href="/work/social-media">Social Media</a>
                </div>
              </div>
              <a className="contact-link" href="/contact">Contact Us <span>&rarr;</span></a>
            </nav>
          </header>

          <div className="hero-content">
            <p className="eyebrow">Digital partners / Addis Ababa</p>
            <h1>
              Ideas made
              <span>visible.</span>
            </h1>
            <p className="hero-copy">
              We shape websites, digital products, and social stories that help
              ambitious brands connect with the people who matter.
            </p>
            <a className="button button-light" href="#work">
              Explore our work <span>↗</span>
            </a>
          </div>

        </div>
      </section>

      <section className="intro-section" id="about">
        <div className="intro-grid">
          <div className="about-copy">
            <h2>
              Tibeb Solutions builds software and digital systems with a
              premium product mindset.
            </h2>
            <p>
              We exist to help companies look sharper, operate better, and
              communicate more clearly. Our work combines custom software
              development with premium social media management so the business
              can grow on both the product and brand sides.
            </p>
          </div>
          <div className="about-card">
            <div className="mission">
              <span className="card-label">Mission</span>
              <p>Build software that genuinely solves business problems while helping businesses grow through high-quality social media management and content creation.</p>
            </div>
            <div className="about-details">
              <div>
                <span className="card-label">Focus</span>
                <strong>Software + Social</strong>
              </div>
              <div>
                <span className="card-label">Approach</span>
                <strong>Premium, clean, scalable</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="services-section" id="services" aria-labelledby="services-title">
        <div className="services-heading">
          <p className="section-label">Services</p>
          <h2 id="services-title">Two focused capabilities, built at a premium standard.</h2>
          <p>We keep the offering narrow enough to stay excellent and broad enough to support companies that need both software execution and polished content systems.</p>
        </div>

        <div className="service-group">
          <div className="service-group-heading">
            <span>01</span>
            <h3>Software Development</h3>
          </div>
          <div className="service-grid">
            <article className="service-card">
              <span className="service-number">01</span><h4>Business Websites</h4>
              <p>High-performance brand sites that establish trust and convert serious buyers.</p>
              <ul><li>Premium design systems</li><li>Fast page loads</li><li>SEO-ready architecture</li></ul>
            </article>
            <article className="service-card">
              <span className="service-number">02</span><h4>Custom Management Systems</h4>
              <p>Tailored internal tools that simplify operations and remove manual work.</p>
              <ul><li>Workflow automation</li><li>Role-based access</li><li>Actionable reporting</li></ul>
            </article>
            <article className="service-card">
              <span className="service-number">03</span><h4>Inventory Management Systems</h4>
              <p>Inventory platforms for cafes, restaurants, and product businesses that need control.</p>
              <ul><li>Stock alerts</li><li>Batch tracking</li><li>Low-inventory insights</li></ul>
            </article>
            <article className="service-card">
              <span className="service-number">04</span><h4>ERP Systems</h4>
              <p>Enterprise-grade systems that connect sales, inventory, finance, and people in one place.</p>
              <ul><li>Centralized operations</li><li>Process visibility</li><li>Scalable modules</li></ul>
            </article>
            <article className="service-card">
              <span className="service-number">05</span><h4>Digital Menu Systems</h4>
              <p>Elegant digital menu experiences for modern hospitality brands and dining spaces.</p>
              <ul><li>Mobile-friendly menus</li><li>Instant updates</li><li>Upsell-focused layouts</li></ul>
            </article>
          </div>
        </div>

        <div className="service-group">
          <div className="service-group-heading">
            <span>02</span>
            <h3>Social Media Management</h3>
          </div>
          <div className="service-grid">
            <article className="service-card">
              <span className="service-number">06</span><h4>Social Media Management</h4>
              <p>Strategic content planning, posting, and optimization built for brand growth.</p>
              <ul><li>Content calendars</li><li>Audience growth</li><li>Analytics-driven strategy</li></ul>
            </article>
            <article className="service-card">
              <span className="service-number">07</span><h4>Motion Graphics</h4>
              <p>Clean motion systems that make promos, launches, and campaigns feel premium.</p>
              <ul><li>Animated intros</li><li>Brand transitions</li><li>Campaign motion systems</li></ul>
            </article>
            <article className="service-card">
              <span className="service-number">08</span><h4>Video Editing</h4>
              <p>Sharp editing for short-form and long-form content with polished pacing.</p>
              <ul><li>Reels and ads</li><li>Story cutdowns</li><li>Color refinement</li></ul>
            </article>
            <article className="service-card">
              <span className="service-number">09</span><h4>TikTok Content Creation</h4>
              <p>Trend-aware content made to capture attention without losing brand quality.</p>
              <ul><li>Hook-driven edits</li><li>Content series</li><li>Platform-native storytelling</li></ul>
            </article>
          </div>
        </div>
      </section>

      <section className="selected-work" id="work" aria-labelledby="work-title">
        <div className="work-heading">
          <p className="section-label">Portfolio</p>
          <h2 id="work-title">Selected work</h2>
          <p>A selection of software systems and social media work built to make businesses clearer, sharper, and easier to grow.</p>
        </div>
        <div className="work-grid">
          <article className="work-card work-card-featured">
            <div className="work-media work-media-image">
              <img src="/projects/addis-hospitality-home.png" alt="Addis Hospitality website homepage" />
            </div>
            <div className="work-card-copy">
              <p className="work-type">Software / Recruitment platform</p>
              <h3>Addis Hospitality</h3>
              <p>A platform designed to simplify the job-seeking and hiring process through secure, multi-user access.</p>
              <a className="work-more-link" href="/work/software">More software work <span aria-hidden="true">↗</span></a>
            </div>
          </article>
          <article className="work-card">
            <div className="work-media work-media-video">
              <iframe
                src="https://www.tiktok.com/player/v1/7650555374302432520?autoplay=1&muted=1&description=0&music_info=0&loop=1"
                title="Atlantic Trading PLC TikTok video"
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            </div>
            <div className="work-card-copy">
              <p className="work-type">Social media management</p>
              <h3>Atlantic Trading PLC</h3>
              <p>Short-form content created for sales-driven audience engagement.</p>
              <a className="work-more-link" href="/work/social-media">More social media work <span aria-hidden="true">↗</span></a>
            </div>
          </article>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <p className="footer-title">Tibeb Solutions</p>
            <p>We build premium software systems and content pipelines that help businesses grow with clarity, consistency, and trust.</p>
            <div className="footer-contact-links">
              <a href="mailto:tibebsolution55@gmail.com">tibebsolution55@gmail.com</a>
              <a href="tel:+251989992130">+251989992130</a>
              <a href="tel:+251902643509">+251902643509</a>
            </div>
          </div>
          <div className="footer-links">
            <p className="footer-title">Explore</p>
            <a href="/#about">About</a><a href="/#services">Services</a><a href="#work">Selected work</a><a href="/contact">Contact us</a>
          </div>
          <div className="footer-contact">
            <p className="footer-title">Let&apos;s talk</p>
            <p>Have a project in mind? Let&apos;s make it visible.</p>
            <a className="footer-cta" href="/contact">Contact Us &rarr;</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>Copyright &copy; 2026 Tibeb Solutions. All rights reserved.</span>
          <div><a href="#privacy">Privacy Policy</a><a href="#terms">Terms</a></div>
        </div>
      </footer>
    </main>
  );
}
