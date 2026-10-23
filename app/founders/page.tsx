import ThemeToggle from "../theme-toggle";

function TibebLogo() {
  return (
    <img className="page-brand-logo" src="/tibeb-portfolio-logo.png" alt="Tibeb Solutions" />
  );
}

export default function FoundersPage() {
  return (
    <main className="founders-page">
      <header className="portfolio-header">
        <a className="portfolio-brand" href="/" aria-label="Tibeb Solutions home">
          <TibebLogo />
        </a>
        <div className="header-actions"><a href="/">Back to home</a><ThemeToggle /></div>
      </header>

      <section className="founders-hero" aria-labelledby="founders-title">
        <p className="section-label">The people behind Tibeb</p>
        <h1 id="founders-title">Built by people who care about the details.</h1>
        <p>
          Tibeb Solutions was founded by two software engineering students who
          believe thoughtful technology should make businesses clearer,
          stronger, and easier to grow.
        </p>
      </section>

      <section className="founders-grid" aria-label="Tibeb Solutions founders">
        <article className="founder-card">
          <div className="founder-mark" aria-hidden="true">AA</div>
          <p className="section-label">Founder</p>
          <h2>Amanuel Alemu</h2>
          <p className="founder-role">Software Engineering Student at AASTU</p>
          <p>
            Amanuel brings a product-minded approach to building software
            systems that solve real operational problems and help businesses
            work with more clarity.
          </p>
        </article>
        <article className="founder-card">
          <div className="founder-mark founder-mark-alt" aria-hidden="true">MS</div>
          <p className="section-label">Founder</p>
          <h2>Muaz Siraj</h2>
          <p className="founder-role">Software Engineering Student at AAU</p>
          <p>
            Muaz combines technical thinking with a strong eye for useful,
            accessible digital experiences that make everyday work easier for
            the people using them.
          </p>
        </article>
      </section>

      <section className="founders-principles">
        <p className="section-label">Our approach</p>
        <h2>Good work starts with understanding the problem.</h2>
        <a className="button button-dark" href="/contact">Start a conversation <span aria-hidden="true">↗</span></a>
      </section>
    </main>
  );
}
