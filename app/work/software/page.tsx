function TibebLogo() {
  return (
    <svg className="contact-logo" viewBox="0 0 80 90" role="img" aria-label="Tibeb Solutions logo">
      <path d="M16 38a26 26 0 0 1 47-12" /><path d="M61 19l3 12-11-5" />
      <path className="logo-gear" d="M36 23v-5m0 33v-5m-15-11h-5m35 0h-5m-4-11 4-4m-23 27-4 4m0-31 4 4m23 23 4 4" /><circle className="logo-gear" cx="36" cy="34" r="10" />
      <path d="M19 47h35c0 12-6 16-10 20v9H29v-9c-4-4-10-8-10-20Z" /><path d="M29 76h15m-13 6h11m-8-35v15m0 0h5m-5 0v-15" />
    </svg>
  );
}

export default function SoftwareWorkPage() {
  return (
    <main className="portfolio-page">
      <header className="portfolio-header">
        <a className="portfolio-brand" href="/"><TibebLogo />Tibeb Solutions</a>
        <div><a href="/">Back to home</a></div>
      </header>
      <section className="portfolio-content" aria-labelledby="software-work-title">
        <p className="section-label">Selected work / Software</p>
        <h1 id="software-work-title">Software projects</h1>
        <p className="portfolio-lede">Digital products and business systems created to make complex work simpler, clearer, and more effective.</p>
        <div className="portfolio-grid">
          <article className="portfolio-card portfolio-card-wide portfolio-card-featured">
            <div className="portfolio-visual portfolio-visual-image">
              <img src="/projects/addis-hospitality-home.png" alt="Addis Hospitality website homepage" />
            </div>
            <div className="portfolio-card-content">
              <p>Featured / Recruitment platform</p>
              <h2>Addis Hospitality</h2>
              <span>A platform designed to make the job-seeking and hiring process simple for both employers and candidates.</span>
              <ul className="portfolio-features">
                <li>Secure authentication</li>
                <li>Multi-user access</li>
                <li>Employee pool access</li>
              </ul>
              <span className="portfolio-status">Completed project</span>
            </div>
            <details className="portfolio-details">
              <summary>Read more <span aria-hidden="true">+</span></summary>
              <div className="portfolio-details-content">
                <div>
                  <p className="portfolio-details-label">What it does</p>
                  <p>Addis Hospitality brings job seekers and employers into one simpler recruitment process, making it easier to discover opportunities, manage access, and connect the right people.</p>
                </div>
                <div>
                  <p className="portfolio-details-label">Built for</p>
                  <p>Hospitality employers looking for capable staff and job seekers looking for clear, accessible employment opportunities.</p>
                </div>
                <div>
                  <p className="portfolio-details-label">Project objective</p>
                  <blockquote>“Make the job-seeking and hiring process as simple as possible.”</blockquote>
                </div>
              </div>
            </details>
          </article>
          <article className="portfolio-card portfolio-card-standard">
            <div className="portfolio-visual portfolio-visual-image">
              <img src="/projects/mak-pizzeria-menu.png" alt="Mak Pizzeria digital menu and ordering website" />
            </div>
            <div className="portfolio-card-content">
              <p>Restaurant / Digital menu & ordering</p>
              <h2>Mak Pizzeria</h2>
              <span>A digital menu and restaurant management system that helps customers browse, order, and arrange delivery online.</span>
              <ul className="portfolio-features">
                <li>Digital menu</li>
                <li>Online ordering</li>
                <li>Delivery workflow</li>
                <li>Order management</li>
              </ul>
              <span className="portfolio-status">Restaurant platform</span>
            </div>
            <details className="portfolio-details">
              <summary>Read more <span aria-hidden="true">+</span></summary>
              <div className="portfolio-details-content">
                <div>
                  <p className="portfolio-details-label">What it does</p>
                  <p>Mak Pizzeria gives customers a clear way to explore the menu, choose what they want, and place an order for delivery while giving the restaurant a more organized way to manage incoming orders.</p>
                </div>
                <div>
                  <p className="portfolio-details-label">Built for</p>
                  <p>Restaurants and pizzerias that want to move beyond a static menu and provide a smoother ordering and delivery experience.</p>
                </div>
                <div>
                  <p className="portfolio-details-label">Core experience</p>
                  <p>Bring the menu, customer ordering, delivery requests, and restaurant operations into one simple digital experience.</p>
                </div>
              </div>
            </details>
          </article>
          <article className="portfolio-card portfolio-card-standard">
            <div className="portfolio-visual portfolio-visual-image">
              <img src="/projects/chicken-farm-management.png" alt="Chicken Farm Management System manager login screen" />
            </div>
            <div className="portfolio-card-content">
              <p>Farm operations / Management system</p>
              <h2>Chicken Farm Management System</h2>
              <span>A production-grade farm management system for inventory, flock tracking, alerts, and weekly planning.</span>
              <ul className="portfolio-features">
                <li>Inventory management</li>
                <li>Flock tracking</li>
                <li>Production alerts</li>
                <li>Weekly planning</li>
              </ul>
              <span className="portfolio-status">Operations platform</span>
            </div>
            <details className="portfolio-details">
              <summary>Read more <span aria-hidden="true">+</span></summary>
              <div className="portfolio-details-content">
                <div>
                  <p className="portfolio-details-label">What it does</p>
                  <p>The system brings day-to-day farm operations into one manager workspace, helping teams monitor production, track flock information, manage inventory, and stay ahead of important changes.</p>
                </div>
                <div>
                  <p className="portfolio-details-label">Built for</p>
                  <p>Farm managers and poultry operations teams that need a clearer view of production, stock, flock health, and weekly work.</p>
                </div>
                <div>
                  <p className="portfolio-details-label">Core experience</p>
                  <p>Turn farm records into an organized operating rhythm with practical dashboards, alerts, and planning tools for everyday decisions.</p>
                </div>
              </div>
            </details>
          </article>
        </div>
      </section>
    </main>
  );
}
