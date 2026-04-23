const siteContent = {
  navigation: [
    { label: "Home", target: "home" },
    { label: "Tentang", target: "about" },
    { label: "Layanan", target: "services" },
    { label: "Portfolio", target: "portfolio" },
    { label: "Kontak", target: "contact" }
  ],
  hero: {
    highlights: [
      "Outsource Management",
      "Security Service",
      "Manage Service EDC & ATM",
      "CCTV & Operational Support"
    ],
    metrics: [
      { value: "2019", label: "Mulai menjadi mitra operasional perusahaan" },
      { value: "3 Pilar", label: "Profesional, handal, dan terpercaya" },
      { value: "Integrated", label: "Operasional, keamanan, dan teknis dalam satu partner" }
    ]
  },
  values: [
    {
      name: "Profesional",
      description:
        "Menjaga standar kerja, disiplin eksekusi, dan tanggung jawab di setiap layanan."
    },
    {
      name: "Handal",
      description:
        "Didukung tenaga ahli, sistem kerja terstruktur, dan teknologi yang relevan dengan kebutuhan klien."
    },
    {
      name: "Terpercaya",
      description:
        "Berpegang pada kejujuran, komitmen, dan hubungan kerja jangka panjang yang sehat."
    }
  ],
  services: [
    {
      number: "01",
      title: "Outsource Management",
      description:
        "Pengelolaan tenaga kerja operasional untuk mendukung ritme bisnis secara efisien dan profesional.",
      items: ["Cleaning Service", "Driver", "SPG/SPB", "Admin Support"]
    },
    {
      number: "02",
      title: "Security Service",
      description:
        "Penyediaan personel keamanan bersertifikat untuk menjaga aset, lingkungan kerja, dan ketertiban operasional.",
      items: [
        "Satpam bersertifikat",
        "Pengamanan aset dan lingkungan kerja",
        "Patroli dan kontrol akses",
        "Layanan keamanan responsif"
      ]
    },
    {
      number: "03",
      title: "Manage Service EDC & ATM",
      description:
        "Dukungan teknis dan maintenance berkala untuk mesin EDC dan ATM agar operasional transaksi tetap berjalan lancar.",
      items: [
        "Maintenance berkala",
        "Support teknis mesin",
        "Preventive checking",
        "Koordinasi kebutuhan teknis lapangan"
      ]
    },
    {
      number: "04",
      title: "CCTV & Sistem Keamanan",
      description:
        "Instalasi dan dukungan sistem keamanan teknis untuk memperkuat kontrol area dan pemantauan aset perusahaan.",
      items: [
        "CCTV",
        "Alarm & kontrol akses",
        "Pemetaan titik pengamanan",
        "Monitoring area operasional"
      ]
    },
    {
      number: "05",
      title: "Layanan Kebersihan & Operasional Lainnya",
      description:
        "Dukungan tambahan untuk kebutuhan kebersihan gedung dan operasional harian sesuai skala bisnis klien.",
      items: [
        "Kebersihan area kerja",
        "Support operasional gedung",
        "Penjadwalan personel",
        "Penyesuaian kebutuhan lapangan"
      ]
    }
  ],
  portfolio: [
    {
      type: "featured",
      category: "Cleaning Service",
      title: "Support kebersihan kantor dan area publik",
      description:
        "Penempatan personel cleaning service untuk menjaga kenyamanan area kerja, lobby, ruang meeting, dan titik lalu lintas tinggi.",
      tag: "Daily operation"
    },
    {
      type: "compact",
      category: "Maintenance Mesin",
      title: "Preventive maintenance mesin EDC",
      description:
        "Pemeriksaan berkala, tindak lanjut teknis, dan dukungan lapangan untuk menjaga performa perangkat transaksi.",
      tag: "EDC & ATM"
    },
    {
      type: "compact",
      category: "Security",
      title: "Pengamanan aset dan area operasional",
      description:
        "Pengelolaan personel keamanan bersertifikat untuk area kantor, gudang, dan titik akses dengan kebutuhan kontrol tinggi.",
      tag: "Certified guard"
    },
    {
      type: "wide",
      category: "Operational Support",
      title: "Outsource multi-role untuk ritme kerja harian",
      description:
        "Kombinasi admin support, driver, dan frontliner untuk membantu bisnis menjaga pelayanan tetap stabil di jam sibuk.",
      tag: "Flexible staffing"
    },
    {
      type: "compact",
      category: "System Security",
      title: "Peningkatan pengawasan dengan CCTV",
      description:
        "Penataan sistem kamera dan titik monitoring untuk membantu visibilitas operasional dan keamanan lingkungan kerja.",
      tag: "Monitoring"
    }
  ],
  contact: {
    email: "admin@harapanputraperdana.co.id",
    whatsappUrl:
      "https://wa.me/6281111111111?text=Halo%20PT.%20Harapan%20Putra%20Perdana,%20saya%20ingin%20konsultasi%20terkait%20layanan.",
    hours: "Senin - Jumat, 09.00 - 17.00 WIB",
    location: "Bekasi",
    topics: [
      "Outsource Management",
      "Security Service",
      "Manage Service EDC & ATM",
      "CCTV & Sistem Keamanan",
      "Layanan Kebersihan",
      "Layanan Lainnya"
    ]
  },
  chatbot: {
    greeting:
      "Halo! Selamat datang di PT. Harapan Putra Perdana \u{1F44B} Ada yang bisa kami bantu?",
    quickActions: [
      { key: "services", label: "Lihat layanan" },
      { key: "consultation", label: "Konsultasi" },
      { key: "admin", label: "Hubungi admin" }
    ]
  }
};

