import { useState } from 'react'
import './App.css'

const instagramUrl = 'https://www.instagram.com/wedhasmaratravel/'
const linktreeUrl = 'https://linktr.ee/WedhasmaraTravel'
const whatsappUrl = 'https://wa.me/message/3OGHKDDGC6QLF1'
const mapsUrl =
  'https://www.google.com/maps/place/Wedhasmara+Tour+%26+Travel/@-7.3064197,112.7804988,17z/'

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4.167 10h11.666M10 4.167 15.833 10 10 15.833" />
    </svg>
  )
}

function PlaneIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="m27.5 4.5-8 23-4.25-9-9-4.25 21.25-9.75Z" />
      <path d="m15.25 18.5 7.5-7.5" />
    </svg>
  )
}

function RouteIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="8" cy="24" r="3" />
      <circle cx="24" cy="8" r="3" />
      <path d="M11 24h3a5 5 0 0 0 5-5v-6a5 5 0 0 1 5-5" />
    </svg>
  )
}

function ShipIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M5 18h22l-3 8H8l-3-8Z" />
      <path d="M10 18V8h12v10M14 8V5h4v3M4 28c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5" />
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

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
          <a href="#lokasi" onClick={closeMenu}>
            Lokasi
          </a>
          <a className="nav-cta" href={linktreeUrl} target="_blank" rel="noreferrer">
            Hubungi kami <ArrowIcon />
          </a>
        </nav>
      </header>

      <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Teman perjalanan Anda</p>
          <h1>
            Dunia luas,
            <br />
            <em>cerita menanti.</em>
          </h1>
          <p className="hero-description">
            Dari perjalanan dekat hingga jauh, temukan cara yang tepat untuk
            menjelajahi dunia bersama Wedhasmara.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
              Chat via WhatsApp <ArrowIcon />
            </a>
            <a className="text-link" href="#layanan">
              Kenali layanan <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-note">
            <span className="note-line" />
            <p>
              Perjalanan udara, darat, dan laut
              <br />
              untuk tujuan domestik &amp; internasional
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
            <span>01 / 03</span>
            <span>Temukan tempat baru</span>
          </div>
          <div className="round-stamp" aria-label="Perjalanan dimulai di sini">
            <span>PERJALANAN DIMULAI DI SINI</span>
            <b aria-hidden="true">✳</b>
          </div>
          <div className="hero-index" aria-hidden="true">W / 01</div>
        </div>
      </section>

      <section className="intro-section" id="tentang">
        <div className="section-kicker">
          <span className="section-number">01</span>
          <span className="kicker-line" />
          <span>Tentang Wedhasmara</span>
        </div>
        <div className="intro-content">
          <h2>
            Bukan sekadar
            <br />
            <em>pergi ke suatu tempat.</em>
          </h2>
          <div className="intro-description">
            <p>
              Setiap perjalanan punya cerita. Kami membantu Anda menjelajahi
              pilihan transportasi udara, darat, dan laut untuk perjalanan
              domestik maupun internasional.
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
              <span className="section-number">02</span>
              <span className="kicker-line" />
              <span>Pilihan perjalanan</span>
            </div>
            <h2>Satu tujuan,<br /><em>banyak cara.</em></h2>
          </div>
          <p>
            Pilih cara perjalanan yang paling sesuai dengan cerita yang ingin
            Anda tulis.
          </p>
        </div>

        <div className="service-grid">
          <article className="service-card">
            <div className="service-topline"><span>01</span><PlaneIcon /></div>
            <div>
              <h3>Jalur udara</h3>
              <p>Menjangkau tujuan lebih jauh, di dalam maupun luar negeri.</p>
            </div>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Tanya perjalanan jalur udara melalui WhatsApp">
              <ArrowIcon />
            </a>
          </article>
          <article className="service-card">
            <div className="service-topline"><span>02</span><RouteIcon /></div>
            <div>
              <h3>Jalur darat</h3>
              <p>Nikmati perjalanan dan pemandangan di sepanjang jalan.</p>
            </div>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Tanya perjalanan jalur darat melalui WhatsApp">
              <ArrowIcon />
            </a>
          </article>
          <article className="service-card">
            <div className="service-topline"><span>03</span><ShipIcon /></div>
            <div>
              <h3>Jalur laut</h3>
              <p>Temukan pengalaman baru menyusuri perairan nusantara.</p>
            </div>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Tanya perjalanan jalur laut melalui WhatsApp">
              <ArrowIcon />
            </a>
          </article>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-decoration" aria-hidden="true">✳</div>
        <p className="eyebrow"><span /> Perjalanan berikutnya dimulai dari sini</p>
        <h2>
          Sudah terbayang
          <br />
          <em>ingin ke mana?</em>
        </h2>
        <p className="cta-description">
          Pilih kanal yang paling nyaman untuk menghubungi kami.
        </p>
        <a className="button button-light" href={linktreeUrl} target="_blank" rel="noreferrer">
          Lihat semua kanal kontak <ArrowIcon />
        </a>
      </section>

      <section className="location-section" id="lokasi">
        <div className="location-copy">
          <div className="section-kicker">
            <span className="section-number">03</span>
            <span className="kicker-line" />
            <span>Kunjungi kami</span>
          </div>
          <h2>Berawal dari<br /><em>Surabaya.</em></h2>
          <p>
            Temukan lokasi Wedhasmara Tour &amp; Travel dan lihat petunjuk arah
            melalui Google Maps.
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
          <a className="map-link" href={mapsUrl} target="_blank" rel="noreferrer" aria-label="Buka lokasi Wedhasmara Tour & Travel di Google Maps">
            <span className="map-label"><span /> Wedhasmara Tour &amp; Travel</span>
            <span className="map-open"><ArrowIcon /></span>
          </a>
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
        <span className="copyright">© {new Date().getFullYear()} Wedhasmara</span>
      </footer>
    </>
  )
}

export default App
