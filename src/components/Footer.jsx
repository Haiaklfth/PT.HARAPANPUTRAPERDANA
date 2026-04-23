function Footer({ companyName, navigation, footerText, contact, onNavigate, onChatClick }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-copy">
          <span className="section-label">{companyName}</span>
          <p>{footerText}</p>
        </div>

        <div className="footer-links">
          {navigation.map((item) => (
            <button key={item.target} type="button" className="footer-link" onClick={() => onNavigate(item.target)}>
              {item.label}
            </button>
          ))}
          <button type="button" className="footer-link" onClick={onChatClick}>
            Chat Sekarang
          </button>
        </div>

        <div className="footer-contact">
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <p>{contact.location}</p>
          <small>{contact.hours}</small>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
