import { useState } from "react";
import SectionIntro from "./SectionIntro";

const buildMailto = (contact, form) => {
  const subject = `Kebutuhan ${form.need} - ${form.name}`;
  const body = [
    `Nama: ${form.name}`,
    `Email: ${form.email}`,
    `Kebutuhan: ${form.need}`,
    "",
    "Pesan:",
    form.message
  ].join("\n");

  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

function ContactSection({ contact }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    need: contact.topics[0],
    message: ""
  });
  const [status, setStatus] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    window.location.href = buildMailto(contact, form);
    setStatus("Form Anda siap dikirim melalui email perusahaan.");
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionIntro
          label={contact.label}
          title={contact.title}
          description={contact.description}
        />

        <div className="contact-grid">
          <div className="contact-panel">
            <div className="contact-card">
              <span className="section-label">Email</span>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </div>
            <div className="contact-card">
              <span className="section-label">Lokasi</span>
              <p>{contact.location}</p>
              <small>{contact.address}</small>
            </div>
            <div className="contact-card">
              <span className="section-label">Jam Kerja</span>
              <p>{contact.hours}</p>
              <a href={contact.whatsappUrl} target="_blank" rel="noreferrer">
                {contact.whatsappLabel}
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Nama
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Nama lengkap"
                required
              />
            </label>

            <label>
              Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="nama@perusahaan.com"
                required
              />
            </label>

            <label>
              Kebutuhan
              <select name="need" value={form.need} onChange={handleChange}>
                {contact.topics.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Pesan
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Jelaskan kebutuhan operasional perusahaan Anda"
                rows="5"
                required
              />
            </label>

            <button type="submit" className="button button--primary button--large">
              Kirim Kebutuhan
            </button>

            <p className="contact-form__hint">
              Form ini akan membuka aplikasi email default Anda untuk mengirim detail kebutuhan ke tim kami.
            </p>
            {status ? <p className="form-status">{status}</p> : null}
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
