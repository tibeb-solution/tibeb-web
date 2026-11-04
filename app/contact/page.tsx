import ThemeToggle from "../theme-toggle";

export default function ContactPage() {
  return (
    <main className="contact-page">
      <header className="contact-page-header">
        <a className="contact-page-brand" href="/" aria-label="Radice Solutions home">
          <img className="page-brand-logo" src="/radice-contact-logo.png?v=transparent-cutouts" alt="Radice Solutions" />
        </a>
        <div className="header-actions">
          <a className="back-home" href="/">&larr; Back to home</a>
          <ThemeToggle />
        </div>
      </header>

      <section className="contact-section" aria-labelledby="contact-title">
        <div className="contact-panel">
          <div className="contact-intro">
            <p className="section-label">Contact us</p>
            <h1 id="contact-title">Talk to our team.</h1>
            <p>Tell us about your idea, business challenge, or next digital project. We&apos;ll get back to you with a clear way forward.</p>
            <div className="contact-details">
              <a href="mailto:radicesolution55@gmail.com"><span aria-hidden="true">&#9993;</span>radicesolution55@gmail.com</a>
              <a href="tel:+251989992130"><span aria-hidden="true">&#9742;</span>+251989992130</a>
              <a href="tel:+251902643509"><span aria-hidden="true">&#9742;</span>+251902643509</a>
              <span><span aria-hidden="true">&#9678;</span>Addis Ababa, Ethiopia</span>
            </div>
          </div>
          <form className="contact-form" action="mailto:radicesolution55@gmail.com" method="post" encType="text/plain">
            <label>Full name<input name="name" type="text" placeholder="Enter your full name" required /></label>
            <label>Email address<input name="email" type="email" placeholder="Enter your email address" required /></label>
            <label>Phone number<input name="phone" type="tel" placeholder="Enter your phone number" /></label>
            <label>Message<textarea name="message" placeholder="Tell us about your project" rows={5} required /></label>
            <button type="submit">Send message <span aria-hidden="true">&rarr;</span></button>
          </form>
        </div>
      </section>
    </main>
  );
}
