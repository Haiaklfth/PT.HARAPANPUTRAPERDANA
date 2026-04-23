import { useEffect, useState } from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import PortfolioSection from "./components/PortfolioSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import { siteContent } from "./data/siteContent";

function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const readStoredTheme = () => {
      try {
        return window.localStorage.getItem("hpp-theme");
      } catch (error) {
        return null;
      }
    };

    const applyTheme = (theme) => {
      const nextTheme = theme === "dark" ? "dark" : "light";

      root.classList.toggle("theme-dark", nextTheme === "dark");
      root.classList.toggle("theme-light", nextTheme === "light");
      body.classList.toggle("theme-dark", nextTheme === "dark");
      body.classList.toggle("theme-light", nextTheme === "light");
      root.dataset.theme = nextTheme;
    };

    const syncTheme = () => {
      const storedTheme = readStoredTheme();
      const nextTheme = storedTheme === "dark" || (!storedTheme && mediaQuery.matches) ? "dark" : "light";
      applyTheme(nextTheme);
    };

    syncTheme();

    const handleMediaChange = () => {
      if (!readStoredTheme()) {
        syncTheme();
      }
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleMediaChange);
    } else {
      mediaQuery.addListener(handleMediaChange);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handleMediaChange);
      } else {
        mediaQuery.removeListener(handleMediaChange);
      }
    };
  }, []);

  const handleNavigate = (target) => {
    document.getElementById(target)?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  const openChatbot = () => {
    setIsChatOpen(true);
  };

  return (
    <div className="app-shell">
      <Header
        companyName={siteContent.companyName}
        shortName={siteContent.shortName}
        navigation={siteContent.navigation}
        onNavigate={handleNavigate}
        onContactClick={() => handleNavigate("contact")}
        onChatClick={openChatbot}
      />

      <main>
        <HeroSection
          companyName={siteContent.companyName}
          hero={siteContent.hero}
          onContactClick={() => handleNavigate("contact")}
          onChatClick={openChatbot}
        />
        <AboutSection about={siteContent.about} values={siteContent.values} />
        <ServicesSection
          intro={siteContent.servicesIntro}
          services={siteContent.services}
        />
        <PortfolioSection portfolio={siteContent.portfolio} />
        <ContactSection contact={siteContent.contact} />
      </main>

      <Footer
        companyName={siteContent.companyName}
        navigation={siteContent.navigation}
        footerText={siteContent.footer}
        contact={siteContent.contact}
        onNavigate={handleNavigate}
        onChatClick={openChatbot}
      />

      <Chatbot
        isOpen={isChatOpen}
        onToggle={() => setIsChatOpen((current) => !current)}
        onOpen={openChatbot}
        onNavigate={handleNavigate}
        chatbot={siteContent.chatbot}
        services={siteContent.services}
        contact={siteContent.contact}
      />
    </div>
  );
}

export default App;
