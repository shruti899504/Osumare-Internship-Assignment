import { useState } from 'react';

const services = [
  { number: '01', title: 'Search Engine Optimization', description: 'Build a stronger search presence and connect with customers who are looking for your services.' },
  { number: '02', title: 'Paid Media', description: 'Reach the right audience with thoughtful campaigns, clear measurement and continuous improvement.' },
  { number: '03', title: 'Website Experience', description: 'Turn visits into meaningful actions with useful content and a friction-free experience.' }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Osumare home">
          <span className="brand-mark">O</span>
          <span className="brand-name">osumare</span>
        </a>

        <div className="header-actions">
          <button className={`menu-toggle ${menuOpen ? 'is-open' : ''}`} onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen} aria-label="Toggle navigation">
            <span></span><span></span><span></span>
          </button>
          <a className="header-cta" href="#contact">Let's talk</a>
        </div>

        {menuOpen && (
          <nav className="navigation" aria-label="Main navigation">
            <a href="#approach" onClick={closeMenu}>About us</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </nav>
        )}
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">DIGITAL GROWTH PARTNERS</p>
            <h1>Make your next<br /><span>move matter.</span></h1>
            <p className="hero-copy">We bring strategy, creativity and technology together to<br className="desktop-break" /> help ambitious businesses grow with confidence.</p>
            <div className="hero-actions">
              <a className="button" href="#contact">Let's talk <span aria-hidden="true">↗</span></a>
              <a className="text-link" href="#services">Explore what we do <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </section>

        <section className="intro section-wrap" id="approach">
          <p className="eyebrow">A CLEARER WAY FORWARD</p>
          <div className="intro-grid">
            <h2>Good work starts<br />with <span>good thinking.</span></h2>
            <p>Every business has a different next chapter. We take time to understand yours, find the opportunity and build a practical plan to get there.</p>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="section-wrap">
            <div className="section-heading">
              <div><p className="eyebrow">WHAT WE DO</p><h2>Built around your<br /><span>business goals.</span></h2></div>
              <p>From the first insight to the final detail, we focus on work that makes a measurable difference.</p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.number}>
                  <span className="service-number">{service.number}</span>
                  <div className="service-arrow" aria-hidden="true">↗</div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div><p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2>Let's make<br /><span>it happen.</span></h2></div>
          <a className="button button-light" href="mailto:hello@osumare.com">Get in touch <span aria-hidden="true">↗</span></a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">O</span><span className="brand-name">osumare</span></a>
        <p>Digital thinking. Meaningful growth.</p>
        <span>© {new Date().getFullYear()} Osumare Marketing Solutions</span>
      </footer>
    </>
  );
}

export default App;
