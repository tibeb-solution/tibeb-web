import ThemeToggle from "../theme-toggle";

export default function TermsPage() {
  return (
    <main className="legal-page">
      <header className="legal-header">
        <a className="legal-brand" href="/" aria-label="Radice Solutions home">
          <img src="/radice-contact-logo.png" alt="Radice Solutions" />
        </a>
        <div className="header-actions">
          <a className="legal-back-link" href="/">Back to home</a>
          <ThemeToggle />
        </div>
      </header>

      <article className="legal-content">
        <p className="section-label">Terms of service</p>
        <h1>Clear expectations, better work.</h1>
        <p className="legal-intro">These terms describe the general basis for using the Radice Solutions website and engaging us for digital services.</p>

        <section>
          <h2>Using this website</h2>
          <p>You may use this website for lawful purposes and to learn about our services. Please do not copy, misuse, disrupt, or attempt to gain unauthorized access to any part of the website.</p>
        </section>
        <section>
          <h2>Our services</h2>
          <p>Project scope, timelines, deliverables, fees, and ownership are agreed with each client in writing before work begins. Website content describes our capabilities and is not a binding promise that every service is available in every engagement.</p>
        </section>
        <section>
          <h2>Client responsibilities</h2>
          <p>Clients are responsible for providing accurate information, timely feedback, and the rights or permissions required for materials they supply. Delays in receiving these items may affect delivery dates.</p>
        </section>
        <section>
          <h2>Intellectual property</h2>
          <p>Unless a written project agreement says otherwise, Radice Solutions retains rights to its pre-existing tools, methods, and reusable materials. Final ownership and usage rights for project deliverables follow the agreement for that project.</p>
        </section>
        <section>
          <h2>Contact</h2>
          <p>Questions about these terms can be sent to <a href="mailto:radicesolution55@gmail.com">radicesolution55@gmail.com</a>.</p>
        </section>
        <p className="legal-updated">Last updated: October 2026</p>
      </article>
    </main>
  );
}