const serviceKeywords = ["layanan", "service", "jasa", "bantu", "support"];
const outsourceKeywords = ["outsource", "outsourcing", "cleaning", "driver", "spg", "spb", "admin"];
const securityKeywords = ["security", "satpam", "keamanan", "guard", "cctv", "pengamanan"];
const technicalKeywords = ["edc", "atm", "maintenance", "mesin", "teknis", "teknikal"];
const consultationKeywords = ["konsultasi", "proposal", "penawaran", "harga", "quotation", "sla", "kontrak"];
const contactKeywords = ["kontak", "hubungi", "admin", "whatsapp", "wa", "email"];
const locationKeywords = ["lokasi", "alamat", "bekasi", "jam", "waktu", "operasional"];

const containsKeyword = (value, keywords) => keywords.some((keyword) => value.includes(keyword));

const navLinks = document.getElementById("navLinks");
const mobileMenuLinks = document.getElementById("mobileMenuLinks");
const themeToggle = document.getElementById("themeToggle");
const preloader = document.getElementById("preloader");
const preloaderBar = document.getElementById("preloaderBar");
const appShell = document.getElementById("appShell");
const scrollProgressBar = document.getElementById("scrollProgressBar");
const heroMetrics = document.getElementById("heroMetrics");
const heroHighlights = document.getElementById("heroHighlights");
const valuesGrid = document.getElementById("valuesGrid");
const serviceTabs = document.getElementById("serviceTabs");
const serviceSpotlight = document.getElementById("serviceSpotlight");
const servicesGrid = document.getElementById("servicesGrid");
const portfolioSpotlight = document.getElementById("portfolioSpotlight");
const portfolioGrid = document.getElementById("portfolioGrid");
const needSelect = document.getElementById("needSelect");
const formStatus = document.getElementById("formStatus");
const contactForm = document.getElementById("contactForm");
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const chatbot = document.getElementById("chatbot");
const chatbotTrigger = document.getElementById("chatbotTrigger");
const chatbotPanel = document.getElementById("chatbotPanel");
const chatbotClose = document.getElementById("chatbotClose");
const chatbotMessages = document.getElementById("chatbotMessages");
const chatQuickActions = document.getElementById("chatQuickActions");
const chatbotForm = document.getElementById("chatbotForm");
const chatInput = document.getElementById("chatInput");
const backToTop = document.getElementById("backToTop");

const state = {
  messages: [],
  activeServiceIndex: 0,
  activePortfolioIndex: 0
};

