import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowDownRight,
  ArrowRight,
  BadgeCheck,
  Banknote,
  BatteryCharging,
  CarFront,
  Check,
  ChevronRight,
  Facebook,
  HandCoins,
  Music2,
  Menu,
  MessageCircle,
  Phone,
  Repeat2,
  ShieldCheck,
  Sparkles,
  Tag,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/')({
  component: SwiftGoHome,
})

const services = [
  {
    number: '01',
    icon: CarFront,
    title: 'Car Sales',
    description:
      'Explore carefully selected vehicles that match your lifestyle, needs, and budget.',
    link: 'Browse available cars',
  },
  {
    number: '02',
    icon: Banknote,
    title: 'Car Financing',
    description:
      'Get practical financing guidance and flexible pathways to make ownership easier.',
    link: 'Discuss financing',
  },
  {
    number: '03',
    icon: Repeat2,
    title: 'Trade-Ins',
    description:
      'Upgrade with confidence through a straightforward, fair-value trade-in process.',
    link: 'Value your car',
  },
  {
    number: '04',
    icon: Sparkles,
    title: 'Car Hire',
    description:
      'Access clean, dependable vehicles for business, travel, events, and everyday mobility.',
    link: 'Reserve a vehicle',
  },
]

const steps = [
  {
    number: '01',
    title: 'Tell us what you need',
    text: 'Share the vehicle, budget, or service you have in mind.',
  },
  {
    number: '02',
    title: 'We find the right fit',
    text: 'Our team sources, assesses, and presents clear options.',
  },
  {
    number: '03',
    title: 'Drive with confidence',
    text: 'Complete the process with professional support from start to finish.',
  },
]

const vezelImages = Array.from(
  { length: 8 },
  (_, index) => `/assets/vehicles/honda-vezel-2021/0${index + 1}.jpeg`,
)

const vezelFeatures = [
  '1.5L e:HEV self-charging hybrid engine',
  'e-CVT automatic transmission',
  'Honda SENSING safety suite',
  'Lane Keep Assist & Collision Mitigation',
  'LED headlights & DRLs',
  'Smart key with push start',
  'Dual-zone climate control',
  'Touchscreen infotainment',
  'Apple CarPlay & Android Auto',
  'Reverse camera',
  'Electronic parking brake with Auto Hold',
]

