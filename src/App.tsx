import { useState } from 'react'
import {
  faqs,
  packages,
  reasons,
  testimonials,
  WA_NUMBER,
  type PackageCategory,
} from '../data/content.js'
import './App.css'

const instagramUrl = 'https://www.instagram.com/wedhasmaratravel/'
const linktreeUrl = 'https://linktr.ee/WedhasmaraTravel'
const mapsUrl =
  'https://www.google.com/maps/place/Wedhasmara+Tour+%26+Travel/@-7.3064197,112.7804988,17z/'
const whatsappUrl = `https://wa.me/${WA_NUMBER}`
const formattedWhatsAppNumber = `+${WA_NUMBER.slice(0, 2)} ${WA_NUMBER.slice(2, 5)}-${WA_NUMBER.slice(5, 9)}-${WA_NUMBER.slice(9)}`
const categories: Array<'Semua' | PackageCategory> = ['Semua', 'Tour', 'Hotel', 'Tiket']

function whatsappMessageUrl(message: string) {
  return `${whatsappUrl}?text=${encodeURIComponent(message)}`
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4.167 10h11.666M10 4.167 15.833 10 10 15.833" />
    </svg>
  )
}

function TicketIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M5 8h22v4a3 3 0 0 0 0 6v4H5v-4a3 3 0 0 0 0-6V8Z" />
      <path d="M18 11v2m0 4v2" />
    </svg>
  )
}

function HotelIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M5 27V11l11-6 11 6v16M3 27h26" />
      <path d="M10 15h2m8 0h2m-12 5h2m8 0h2m-7 7v-5h6v5" />
    </svg>
  )
}

function TourIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="11" />
      <path d="M5 16h22M16 5a17 17 0 0 1 0 22m0-22a17 17 0 0 0 0 22" />
      <path d="m12 18 2-4 3 2 3-5" />
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState<'Semua' | PackageCategory>('Semua')

  const closeMenu = () => setMenuOpen(false)
  const visiblePackages =
    activeCategory === 'Semua'
      ? packages
      : packages.filter((travelPackage) => travelPackage.category === activeCategory)

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Wedhasmara Tour & Travel">
          <img className="brand-logo" src="/wedhasmara-logo.png" alt="Wedhasmara Tour & Travel" />
        </a>

        <button
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>

        <nav
          className={`site-nav${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label="Navigasi utama"
        >
          <a href="#tentang" onClick={closeMenu}>
            Tentang
          </a>
          <a href="#layanan" onClick={closeMenu}>
            Layanan
          </a>
          <a href="#paket" onClick={closeMenu}>
            Paket
          </a>
          <a href="#kontak" onClick={closeMenu}>
            Kontak
          </a>
          <a
            className="nav-cta"
            href={whatsappMessageUrl('Halo Wedhasmara, saya ingin bertanya tentang layanan perjalanan.')}
            target="_blank"
            rel="noreferrer"
          >
            Hubungi kami <ArrowIcon />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Teman perjalanan Anda</p>
            <h1>
              Perjalanan lebih mudah,
              <br />
              <em>mulai dari sini.</em>
            </h1>
            <p className="hero-description">
              Tiket, hotel, dan paket wisata dalam satu tempat.
            </p>
            <div className="hero-actions">
              <a
                className="button button-primary"
                href={whatsappMessageUrl('Halo Wedhasmara, saya ingin merencanakan perjalanan.')}
                target="_blank"
                rel="noreferrer"
              >
                Chat via WhatsApp <ArrowIcon />
              </a>
              <a className="text-link" href="#layanan">
                Kenali layanan <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="hero-note">
              <span className="note-line" />
              <p>
                Tiket kereta api &amp; pesawat
                <br />
                reservasi hotel &amp; paket wisata
              </p>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame">
              <img
                className="hero-image"
                src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=85"
                alt="Pemandangan pura dan alam tropis di Bali"
              />
            </div>
            <div className="image-caption">
              <span>Temukan tempat baru</span>
            </div>
            <div className="round-stamp" aria-label="Perjalanan dimulai di sini">
              <span>PERJALANAN DIMULAI DI SINI</span>
              <b aria-hidden="true">✳</b>
            </div>
          </div>
        </section>

        <section className="intro-section" id="tentang">
          <div className="section-kicker">
            <span className="kicker-line" />
            <span>Tentang Wedhasmara</span>
          </div>
          <div className="intro-content">
            <h2>
              Partner perjalanan
              <br />
              <em>untuk berbagai kebutuhan.</em>
            </h2>
            <div className="intro-description">
              <p>
                Kami menyediakan tiket kereta api, pesawat domestik dan internasional, hotel,
                serta paket wisata domestik dan luar negeri. Sampaikan kebutuhan perjalanan
                Anda, lalu tim kami membantu mencari pilihan yang sesuai.
              </p>
              <a className="text-link" href={instagramUrl} target="_blank" rel="noreferrer">
                Kenali kami lebih dekat <ArrowIcon />
              </a>
            </div>
          </div>
        </section>

        <section className="services-section" id="layanan">
          <div className="services-heading">
            <div>
              <div className="section-kicker">
                <span className="kicker-line" />
                <span>Layanan perjalanan</span>
              </div>
              <h2>Layanan lengkap<br /><em>untuk perjalanan Anda.</em></h2>
            </div>
            <p>
              Kami melayani tiket kereta api, pesawat domestik dan internasional, hotel, dan
              paket wisata domestik maupun luar negeri. Pilih layanan yang sesuai, lalu
              konsultasikan kebutuhan perjalanan Anda bersama tim Wedhasmara.
            </p>
          </div>

          <div className="service-grid">
            <article className="service-card">
              <div className="service-topline"><TicketIcon /></div>
              <div>
                <h3>Tiket perjalanan</h3>
                <p>Tiket kereta api serta pesawat domestik dan internasional.</p>
              </div>
              <a
                href={whatsappMessageUrl('Halo Wedhasmara, saya ingin bertanya tentang tiket perjalanan.')}
                target="_blank"
                rel="noreferrer"
                aria-label="Tanya tiket kereta api dan pesawat melalui WhatsApp"
              >
                <ArrowIcon />
              </a>
            </article>
            <article className="service-card">
              <div className="service-topline"><HotelIcon /></div>
              <div>
                <h3>Reservasi hotel</h3>
                <p>Pilihan akomodasi untuk perjalanan bisnis maupun liburan.</p>
              </div>
              <a
                href={whatsappMessageUrl('Halo Wedhasmara, saya ingin bertanya tentang reservasi hotel.')}
                target="_blank"
                rel="noreferrer"
                aria-label="Tanya reservasi hotel melalui WhatsApp"
              >
                <ArrowIcon />
              </a>
            </article>
            <article className="service-card">
              <div className="service-topline"><TourIcon /></div>
              <div>
                <h3>Paket wisata</h3>
                <p>Paket wisata domestik dan luar negeri untuk perorangan atau grup.</p>
              </div>
              <a
                href={whatsappMessageUrl('Halo Wedhasmara, saya ingin bertanya tentang paket wisata.')}
                target="_blank"
                rel="noreferrer"
                aria-label="Tanya paket wisata melalui WhatsApp"
              >
                <ArrowIcon />
              </a>
            </article>
          </div>
        </section>

        <section className="packages-section" id="paket">
          <div className="packages-heading">
            <div>
              <div className="section-kicker">
                <span className="kicker-line" />
                <span>Pilihan perjalanan</span>
              </div>
              <h2>Paket Populer</h2>
            </div>
            <p>Jelajahi beberapa inspirasi paket untuk perjalanan Anda berikutnya.</p>
          </div>

          <div className="filter-tabs" role="group" aria-label="Filter kategori paket">
            {categories.map((category) => (
              <button
                key={category}
                className={`filter-tab${activeCategory === category ? ' is-active' : ''}`}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="package-grid" aria-live="polite">
            {visiblePackages.map((travelPackage) => (
              <article className="package-card" key={travelPackage.name}>
                <div
                  className="package-image"
                  style={{ background: travelPackage.gradient }}
                  aria-hidden="true"
                >
                  <span>{travelPackage.category}</span>
                </div>
                <div className="package-content">
                  <span className="sample-label">Contoh isi</span>
                  <p className="package-location">{travelPackage.location}</p>
                  <h3>{travelPackage.name}</h3>
                  <p className="package-duration">{travelPackage.duration}</p>
                  <p className="package-price">Mulai Rp {travelPackage.price} <span>/ pax</span></p>
                  <a
                    className="button button-primary package-button"
                    href={whatsappMessageUrl(
                      `Halo Wedhasmara, saya ingin bertanya dan memesan paket ${travelPackage.name}.`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Pesan via WhatsApp <ArrowIcon />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="why-section" id="tentang-kami">
          <div className="why-heading">
            <div className="section-kicker">
              <span className="kicker-line" />
              <span>Tentang kami</span>
            </div>
            <h2>Kenapa Wedhasmara</h2>
            <p>Pengalaman dan layanan yang membantu perjalanan Anda lebih terencana.</p>
          </div>
          <div className="reason-grid">
            {reasons.map((reason, index) => (
              <article className="reason-card" key={reason}>
                <span className="reason-number">{String(index + 1).padStart(2, '0')}</span>
                <p>{reason}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="booking-section" id="cara-memesan">
          <div className="booking-heading">
            <div className="section-kicker">
              <span className="kicker-line" />
              <span>Mulai merencanakan</span>
            </div>
            <h2>Cara Memesan</h2>
            <p>Tiga langkah sederhana untuk merencanakan perjalanan bersama kami.</p>
          </div>
          <div className="booking-grid">
            <article className="booking-step">
              <span className="step-number">01</span>
              <h3>Pilih kebutuhan</h3>
              <p>Tentukan tiket, hotel, atau paket wisata yang ingin Anda pesan.</p>
            </article>
            <article className="booking-step">
              <span className="step-number">02</span>
              <h3>Hubungi kami</h3>
              <p>Kirim tanggal dan detail perjalanan melalui WhatsApp untuk cek ketersediaan.</p>
            </article>
            <article className="booking-step">
              <span className="step-number">03</span>
              <h3>Konfirmasi pesanan</h3>
              <p>Tinjau pilihan dan harga, lalu lanjutkan pemesanan dengan tim kami.</p>
            </article>
          </div>
        </section>

        <section className="testimonials-section" id="testimoni">
          <div className="testimonials-heading">
            <div className="section-kicker">
              <span className="kicker-line" />
              <span>Cerita pelanggan</span>
            </div>
            <h2>Testimoni</h2>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((testimonial) => (
              <article className="testimonial-card" key={testimonial.name}>
                <span className="sample-label">Contoh isi</span>
                <p className="testimonial-quote">“{testimonial.quote}”</p>
                <div className="testimonial-author">
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.detail}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="faq-section" id="faq">
          <div className="faq-heading">
            <div className="section-kicker">
              <span className="kicker-line" />
              <span>Informasi pemesanan</span>
            </div>
            <h2>Pertanyaan Umum</h2>
            <p>Jawaban singkat untuk membantu Anda merencanakan perjalanan.</p>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}<span aria-hidden="true">+</span></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="cta-section">
          <p className="eyebrow"><span /> Perjalanan berikutnya dimulai dari sini</p>
          <h2>
            Siap merencanakan
            <br />
            <em>perjalanan Anda?</em>
          </h2>
          <p className="cta-description">
            Hubungi tim kami untuk tiket, hotel, atau paket wisata.
          </p>
          <a
            className="button button-light"
            href={whatsappMessageUrl('Halo Wedhasmara, saya ingin merencanakan perjalanan.')}
            target="_blank"
            rel="noreferrer"
          >
            Konsultasi via WhatsApp <ArrowIcon />
          </a>
        </section>

        <section className="location-section" id="lokasi">
          <div className="location-copy">
            <div className="section-kicker">
              <span className="kicker-line" />
              <span>Kunjungi kami</span>
            </div>
            <h2>Kantor kami<br /><em>di Surabaya.</em></h2>
            <p>
              Kantor Wedhasmara berada di kawasan MERR. Hubungi kami untuk informasi lokasi
              dan petunjuk arah terbaru.
            </p>
            <a className="button button-primary" href={mapsUrl} target="_blank" rel="noreferrer">
              Buka Google Maps <ArrowIcon />
            </a>
          </div>
          <div className="map-card">
            <iframe
              title="Peta lokasi Wedhasmara Tour & Travel"
              src="https://maps.google.com/maps?q=-7.3064197,112.7804988&z=15&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              tabIndex={-1}
            />
            <a
              className="map-link"
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Buka lokasi Wedhasmara Tour & Travel di Google Maps"
            >
              <span className="map-label"><span /> Wedhasmara Tour &amp; Travel</span>
              <span className="map-open"><ArrowIcon /></span>
            </a>
          </div>
        </section>

        <section className="contact-section" id="kontak">
          <div className="contact-heading">
            <div className="section-kicker">
              <span className="kicker-line" />
              <span>Hubungi kami</span>
            </div>
            <h2>Kontak &amp; Informasi</h2>
          </div>
          <div className="contact-grid">
            <article className="contact-card">
              <h3>Alamat</h3>
              <p>Alamat kantor (placeholder), kawasan MERR, Surabaya.</p>
            </article>
            <article className="contact-card">
              <h3>WhatsApp</h3>
              <a href={whatsappMessageUrl('Halo Wedhasmara, saya ingin bertanya.')}>
                {formattedWhatsAppNumber}
              </a>
              <span>Nomor placeholder</span>
            </article>
            <article className="contact-card">
              <h3>Jam operasional</h3>
              <p>Senin–Sabtu, 09.00–17.00 WIB (placeholder).</p>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home" aria-label="Kembali ke atas">
          <img className="brand-logo" src="/wedhasmara-logo.png" alt="Wedhasmara Tour & Travel" />
        </a>
        <p>Perjalanan Anda, cerita yang tak terlupa.</p>
        <a className="footer-instagram" href={instagramUrl} target="_blank" rel="noreferrer">
          Instagram <ArrowIcon />
        </a>
        <a className="footer-instagram" href={linktreeUrl} target="_blank" rel="noreferrer">
          Semua kontak <ArrowIcon />
        </a>
        <div className="footer-meta">
          <span>Konsep desain oleh Cysera Labs, bukan situs resmi.</span>
          <span className="copyright">© {new Date().getFullYear()} Wedhasmara</span>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={whatsappMessageUrl('Halo Wedhasmara, saya ingin bertanya tentang layanan perjalanan.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Hubungi Wedhasmara melalui WhatsApp"
      >
        <span aria-hidden="true">✆</span>
        <span>WhatsApp</span>
      </a>

      <div className="mobile-cta">
        <a href="#paket">Lihat paket</a>
        <a
          href={whatsappMessageUrl('Halo Wedhasmara, saya ingin merencanakan perjalanan.')}
          target="_blank"
          rel="noreferrer"
        >
          Chat WhatsApp <ArrowIcon />
        </a>
      </div>
    </>
  )
}

export default App