function getStoredTheme() {
  try {
    return window.localStorage.getItem("hpp-theme");
  } catch (error) {
    return null;
  }
}

function setStoredTheme(theme) {
  try {
    window.localStorage.setItem("hpp-theme", theme);
  } catch (error) {
    return;
  }
}

function applyTheme(theme) {
  const root = document.documentElement;
  const body = document.body;
  const nextTheme = theme === "dark" ? "dark" : "light";

  root.classList.toggle("theme-dark", nextTheme === "dark");
  root.classList.toggle("theme-light", nextTheme === "light");
  root.dataset.theme = nextTheme;

  if (body) {
    body.classList.toggle("theme-dark", nextTheme === "dark");
    body.classList.toggle("theme-light", nextTheme === "light");
    body.dataset.theme = nextTheme;
  }

  if (themeToggle) {
    const label = themeToggle.querySelector(".theme-toggle__label");
    themeToggle.setAttribute("aria-pressed", String(nextTheme === "dark"));

    if (label) {
      label.textContent = nextTheme === "dark" ? "Light Mode" : "Dark Mode";
    }
  }

  setStoredTheme(nextTheme);
}

function initThemeToggle() {
  if (!themeToggle) {
    return;
  }

  const storedTheme = getStoredTheme();
  const initialTheme = storedTheme === "dark" ? "dark" : "light";
  applyTheme(initialTheme);

  themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.classList.contains("theme-dark") ? "light" : "dark";
    applyTheme(nextTheme);
  });
}

function initPreloader() {
  if (!preloader || !preloaderBar || !appShell) {
    document.body.classList.add("is-ready");
    document.body.classList.remove("is-loading");
    return;
  }

  const minDuration = 1650;
  const fadeDuration = 540;
  const hardStopDuration = 2600;
  const startTime = performance.now();
  let preloaderFinished = false;
  let finishTimerId = 0;
  let hardStopTimerId = 0;

  const finishPreloader = () => {
    if (preloaderFinished) {
      return;
    }

    preloaderFinished = true;
    window.clearTimeout(finishTimerId);
    window.clearTimeout(hardStopTimerId);
    preloaderBar.style.transform = "scaleX(1)";
    document.body.classList.add("is-ready");
    preloader.classList.add("is-fading");

    window.setTimeout(() => {
      preloader.hidden = true;
      document.body.classList.remove("is-loading");
    }, fadeDuration);
  };

  const scheduleFinish = () => {
    if (preloaderFinished) {
      return;
    }

    const elapsed = performance.now() - startTime;
    const remaining = Math.max(minDuration - elapsed, 0);
    window.clearTimeout(finishTimerId);
    finishTimerId = window.setTimeout(finishPreloader, remaining);
  };

  window.requestAnimationFrame(() => {
    preloaderBar.style.transform = "scaleX(1)";
  });

  hardStopTimerId = window.setTimeout(finishPreloader, hardStopDuration);

  if (document.readyState === "complete") {
    scheduleFinish();
  } else {
    window.addEventListener("load", scheduleFinish, { once: true });
  }
}

function renderLinks(container, className, includeChatLink) {
  siteContent.navigation.forEach((item) => {
    const link = document.createElement("a");
    link.className = className;
    link.href = `#${item.target}`;
    link.dataset.target = item.target;
    link.textContent = item.label;
    container.appendChild(link);
  });

  if (includeChatLink) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.textContent = "Chat Sekarang";
    button.addEventListener("click", () => {
      closeMobileMenu();
      openChatbot();
    });
    container.appendChild(button);
  }
}

function setActiveNavigation(target) {
  document.querySelectorAll("[data-target]").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.target === target);
  });
}

function renderHero() {
  if (heroMetrics) {
    siteContent.hero.metrics.forEach((metric) => {
      const card = document.createElement("article");
      card.className = "metric-card";
      card.innerHTML = `<strong>${metric.value}</strong><span>${metric.label}</span>`;
      heroMetrics.appendChild(card);
    });
  }

  if (heroHighlights) {
    siteContent.hero.highlights.forEach((item) => {
      const chip = document.createElement("span");
      chip.textContent = item;
      heroHighlights.appendChild(chip);
    });
  }
}

