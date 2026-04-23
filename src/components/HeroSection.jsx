function HeroSection({ companyName, hero, onContactClick, onChatClick }) {
  return (
    <section className="hero-section section" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="hero-eyebrow">{hero.eyebrow}</span>
          <h1>{hero.title}</h1>
          <p className="hero-description">{hero.description}</p>

          <div className="hero-actions">
            <button type="button" className="button button--primary button--large" onClick={onContactClick}>
              {hero.primaryCta}
            </button>
            <button type="button" className="button button--secondary button--large" onClick={onChatClick}>
              {hero.secondaryCta}
            </button>
          </div>

          <div className="hero-ribbon">
            <span>Profesional</span>
            <span>Handal</span>
            <span>Terpercaya</span>
          </div>
        </div>

        <div className="hero-panel">
          <div className="hero-panel__lead">
            <p className="hero-panel__label">{companyName}</p>
            <h3>Integrated Operational Services</h3>
            <p>
              Outsourcing, keamanan, maintenance teknis, dan dukungan operasional dalam satu alur kerja yang
              jelas.
            </p>
          </div>

          <div className="hero-panel__metrics">
            {hero.metrics.map((metric) => (
              <article key={metric.value} className="metric-card">
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </article>
            ))}
          </div>

          <div className="hero-panel__highlights">
            {hero.highlights.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
