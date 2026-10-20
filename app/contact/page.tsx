function TibebLogo() {
  return (
    <svg className="contact-logo" viewBox="0 0 80 90" role="img" aria-label="Tibeb Solutions logo">
      <path d="M16 38a26 26 0 0 1 47-12" />
      <path d="M61 19l3 12-11-5" />
      <path className="logo-gear" d="M36 23v-5m0 33v-5m-15-11h-5m35 0h-5m-4-11 4-4m-23 27-4 4m0-31 4 4m23 23 4 4" />
      <circle className="logo-gear" cx="36" cy="34" r="10" />
      <path d="M19 47h35c0 12-6 16-10 20v9H29v-9c-4-4-10-8-10-20Z" />
      <path d="M29 76h15m-13 6h11m-8-35v15m0 0h5m-5 0v-15" />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <main className="contact-page">
      <header className="contact-page-header">
        <a className="contact-page-brand" href="/" aria-label="Tibeb Solutions home">
          <TibebLogo />
          Tibeb Solutions
        </a>
        <a className="back-home" href="/">&larr; Back to home</a>
      </header>

      <section className="contact-section" aria-labelledby="contact-title">
        <div className="contact-panel">
          <div className="contact-intro">
            <p className="section-label">Contact us</p>
            <h1 id="contact-title">Talk to our team.</h1>
            <p>Tell us about your idea, business challenge, or next digital project. We&apos;ll get back to you with a clear way forward.</p>
            <div className="contact-details">
              <a href="mailto:tibebsolution55@gmail.com"><span aria-hidden="true">&#9993;</span>tibebsolution55@gmail.com</a>
              <a href="tel:+251989992130"><span aria-hidden="true">&#9742;</span>+251989992130</a>
              <a href="tel:+251902643509"><span aria-hidden="true">&#9742;</span>+251902643509</a>
              <span><span aria-hidden="true">&#9678;</span>Addis Ababa, Ethiopia</span>
            </div>
          </div>
          <form className="contact-form" action="mailto:tibebsolution55@gmail.com" method="post" encType="text/plain">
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