function renderValues() {
  siteContent.values.forEach((value) => {
    const card = document.createElement("article");
    card.className = "value-card";
    card.innerHTML = `<span class="value-card__index">${value.name}</span><p>${value.description}</p>`;
    valuesGrid.appendChild(card);
  });
}

function renderServiceTabs() {
  serviceTabs.replaceChildren();

  siteContent.services.forEach((service, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `service-tab${index === state.activeServiceIndex ? " is-active" : ""}`;
    button.textContent = service.title;
    button.addEventListener("click", () => {
      setActiveService(index);
    });
    serviceTabs.appendChild(button);
  });
}

function renderServiceSpotlight() {
  const service = siteContent.services[state.activeServiceIndex];

  serviceSpotlight.innerHTML = `
    <div class="service-spotlight__panel">
      <span class="service-spotlight__eyebrow">Service Focus ${service.number}</span>
      <h3>${service.title}</h3>
      <p>${service.description}</p>
      <ul class="service-spotlight__items">
        ${service.items.map((item) => `<li>${item}</li>`).join("")}
      </ul>
      <div class="service-spotlight__actions">
        <a class="button button--primary" href="#contact">Minta Penawaran</a>
        <button type="button" class="button button--ghost" data-service-action="chat">
          Diskusi Cepat
        </button>
      </div>
    </div>
    <div class="service-spotlight__meta">
      <div class="service-spotlight__meta-card">
        <strong>Cakupan</strong>
        <span>${service.items.length} fokus kerja yang bisa disesuaikan dengan kebutuhan operasional klien.</span>
      </div>
      <div class="service-spotlight__meta-card">
        <strong>Respons</strong>
        <span>Koordinasi cepat, briefing jelas, dan penyesuaian lapangan yang terstruktur.</span>
      </div>
      <div class="service-spotlight__meta-card">
        <strong>Output</strong>
        <span>Layanan yang lebih rapi, stabil, dan mudah dipantau untuk operasional harian.</span>
      </div>
    </div>
  `;

  const chatButton = serviceSpotlight.querySelector('[data-service-action="chat"]');
  if (chatButton) {
    chatButton.addEventListener("click", openChatbot);
  }
}

function renderServices() {
  servicesGrid.replaceChildren();

  siteContent.services.forEach((service) => {
    const index = siteContent.services.indexOf(service);
    const card = document.createElement("button");
    card.type = "button";
    card.className = `service-card${index === state.activeServiceIndex ? " is-active" : ""}`;
    card.dataset.serviceIndex = String(index);

    const items = service.items.map((item) => `<li>${item}</li>`).join("");
    card.innerHTML = `
      <div class="service-card__top">
        <span class="service-card__number">${service.number}</span>
        <h3>${service.title}</h3>
      </div>
      <p class="service-card__description">${service.description}</p>
      <ul class="service-card__list">${items}</ul>
    `;

    card.addEventListener("click", () => {
      setActiveService(index);
    });

    servicesGrid.appendChild(card);
  });
}

function setActiveService(index) {
  state.activeServiceIndex = index;

  document.querySelectorAll(".service-card").forEach((card, cardIndex) => {
    card.classList.toggle("is-active", cardIndex === index);
  });

  document.querySelectorAll(".service-tab").forEach((tab, tabIndex) => {
    tab.classList.toggle("is-active", tabIndex === index);
  });

  renderServiceSpotlight();
}

