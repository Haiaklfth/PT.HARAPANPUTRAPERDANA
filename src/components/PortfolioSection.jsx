import SectionIntro from "./SectionIntro";

function PortfolioSection({ portfolio }) {
  return (
    <section className="section section--muted" id="portfolio">
      <div className="container">
        <SectionIntro
          label={portfolio.label}
          title={portfolio.title}
          description={portfolio.description}
        />

        <div className="portfolio-grid">
          {portfolio.items.map((item) => (
            <article key={item.title} className={`portfolio-card portfolio-card--${item.type}`}>
              <div className="portfolio-card__visual">
                <span>{item.category}</span>
                <strong>{item.tag}</strong>
              </div>
              <div className="portfolio-card__body">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PortfolioSection;
