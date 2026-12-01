import ThemeToggle from "./theme-toggle";

export default function SiteMenu() {
  return (
    <>
      <details className="mobile-nav-menu">
        <summary aria-label="Open navigation menu">
          <span className="menu-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="sr-only">Menu</span>
        </summary>
        <div className="mobile-nav-dropdown">
          <a href="/">Home</a>
          <a href="/#about">About</a>
          <a href="/#services">Services</a>
          <a href="/work/software">Software Development</a>
          <a href="/work/social-media">Social Media</a>
          <a href="/founders">Founders</a>
          <a className="mobile-contact-link" href="/contact">Contact Us <span aria-hidden="true">&rarr;</span></a>
        </div>
      </details>
      <ThemeToggle />
    </>
  );
}