function renderPortfolioSpotlight() {
  const project = siteContent.portfolio[state.activePortfolioIndex];

  portfolioSpotlight.innerHTML = `
    <div class="portfolio-spotlight__panel">
      <span class="portfolio-spotlight__eyebrow">Project Spotlight</span>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="service-spotlight__actions">
        <a class="button button--primary" href="#contact">Bahas Kebutuhan Serupa</a>
        <button type="button" class="button button--ghost" data-portfolio-action="chat">
          Chat Sekarang
        </button>
      </div>
    </div>
    <div class="portfolio-spotlight__summary">
      <span class="portfolio-spotlight__eyebrow">Operational Context</span>
      <p>Contoh implementasi ini merepresentasikan cara PT. Harapan Putra Perdana bekerja di lapangan: cepat adaptif dan tetap terstruktur.</p>
      <div class="portfolio-spotlight__summary-grid">
        <div>
          <strong>Kategori</strong>
          <span>${project.category}</span>
        </div>
        <div>
          <strong>Fokus</strong>
          <span>${project.tag}</span>
        </div>
        <div>
          <strong>Pendekatan</strong>
          <span>Penyesuaian kebutuhan lapangan dan tindak lanjut operasional yang konsisten.</span>
        </div>
      </div>
    </div>
  `;

  const chatButton = portfolioSpotlight.querySelector('[data-portfolio-action="chat"]');
  if (chatButton) {
    chatButton.addEventListener("click", openChatbot);
  }
}

function renderPortfolio() {
  portfolioGrid.replaceChildren();

  siteContent.portfolio.forEach((item, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `portfolio-card portfolio-card--${item.type}${index === state.activePortfolioIndex ? " is-active" : ""}`;
    card.dataset.portfolioIndex = String(index);
    card.innerHTML = `
      <div class="portfolio-card__visual">
        <span>${item.category}</span>
        <strong>${item.tag}</strong>
      </div>
      <div class="portfolio-card__body">
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <span class="portfolio-card__hint">Preview detail</span>
      </div>
    `;
    card.addEventListener("click", () => {
      setActivePortfolio(index);
    });
    portfolioGrid.appendChild(card);
  });
}

function setActivePortfolio(index) {
  state.activePortfolioIndex = index;

  document.querySelectorAll(".portfolio-card").forEach((card, cardIndex) => {
    card.classList.toggle("is-active", cardIndex === index);
  });

  renderPortfolioSpotlight();
}

function renderNeedOptions() {
  siteContent.contact.topics.forEach((topic) => {
    const option = document.createElement("option");
    option.value = topic;
    option.textContent = topic;
    needSelect.appendChild(option);
  });
}

