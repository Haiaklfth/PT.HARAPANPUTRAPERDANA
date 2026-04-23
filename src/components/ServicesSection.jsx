import SectionIntro from "./SectionIntro";

function ServicesSection({ intro, services }) {
  return (
    <section className="section" id="services">
      <div className="container">
        <SectionIntro
          label="Layanan"
          title="Layanan inti yang membantu perusahaan menjaga performa operasional."
          description={intro}
        />

        <div className="services-grid">
          {services.map((service) => (
            <article key={service.number} className="service-card">
              <div className="service-card__top">
                <span className="service-card__number">{service.number}</span>
                <h3>{service.title}</h3>
              </div>
              <p className="service-card__description">{service.description}</p>
              <ul className="service-card__list">
                {service.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