function SwiftGoHome() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeVezelImage, setActiveVezelImage] = useState(0)

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible')
        })
      },
      { threshold: 0.12 },
    )

    document.querySelectorAll('.reveal').forEach((element) => {
      revealObserver.observe(element)
    })

    return () => revealObserver.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="SwiftGo Motorhub home">
          <img src="/assets/swiftgo-logo.png" alt="SwiftGo Motorhub" />
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#cars">Cars for sale</a>
          <a href="#services">Services</a>
          <a href="#sell">Sell with us</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          className="header-cta"
          href="https://wa.me/254728615795?text=Hello%20SwiftGo%20Motorhub%2C%20I%27d%20like%20to%20make%20an%20enquiry."
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={18} />
          Chat with us
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}>
          <a href="#cars" onClick={closeMenu}>Cars for sale</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#sell" onClick={closeMenu}>Sell with us</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a
            className="button button-primary"
            href="https://wa.me/254728615795"
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            WhatsApp us <ArrowRight size={18} />
          </a>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-media" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2200&q=90"
            alt=""
          />
        </div>
        <div className="hero-shade" />
        <div className="hero-grid" aria-hidden="true" />

        <div className="hero-content">
          <p className="eyebrow hero-eyebrow">
            <span /> Kenya's complete motoring partner
          </p>
          <h1>
            Your road.
            <br />
            <em>Your move.</em>
          </h1>
          <p className="hero-copy">
            Buy, sell, trade, finance, or hire your next car through one trusted
            team committed to making every journey simpler.
          </p>
          <div className="hero-actions">
            <a
              className="button button-primary"
              href="https://wa.me/254728615795?text=Hello%20SwiftGo%20Motorhub%2C%20I%27m%20looking%20for%20a%20vehicle."
              target="_blank"
              rel="noreferrer"
            >
              Find your next car <ArrowRight size={19} />
            </a>
            <a className="button button-ghost" href="#services">
              Explore services <ArrowDownRight size={19} />
            </a>
          </div>
        </div>

        <div className="hero-proof">
          <div className="proof-line" />
          <p>Built on trust</p>
          <div className="proof-item"><Check size={15} /> Personal service</div>
          <div className="proof-item"><Check size={15} /> Clear process</div>
          <div className="proof-item"><Check size={15} /> Quality choices</div>
        </div>

        <a className="scroll-cue" href="#intro" aria-label="Scroll to introduction">
          <span>Discover SwiftGo</span>
          <ChevronRight size={18} />
        </a>
      </section>

      <section className="intro section" id="intro">
        <div className="section-kicker reveal">
          <span>01</span>
          <p>Driven by excellence</p>
        </div>
        <div className="intro-statement reveal">
          <p className="lead">
            SwiftGo Motorhub is a modern automotive solutions company helping
            people move forward with confidence.
          </p>
          <div className="intro-copy">
            <p>
              From finding the right car and securing financing to trading in,
              hiring, or selling your vehicle, we bring every service together
              under one dependable name.
            </p>
            <p className="signature-line">We deliver excellence.</p>
          </div>
        </div>
      </section>

      <section className="services section" id="services">
        <div className="services-heading reveal">
          <div>
            <p className="eyebrow dark"><span /> What we do</p>
            <h2>Every motoring need.<br /><em>One expert team.</em></h2>
          </div>
          <p>
            Straightforward service, informed guidance, and real support at
            every turn.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <article className="service-card reveal" key={service.title}>
                <div className="service-card-top">
                  <span>{service.number}</span>
                  <Icon size={28} strokeWidth={1.5} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a
                  href={`https://wa.me/254728615795?text=Hello%20SwiftGo%20Motorhub%2C%20I%27m%20interested%20in%20${encodeURIComponent(service.title)}.`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {service.link} <ArrowRight size={17} />
                </a>
              </article>
            )
          })}
        </div>
      </section>

      <section className="vehicle-listing section" id="cars">
        <div className="vehicle-heading reveal">
          <div>
            <p className="eyebrow dark"><span /> Fresh in stock</p>
            <h2>Built for the city.<br /><em>Ready for adventure.</em></h2>
          </div>
          <p>
            A refined, fuel-efficient hybrid SUV with advanced Honda safety
            technology and everyday comfort.
          </p>
        </div>

        <article className="vehicle-showcase">
          <div className="vehicle-gallery reveal">
            <div className="vehicle-main-image">
              <img
                src={vezelImages[activeVezelImage]}
                alt={`2021 Honda Vezel e:HEV exterior and interior view ${activeVezelImage + 1}`}
              />
              <div className="vehicle-image-count">
                {String(activeVezelImage + 1).padStart(2, '0')} / 08
              </div>
            </div>
            <div className="vehicle-thumbnails" aria-label="Honda Vezel photo gallery">
              {vezelImages.map((image, index) => (
                <button
                  className={activeVezelImage === index ? 'is-active' : ''}
                  type="button"
                  key={image}
                  onClick={() => setActiveVezelImage(index)}
                  aria-label={`View Honda Vezel photo ${index + 1}`}
                  aria-pressed={activeVezelImage === index}
                >
                  <img src={image} alt="" />
                </button>
              ))}
            </div>
          </div>

          <div className="vehicle-details reveal">
            <div className="vehicle-status"><span /> Available now</div>
            <p className="vehicle-year">2021</p>
            <h3>Honda Vezel<br /><em>e:HEV Hybrid</em></h3>
            <div className="vehicle-price">
              <span>Asking price</span>
              <strong>KSh 4,199,999</strong>
            </div>

            <div className="vehicle-highlights">
              <div><BatteryCharging size={22} /><span>Powertrain<strong>Self-charging hybrid</strong></span></div>
              <div><CarFront size={22} /><span>Transmission<strong>e-CVT automatic</strong></span></div>
              <div><ShieldCheck size={22} /><span>Safety<strong>Honda SENSING</strong></span></div>
            </div>

            <ul className="vehicle-features">
              {vezelFeatures.map((feature) => (
                <li key={feature}><Check size={15} /> {feature}</li>
              ))}
            </ul>

            <a
              className="button button-primary vehicle-enquiry"
              href="https://wa.me/254728615795?text=Hello%20SwiftGo%20Motorhub%2C%20I%27m%20interested%20in%20the%202021%20Honda%20Vezel%20e%3AHEV%20Hybrid%20listed%20at%20KSh%204%2C199%2C999.%20Is%20it%20still%20available%3F"
              target="_blank"
              rel="noreferrer"
            >
              <Tag size={18} /> Enquire about this car
            </a>
          </div>
        </article>
      </section>

      <section className="commission" id="sell">
        <div className="commission-image reveal">
          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=88"
            alt="Premium sports car ready for sale"
          />
          <div className="image-badge"><ShieldCheck size={20} /> Professionally marketed</div>
        </div>
        <div className="commission-content reveal">
          <p className="eyebrow"><span /> Sell with SwiftGo</p>
          <div className="commission-rate">
            <strong>1</strong>
            <div><span>%</span><p>commission</p></div>
          </div>
          <h2>We sell your car.<br /><em>You keep more.</em></h2>
          <p>
            Let us handle the marketing, buyer conversations, viewings, and
            negotiation. You only pay a 1% commission when your vehicle sells.
          </p>
          <ul>
            <li><BadgeCheck size={19} /> Professional vehicle presentation</li>
            <li><BadgeCheck size={19} /> Wider buyer reach</li>
            <li><BadgeCheck size={19} /> Supported negotiation and closing</li>
          </ul>
          <a
            className="button button-primary"
            href="https://wa.me/254728615795?text=Hello%20SwiftGo%20Motorhub%2C%20I%27d%20like%20you%20to%20sell%20my%20car%20at%201%25%20commission."
            target="_blank"
            rel="noreferrer"
          >
            List your car with us <ArrowRight size={19} />
          </a>
        </div>
      </section>

      <section className="process section" id="about">
        <div className="process-heading reveal">
          <p className="eyebrow dark"><span /> The SwiftGo way</p>
          <h2>Simple from first<br />call to <em>final key.</em></h2>
        </div>
        <div className="process-list">
          {steps.map((step) => (
            <article className="process-step reveal" key={step.number}>
              <span>{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
              <HandCoins size={28} strokeWidth={1.4} />
            </article>
          ))}
        </div>
      </section>

      <section className="trust-strip">
        <div className="trust-image">
          <img
            src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1800&q=88"
            alt="Luxury vehicle on an open road"
          />
        </div>
        <div className="trust-quote reveal">
          <div className="quote-mark">“</div>
          <blockquote>
            More than vehicles.<br />We build lasting trust.
          </blockquote>
          <p>
            Every recommendation, valuation, and handover is guided by one
            promise: to treat your journey with the care it deserves.
          </p>
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="contact-heading reveal">
          <p className="eyebrow"><span /> Start your journey</p>
          <h2>Ready to make<br />your next <em>move?</em></h2>
        </div>
        <div className="contact-options reveal">
          <a
            href="https://wa.me/254728615795?text=Hello%20SwiftGo%20Motorhub%2C%20I%27d%20like%20to%20get%20started."
            target="_blank"
            rel="noreferrer"
          >
            <div className="contact-icon"><MessageCircle /></div>
            <div><span>Fastest response</span><strong>Chat on WhatsApp</strong></div>
            <ArrowRight />
          </a>
          <a href="tel:+254728615795">
            <div className="contact-icon"><Phone /></div>
            <div><span>Speak to our team</span><strong>+254 728 615 795</strong></div>
            <ArrowRight />
          </a>
          <a href="mailto:swiftgomotorhome@gmail.com">
            <div className="contact-icon"><CarFront /></div>
            <div><span>Send an enquiry</span><strong>swiftgomotorhome@gmail.com</strong></div>
            <ArrowRight />
          </a>
        </div>
      </section>

      <footer>
        <div className="footer-main">
          <div className="footer-brand">
            <img src="/assets/swiftgo-logo.png" alt="SwiftGo Motorhub" />
            <p>Drive your passion.<br />We deliver excellence.</p>
          </div>
          <div className="footer-links">
            <div>
              <span>Navigate</span>
              <a href="#cars">Cars for sale</a>
              <a href="#services">Services</a>
              <a href="#sell">Sell with us</a>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
            </div>
            <div>
              <span>Services</span>
              <a href="#services">Car sales</a>
              <a href="#services">Financing</a>
              <a href="#services">Trade-ins</a>
              <a href="#services">Car hire</a>
            </div>
          </div>
          <div className="footer-social">
            <span>Follow the drive</span>
            <a href="https://www.tiktok.com/@swiftgomotorhome" target="_blank" rel="noreferrer">
              <Music2 size={19} /> TikTok: swiftgo motorhome
            </a>
            <a href="https://www.facebook.com/swiftgomotorhome" target="_blank" rel="noreferrer">
              <Facebook size={19} /> Facebook: swiftgomotorhome
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} SwiftGo Motorhub. All rights reserved.</p>
          <p>Buy · Sell · Trade-In · Finance · Hire</p>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href="https://wa.me/254728615795"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with SwiftGo Motorhub on WhatsApp"
      >
        <MessageCircle />
      </a>
    </main>
  )
}
