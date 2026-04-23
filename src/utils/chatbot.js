const serviceKeywords = [
  "layanan",
  "service",
  "jasa",
  "bantu",
  "support"
];

const outsourceKeywords = [
  "outsource",
  "outsourcing",
  "cleaning",
  "driver",
  "spg",
  "spb",
  "admin"
];

const securityKeywords = [
  "security",
  "satpam",
  "keamanan",
  "guard",
  "cctv",
  "pengamanan"
];

const technicalKeywords = [
  "edc",
  "atm",
  "maintenance",
  "mesin",
  "teknis",
  "teknikal"
];

const consultationKeywords = [
  "konsultasi",
  "proposal",
  "penawaran",
  "harga",
  "quotation",
  "sla",
  "kontrak"
];

const contactKeywords = [
  "kontak",
  "hubungi",
  "admin",
  "whatsapp",
  "wa",
  "email"
];

const locationKeywords = [
  "lokasi",
  "alamat",
  "bekasi",
  "jam",
  "waktu",
  "operasional"
];

const containsKeyword = (value, keywords) =>
  keywords.some((keyword) => value.includes(keyword));

export const getQuickReply = (key, services, contact) => {
  if (key === "services") {
    return {
      text: `Kami memiliki layanan utama ${services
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
        { label: "Email admin", type: "link", href: `mailto:${contact.email}` }
      ]
    };
  }

  return {
    text: `Admin kami siap membantu pada ${contact.hours}. Anda dapat lanjut melalui form kontak atau email ${contact.email}.`,
    actions: [
      { label: "Form kontak", type: "scroll", target: "contact" },
      { label: "WhatsApp", type: "link", href: contact.whatsappUrl }
    ]
  };
};

export const getBotReply = (message, services, contact) => {
  const input = message.toLowerCase().trim();

  if (!input) {
    return {
      text: "Silakan tuliskan kebutuhan Anda. Kami akan jawab dengan singkat dan langsung ke inti."
    };
  }

  if (containsKeyword(input, serviceKeywords)) {
    return getQuickReply("services", services, contact);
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
        { label: "Hubungi admin", type: "link", href: contact.whatsappUrl }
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
    return getQuickReply("consultation", services, contact);
  }

  if (containsKeyword(input, contactKeywords)) {
    return getQuickReply("admin", services, contact);
  }

  if (containsKeyword(input, locationKeywords)) {
    return {
      text: `Kantor kami berada di ${contact.location}. Jam kerja ${contact.hours}. Anda juga bisa kirim kebutuhan ke ${contact.email}.`,
      actions: [
        { label: "Buka kontak", type: "scroll", target: "contact" },
        { label: "Email admin", type: "link", href: `mailto:${contact.email}` }
      ]
    };
  }

  return {
    text:
      "Untuk pertanyaan yang lebih spesifik, tim admin kami akan bantu lebih lanjut. Silakan lanjut ke form kontak atau hubungi admin agar kebutuhan Anda bisa kami tindak lanjuti dengan tepat.",
    actions: [
      { label: "Form kontak", type: "scroll", target: "contact" },
      { label: "WhatsApp", type: "link", href: contact.whatsappUrl }
    ]
  };
};
