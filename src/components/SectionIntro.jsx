function SectionIntro({ label, title, description, align = "left" }) {
  return (
    <div className={`section-intro section-intro--${align}`}>
      <span className="section-label">{label}</span>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

export default SectionIntro;