function buildMailto(formData) {
  const subject = `Kebutuhan ${formData.need} - ${formData.name}`;
  const body = [
    `Nama: ${formData.name}`,
    `Email: ${formData.email}`,
    `Kebutuhan: ${formData.need}`,
    "",
    "Pesan:",
    formData.message
  ].join("\n");

  return `mailto:${siteContent.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function toggleMobileMenu(forceOpen) {
  const nextState = typeof forceOpen === "boolean" ? forceOpen : mobileMenu.hidden;
  mobileMenu.hidden = !nextState;
  menuToggle.setAttribute("aria-expanded", String(nextState));
}

function closeMobileMenu() {
  toggleMobileMenu(false);
}

function scrollToSection(target) {
  const section = document.getElementById(target);
  if (section) {
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function updateScrollProgress() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;

  scrollProgressBar.style.width = `${Math.min(progress, 100)}%`;
  backToTop.hidden = window.scrollY < 520;
}

function initScrollInteractions() {
  updateScrollProgress();

  window.addEventListener(
    "scroll",
    () => {
      updateScrollProgress();
    },
    { passive: true }
  );

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initSectionObserver() {
  const sections = siteContent.navigation
    .map((item) => document.getElementById(item.target))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNavigation(entry.target.id);
        }
      });
    },
    {
      rootMargin: "-25% 0px -55% 0px",
      threshold: 0.15
    }
  );

  sections.forEach((section) => observer.observe(section));
  setActiveNavigation("home");
}

function initRevealAnimations() {
  const revealTargets = document.querySelectorAll(
    ".hero-copy, .hero-panel, .section-intro, .about-story, .about-side, .value-card, .service-explorer, .service-card, .portfolio-spotlight, .portfolio-card, .contact-panel, .contact-form, .footer-grid"
  );

  revealTargets.forEach((element, index) => {
    element.classList.add("reveal");
    element.style.setProperty("--reveal-delay", `${(index % 6) * 70}ms`);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -8% 0px"
    }
  );

  revealTargets.forEach((target) => observer.observe(target));
}

function createChatMessage(sender, text, actions = []) {
  return { sender, text, actions };
}

function renderMessage(message) {
  const wrapper = document.createElement("div");
  wrapper.className = `chatbot-message chatbot-message--${message.sender}`;

  const text = document.createElement("p");
  text.textContent = message.text;
  wrapper.appendChild(text);

  if (message.actions && message.actions.length) {
    const actions = document.createElement("div");
    actions.className = "chatbot-actions";

    message.actions.forEach((action) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "chatbot-chip";
      button.textContent = action.label;
      button.addEventListener("click", () => {
        if (action.type === "scroll") {
          scrollToSection(action.target);
          openChatbot();
          return;
        }

        window.open(action.href, "_blank", "noopener,noreferrer");
      });
      actions.appendChild(button);
    });

    wrapper.appendChild(actions);
  }

  chatbotMessages.appendChild(wrapper);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function pushMessage(message) {
  state.messages.push(message);
  renderMessage(message);
}

function getQuickReply(key) {
  if (key === "services") {
    return {
      text: `Kami memiliki layanan utama ${siteContent.services
        .slice(0, 3)
        .map((service) => service.title)
        .join(", ")}. Kami juga menangani CCTV dan layanan operasional lainnya.`,
      actions: [
        { label: "Buka layanan", type: "scroll", target: "services" },
        { label: "Konsultasi", type: "scroll", target: "contact" }
      ]
    };
  }

  if (key === "consultation") {
    return {
      text:
        "Silakan jelaskan kebutuhan perusahaan Anda secara singkat. Jika butuh pembahasan teknis atau penawaran, tim kami akan lanjutkan melalui form atau admin.",
      actions: [
        { label: "Isi form", type: "scroll", target: "contact" },
        { label: "Email admin", type: "link", href: `mailto:${siteContent.contact.email}` }
      ]
    };
  }

  return {
    text: `Admin kami siap membantu pada ${siteContent.contact.hours}. Anda dapat lanjut melalui form kontak atau email ${siteContent.contact.email}.`,
    actions: [
      { label: "Form kontak", type: "scroll", target: "contact" },
      { label: "WhatsApp", type: "link", href: siteContent.contact.whatsappUrl }
    ]
  };
}

function getBotReply(message) {
  const input = message.toLowerCase().trim();

  if (!input) {
    return {
      text: "Silakan tuliskan kebutuhan Anda. Kami akan jawab dengan singkat dan langsung ke inti."
    };
  }

  if (containsKeyword(input, serviceKeywords)) {
    return getQuickReply("services");
  }

  if (containsKeyword(input, outsourceKeywords)) {
    return {
      text:
        "Untuk outsource management, kami menyediakan cleaning service, driver, SPG/SPB, dan admin support dengan pengelolaan kerja yang terstruktur.",
      actions: [
        { label: "Lihat detail layanan", type: "scroll", target: "services" },
        { label: "Ajukan kebutuhan", type: "scroll", target: "contact" }
      ]
    };
  }

  if (containsKeyword(input, securityKeywords)) {
    return {
      text:
        "Kami menyediakan security service dengan personel bersertifikat untuk pengamanan aset, lingkungan kerja, patroli, kontrol akses, dan dukungan CCTV.",
      actions: [
        { label: "Lihat security service", type: "scroll", target: "services" },
        { label: "Hubungi admin", type: "link", href: siteContent.contact.whatsappUrl }
      ]
    };
  }

  if (containsKeyword(input, technicalKeywords)) {
    return {
      text:
        "Tim kami menangani maintenance berkala serta support teknis mesin EDC dan ATM agar operasional transaksi tetap stabil dan responsif.",
      actions: [
        { label: "Lihat technical service", type: "scroll", target: "services" },
        { label: "Konsultasi teknis", type: "scroll", target: "contact" }
      ]
    };
  }

  if (containsKeyword(input, consultationKeywords)) {
    return getQuickReply("consultation");
  }

  if (containsKeyword(input, contactKeywords)) {
    return getQuickReply("admin");
  }

  if (containsKeyword(input, locationKeywords)) {
    return {
      text: `Kantor kami berada di ${siteContent.contact.location}. Jam kerja ${siteContent.contact.hours}. Anda juga bisa kirim kebutuhan ke ${siteContent.contact.email}.`,
      actions: [
        { label: "Buka kontak", type: "scroll", target: "contact" },
        { label: "Email admin", type: "link", href: `mailto:${siteContent.contact.email}` }
      ]
    };
  }

  return {
    text:
      "Untuk pertanyaan yang lebih spesifik, tim admin kami akan bantu lebih lanjut. Silakan lanjut ke form kontak atau hubungi admin agar kebutuhan Anda bisa kami tindak lanjuti dengan tepat.",
    actions: [
      { label: "Form kontak", type: "scroll", target: "contact" },
      { label: "WhatsApp", type: "link", href: siteContent.contact.whatsappUrl }
    ]
  };
}

function submitChatPrompt(text, reply) {
  pushMessage(createChatMessage("user", text));

  window.setTimeout(() => {
    pushMessage(createChatMessage("assistant", reply.text, reply.actions || []));
  }, 220);
}

function openChatbot() {
  closeMobileMenu();
  chatbotPanel.hidden = false;
  chatbotTrigger.hidden = true;
  window.setTimeout(() => {
    chatInput.focus();
  }, 10);
}

function closeChatbot() {
  chatbotPanel.hidden = true;
  chatbotTrigger.hidden = false;
}

function renderChatQuickActions() {
  siteContent.chatbot.quickActions.forEach((action) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chatbot-chip";
    button.textContent = action.label;
    button.addEventListener("click", () => {
      submitChatPrompt(action.label, getQuickReply(action.key));
    });
    chatQuickActions.appendChild(button);
  });
}

function initChatbot() {
  chatbot.hidden = false;
  chatbotTrigger.hidden = false;
  chatbotPanel.hidden = true;

  pushMessage(createChatMessage("assistant", siteContent.chatbot.greeting));
  renderChatQuickActions();

  chatbotTrigger.addEventListener("click", openChatbot);
  chatbotClose.addEventListener("click", closeChatbot);

  chatbotForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const value = chatInput.value.trim();
    if (!value) {
      return;
    }

    submitChatPrompt(value, getBotReply(value));
    chatInput.value = "";
  });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const playChatbotNudge = () => {
    if (document.body.classList.contains("is-loading")) {
      return;
    }

    if (chatbotTrigger.hidden || !chatbotPanel.hidden) {
      return;
    }

    chatbot.classList.remove("is-nudging");
    void chatbot.offsetWidth;
    chatbot.classList.add("is-nudging");

    window.setTimeout(() => {
      chatbot.classList.remove("is-nudging");
    }, 700);
  };

  window.setTimeout(playChatbotNudge, 2200);
  window.setInterval(playChatbotNudge, 5000);
}

function initEvents() {
  menuToggle.addEventListener("click", () => {
    toggleMobileMenu();
  });

  document.querySelectorAll("#mobileMenu a, .desktop-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      closeMobileMenu();
      if (link.dataset.target) {
        setActiveNavigation(link.dataset.target);
      }
    });
  });

  document.querySelectorAll("[data-open-chat]").forEach((button) => {
    button.addEventListener("click", openChatbot);
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      need: String(formData.get("need") || "").trim(),
      message: String(formData.get("message") || "").trim()
    };

    window.location.href = buildMailto(payload);
    formStatus.textContent = "Form Anda siap dikirim melalui email perusahaan.";
  });
}

function initPage() {
  initThemeToggle();
  initPreloader();
  renderLinks(navLinks, "nav-link", false);
  renderLinks(mobileMenuLinks, "mobile-menu__link", true);
  renderHero();
  renderValues();
  renderServiceTabs();
  renderServiceSpotlight();
  renderServices();
  renderPortfolioSpotlight();
  renderPortfolio();
  renderNeedOptions();
  initEvents();
  initScrollInteractions();
  initSectionObserver();
  initChatbot();
  initRevealAnimations();
}

initPage();
