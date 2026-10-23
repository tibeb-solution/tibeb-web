import MakImageCarousel from "./mak-image-carousel";
import ChickenFarmImageCarousel from "./chicken-farm-image-carousel";
import ThemeToggle from "../../theme-toggle";

export default function SoftwareWorkPage() {
  return (
    <main className="portfolio-page">
      <header className="portfolio-header">
        <a className="portfolio-brand" href="/" aria-label="Tibeb Solutions home">
          <img className="page-brand-logo" src="/tibeb-portfolio-logo.png?v=white-cutouts" alt="Tibeb Solutions" />
        </a>
        <div className="header-actions"><a href="/">Back to home</a><ThemeToggle /></div>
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
              <MakImageCarousel />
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
              <ChickenFarmImageCarousel />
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
          <article className="portfolio-card portfolio-card-standard">
            <div className="portfolio-visual portfolio-visual-image">
              <img src="/projects/asset-counting.png" alt="Asset Counting restaurant asset management login screen" />
            </div>
            <div className="portfolio-card-content">
              <p>Restaurant operations / Asset management</p>
              <h2>Asset Counting</h2>
              <span>A restaurant asset management system that helps teams track fixed assets, monitor branch performance, and manage access from one workspace.</span>
              <ul className="portfolio-features">
                <li>Fixed-asset tracking</li>
                <li>Branch performance</li>
                <li>User account control</li>
                <li>Admin workspace</li>
              </ul>
              <div className="portfolio-project-actions">
                <span className="portfolio-status">Live project</span>
                <a href="https://asset-tracking-system-sdul.vercel.app/" target="_blank" rel="noreferrer">View live system <span aria-hidden="true">↗</span></a>
              </div>
            </div>
            <details className="portfolio-details">
              <summary>Read more <span aria-hidden="true">+</span></summary>
              <div className="portfolio-details-content">
                <div>
                  <p className="portfolio-details-label">What it does</p>
                  <p>Asset Counting gives restaurant teams a central place to record and control fixed assets, keeping important information organized across branches.</p>
                </div>
                <div>
                  <p className="portfolio-details-label">Built for</p>
                  <p>Restaurant owners, managers, and operations teams responsible for equipment, furniture, and other fixed assets across one or more locations.</p>
                </div>
                <div>
                  <p className="portfolio-details-label">Core experience</p>
                  <p>Track inventory, review branch performance, and hand out user accounts from one secure admin workspace.</p>
                </div>
              </div>
            </details>
          </article>
        </div>
      </section>
    </main>
  );
}
