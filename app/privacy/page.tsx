import ThemeToggle from "../theme-toggle";

export default function PrivacyPage() {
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
        <p className="section-label">Privacy policy</p>
        <h1>Your privacy matters.</h1>
        <p className="legal-intro">This policy explains how Radice Solutions handles information shared through this website and our services.</p>

        <section>
          <h2>Information we receive</h2>
          <p>When you contact us, we may receive your name, email address, phone number, and the project details you choose to send. We only ask for information needed to understand your request and respond to you.</p>
        </section>
        <section>
          <h2>How we use information</h2>
          <p>We use submitted information to communicate with you, prepare proposals, provide requested services, and improve our website and client experience. We do not sell your personal information.</p>
        </section>
        <section>
          <h2>Sharing and security</h2>
          <p>We keep your information confidential and share it only with trusted providers when necessary to operate our services or comply with the law. We take reasonable measures to protect information, but no online transmission can be guaranteed completely secure.</p>
        </section>
        <section>
          <h2>Contact us</h2>
          <p>If you have questions about this policy or want to update information you have shared, email <a href="mailto:radicesolution55@gmail.com">radicesolution55@gmail.com</a>.</p>
        </section>
        <p className="legal-updated">Last updated: October 2026</p>
      </article>
    </main>
  );
}
