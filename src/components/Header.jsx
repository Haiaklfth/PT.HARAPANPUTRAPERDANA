import { useState } from "react";

function Header({
  companyName,
  shortName,
  navigation,
  onNavigate,
  onContactClick,
  onChatClick
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavigate = (target) => {
    onNavigate(target);
    setIsMenuOpen(false);
  };

  const handleContactClick = () => {
    setIsMenuOpen(false);
    onContactClick();
  };

  const handleChatClick = () => {
    setIsMenuOpen(false);
    onChatClick();
  };

  return (
    <header className="site-header">
      <div className="container nav-shell">
        <button
          className="brand"
          type="button"
          onClick={() => handleNavigate("home")}
          aria-label={companyName}
        >
          <span className="brand-mark">{shortName}</span>
          <span className="brand-copy">
            <strong>{companyName}</strong>
            <small>Operational solutions partner</small>
          </span>
        </button>

        <nav className="desktop-nav" aria-label="Navigasi utama">
          {navigation.map((item) => (
            <button
              key={item.target}
              type="button"
              className="nav-link"
              onClick={() => handleNavigate(item.target)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="desktop-actions">
          <button type="button" className="button button--ghost" onClick={handleChatClick}>
            Chat Sekarang
          </button>
          <button type="button" className="button button--primary" onClick={handleContactClick}>
            Hubungi Kami
          </button>
        </div>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setIsMenuOpen((current) => !current)}
          aria-expanded={isMenuOpen}
          aria-label="Buka menu"
        >
          <span />
          <span />
        </button>
      </div>

      {isMenuOpen ? (
        <div className="mobile-menu">
          <div className="container mobile-menu__inner">
            {navigation.map((item) => (
              <button
                key={item.target}
                type="button"
                className="mobile-menu__link"
                onClick={() => handleNavigate(item.target)}
              >
                {item.label}
              </button>
            ))}
            <button type="button" className="button button--ghost" onClick={handleChatClick}>
              Chat Sekarang
            </button>
            <button type="button" className="button button--primary" onClick={handleContactClick}>
              Hubungi Kami
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}

export default Header;
