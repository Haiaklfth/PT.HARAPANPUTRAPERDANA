import SectionIntro from "./SectionIntro";

function AboutSection({ about, values }) {
  return (
    <section className="section section--muted" id="about">
      <div className="container">
        <SectionIntro label={about.label} title={about.title} />

        <div className="about-grid">
          <div className="about-story">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <div className="about-points">
              {about.pillars.map((item) => (
                <div key={item} className="about-point">
                  <span />
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="about-side">
            <article className="vision-card">
              <span className="section-label">Visi</span>
              <p>{about.vision}</p>
            </article>
            <article className="vision-card">
              <span className="section-label">Misi</span>
              <p>{about.mission}</p>
            </article>
          </div>
        </div>

        <div className="values-grid">
          {values.map((value) => (
            <article key={value.name} className="value-card">
              <span className="value-card__index">{value.name}</span>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
