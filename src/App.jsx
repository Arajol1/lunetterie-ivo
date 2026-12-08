import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  BadgeCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  Glasses,
  Heart,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Package,
  Phone,
  Search,
  Sparkles,
  Star,
  Store,
  Truck,
  Wrench,
  X,
} from 'lucide-react'
import { BRANDS, CONTACT, PRODUCTS, REVIEWS, STORES, formatPrice, waLink } from './data'
import { FavDrawer, SearchDrawer } from './components/Modals'
import AiAssistant from './components/AiAssistant'
import TryOnModal from './components/TryOnModal'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const GENDER_TABS = ['Tout', 'Homme', 'Femme', 'Mixte']

// Try-on webcam circle icon matching the requested button style
function TryWebcamIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="10" r="7.5" />
      <circle cx="12" cy="10" r="3.6" />
      <path d="M12 17.5 V21 M8 21 H16" strokeLinecap="round" />
    </svg>
  )
}

export default function App() {
  const rootRef = useRef(null)
  const lenisRef = useRef(null)
  const optiqueTrackRef = useRef(null)

  const [scrolled, setScrolled] = useState(false)
  const [hiddenHeader, setHiddenHeader] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [favOpen, setFavOpen] = useState(false)

  const [genderFilter, setGenderFilter] = useState('Tout')
  const [favIds, setFavIds] = useState(['tf-pilot-grey', 'dior-cat-black'])

  const [tryOnOpen, setTryOnOpen] = useState(false)
  const [tryOnProduct, setTryOnProduct] = useState(PRODUCTS[0])

  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterSent, setNewsletterSent] = useState(false)

  const toggleFav = (id) =>
    setFavIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  const scrollToSection = (selector) => {
    const target = document.querySelector(selector)
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -24 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const openTryOn = (product) => {
    setTryOnProduct(product)
    setTryOnOpen(true)
  }

  // Smooth scrolling (Lenis) + smart header visibility
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 30)
      setHiddenHeader(y > 240 && y > lastY)
      lastY = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  }, [])

  // GSAP Scroll & Hero entrance
  useGSAP(
    () => {
      gsap.from('.hero-banner__title', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
      })

      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        })
      })
    },
    { scope: rootRef }
  )

  const filteredProducts = PRODUCTS.filter(
    (p) => genderFilter === 'Tout' || p.gender === genderFilter || p.gender === 'Mixte'
  )

  const featuredProduct = PRODUCTS[0]

  const handleNewsletter = (e) => {
    e.preventDefault()
    if (!newsletterEmail.trim()) return
    setNewsletterSent(true)
    setNewsletterEmail('')
  }

  return (
    <div ref={rootRef}>
      {/* Announcement Marquee */}
      <div className="announce">
        <div className="announce__track">
          {[0, 1].map((dup) => (
            <span key={dup}>
              <span>Douala (Akwa) & Yaoundé (Elisa-Center) — Destination des Stars</span>
              <span>Commande immédiate sur WhatsApp : {CONTACT.whatsappLabel}</span>
              <span>Montures authentiques · Verres sur mesure · Vente en gros</span>
            </span>
          ))}
        </div>
      </div>

      {/* Header */}
      <header className={`header ${scrolled ? 'is-scrolled' : ''} ${hiddenHeader ? 'is-hidden' : ''}`}>
        <div className="container header__inner">
          <a href="#top" className="brand" onClick={(e) => { e.preventDefault(); scrollToSection('#top') }}>
            <img src="/logo.svg" alt="Logo Group Ivo" className="brand__logo" />
            <div className="brand__text">
              <span className="brand__name">Lunetterie Ivo</span>
              <span className="brand__tag">Destination des Stars</span>
            </div>
          </a>

          <nav className="nav" aria-label="Navigation principale">
            <a href="#categories" onClick={(e) => { e.preventDefault(); scrollToSection('#categories') }}>Catégories</a>
            <a href="#catalogue" onClick={(e) => { e.preventDefault(); scrollToSection('#catalogue') }}>Catalogue</a>
            <a href="#tendances" onClick={(e) => { e.preventDefault(); scrollToSection('#tendances') }}>Tendances</a>
            <a href="#commander" onClick={(e) => { e.preventDefault(); scrollToSection('#commander') }}>Commander</a>
            <a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('#services') }}>Services</a>
            <a href="#grossistes" onClick={(e) => { e.preventDefault(); scrollToSection('#grossistes') }}>Grossistes</a>
            <a href="#boutiques" onClick={(e) => { e.preventDefault(); scrollToSection('#boutiques') }}>Boutiques</a>
          </nav>

          <div className="header__actions">
            <button type="button" className="icon-btn" onClick={() => setSearchOpen(true)} aria-label="Rechercher">
              <Search />
            </button>
            <button type="button" className="icon-btn" onClick={() => setFavOpen(true)} aria-label="Favoris">
              <Heart />
              {favIds.length > 0 && <span className="count">{favIds.length}</span>}
            </button>
            <button type="button" className="icon-btn menu-btn" onClick={() => setMobileMenu(true)} aria-label="Menu">
              <Menu />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav */}
      {mobileMenu && (
        <div className="mobile-nav">
          <button type="button" className="icon-btn close" onClick={() => setMobileMenu(false)} aria-label="Fermer">
            <X />
          </button>
          {[
            ['Catégories', '#categories'],
            ['Catalogue', '#catalogue'],
            ['Commander', '#commander'],
            ['Services optiques', '#services'],
            ['Espace grossistes', '#grossistes'],
            ['Nos boutiques', '#boutiques'],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={(e) => {
                e.preventDefault()
                setMobileMenu(false)
                scrollToSection(href)
              }}
            >
              {label}
            </a>
          ))}
        </div>
      )}

      <main id="top">
        {/* HERO 16:9 */}
        <section className="hero-banner">
          <img
            src="/img/editorial/hero-banner.webp"
            alt="Femme portant des lunettes de créateur chez Lunetterie Ivo"
            className="hero-banner__bg"
          />
          <div className="hero-banner__scrim" />

          <div className="container hero-banner__content">
            <h1 className="hero-banner__title">
              Votre regard mérite <em>l’exception</em>
            </h1>

            <div className="hero__badge" aria-hidden="true">
              <svg viewBox="0 0 120 120" className="ring">
                <defs>
                  <path id="circlePath" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
                </defs>
                <text>
                  <textPath href="#circlePath" textLength="270">
                    GROUP IVO • DESTINATION DES STARS •
                  </textPath>
                </text>
              </svg>
              <div className="core">
                <Glasses />
              </div>
            </div>
          </div>
        </section>

        {/* BRANDS MARQUEE */}
        <div className="brands">
          <div className="brands__track">
            {[...BRANDS, ...BRANDS].map((b, i) => (
              <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 70 }}>
                <span className="brands__item">{b}</span>
                <span className="brands__sep">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* 4 USPs */}
        <div className="usps">
          <div className="usp">
            <div className="usp__icon"><BadgeCheck /></div>
            <div>
              <b>Montures Certifiées</b>
              <span>Importation directe des grandes maisons</span>
            </div>
          </div>
          <div className="usp">
            <div className="usp__icon"><Eye /></div>
            <div>
              <b>Examen de vue complet</b>
              <span>Réalisé par nos opticiens qualifiés</span>
            </div>
          </div>
          <div className="usp">
            <div className="usp__icon"><MessageCircle /></div>
            <div>
              <b>Commande WhatsApp 24/7</b>
              <span>Réservez votre monture en 1 clic</span>
            </div>
          </div>
          <div className="usp">
            <div className="usp__icon"><Truck /></div>
            <div>
              <b>Retrait & Livraison Express</b>
              <span>Douala, Yaoundé et expédition nationale</span>
            </div>
          </div>
        </div>

        {/* CATEGORIES BENTO */}
        <section className="section" id="categories">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <span className="eyebrow"><span className="dot" /> Univers</span>
                <h2 className="section-title">Pour chaque <em>style</em></h2>
              </div>
              <p className="section-sub">
                Optiques, solaires, montures enfants et lentilles : une vitrine pensée pour toute la famille et les passionnés de belles pièces.
              </p>
            </div>

            <div className="cats reveal">
              <a
                href="#catalogue"
                className="cat cat--big"
                onClick={(e) => {
                  e.preventDefault()
                  setGenderFilter('Femme')
                  scrollToSection('#catalogue')
                }}
              >
                <img src="/img/editorial/cat-femmes.webp" alt="Lunettes Femmes" />
                <div className="cat__label">
                  <div>
                    <small>Collection</small>
                    <h3>Femmes</h3>
                  </div>
                  <span className="cat__go"><ArrowUpRight /></span>
                </div>
              </a>

              <a
                href="#catalogue"
                className="cat"
                onClick={(e) => {
                  e.preventDefault()
                  setGenderFilter('Homme')
                  scrollToSection('#catalogue')
                }}
              >
                <img src="/img/editorial/cat-hommes.webp" alt="Lunettes Hommes" />
                <div className="cat__label">
                  <div>
                    <small>Collection</small>
                    <h3>Hommes</h3>
                  </div>
                  <span className="cat__go"><ArrowUpRight /></span>
                </div>
              </a>

              <a
                href="#catalogue"
                className="cat"
                onClick={(e) => {
                  e.preventDefault()
                  setGenderFilter('Mixte')
                  scrollToSection('#catalogue')
                }}
              >
                <img src="/img/editorial/cat-enfants.webp" alt="Lunettes Enfants" />
                <div className="cat__label">
                  <div>
                    <small>Juniors & Mixte</small>
                    <h3>Enfants</h3>
                  </div>
                  <span className="cat__go"><ArrowUpRight /></span>
                </div>
              </a>

              <a
                href="#catalogue"
                className="cat"
                onClick={(e) => {
                  e.preventDefault()
                  setGenderFilter('Tout')
                  scrollToSection('#catalogue')
                }}
              >
                <img
                  src="/img/editorial/cat-solaires-woman.jpg"
                  alt="Optiques & Solaires Créateurs"
                  style={{ objectPosition: '50% 25%' }}
                />
                <div className="cat__label">
                  <div>
                    <small>Optiques & Solaires</small>
                    <h3>Créateurs</h3>
                  </div>
                  <span className="cat__go"><ArrowUpRight /></span>
                </div>
              </a>

              <a
                href={waLink('Bonjour Lunetterie Ivo, je souhaite commander des lentilles de contact.')}
                target="_blank"
                rel="noreferrer"
                className="cat"
              >
                <img src="/img/editorial/cat-lentilles.webp" alt="Lentilles de contact" />
                <div className="cat__label">
                  <div>
                    <small>Correctrices & Esthétiques</small>
                    <h3>Lentilles</h3>
                  </div>
                  <span className="cat__go"><ArrowUpRight /></span>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* CATALOGUE */}
        <section className="section" id="catalogue" style={{ paddingTop: 20 }}>
          <div className="container">
            <div className="section-head reveal">
              <div>
                <span className="eyebrow"><span className="dot" /> En stock en boutique</span>
                <h2 className="section-title">Nos montures <em>phares</em></h2>
              </div>

              <div className="filter-bar">
                <div className="tabs" role="tablist">
                  {GENDER_TABS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      className={`tab ${genderFilter === t ? 'is-active' : ''}`}
                      onClick={() => setGenderFilter(t)}
                    >
                      {genderFilter === t && <motion.div layoutId="cat-pill" className="tab__pill" />}
                      <span className="tab__label">{t}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="products">
              {filteredProducts.map((p) => {
                const isFav = favIds.includes(p.id)
                const imgSrc = p.packshot || p.photo
                return (
                  <article key={p.id} className="pcard pcard--static">
                    <div className="pcard__media">
                      {p.badge && (
                        <span className={`pcard__badge ${p.oldPrice ? 'pcard__badge--sale' : ''}`}>
                          {p.badge}
                        </span>
                      )}

                      <button
                        type="button"
                        className="pcard__try-icon"
                        onClick={() => openTryOn(p)}
                        title="Essayer en virtuel"
                        aria-label={`Essayer ${p.name} en virtuel`}
                      >
                        <TryWebcamIcon />
                      </button>

                      <img
                        src={imgSrc}
                        alt={p.name}
                        className={p.packshot ? 'pcard__pack' : 'pcard__photo'}
                      />
                    </div>

                    <div className="pcard__info">
                      <div>
                        <span className="pcard__brand">{p.brand}</span>
                        <h3 className="pcard__name">{p.name}</h3>
                        <span className="pcard__meta">{p.shape} · {p.gender} · {p.ref}</span>
                      </div>

                      <div className="pcard__price-col">
                        <div className="pcard__price">
                          {formatPrice(p.price)}
                          {p.oldPrice && <s>{formatPrice(p.oldPrice)}</s>}
                        </div>
                        <button
                          type="button"
                          className={`pcard__fav-mini ${isFav ? 'is-on' : ''}`}
                          onClick={() => toggleFav(p.id)}
                          aria-label={`Ajouter ${p.name} aux favoris`}
                        >
                          <Heart size={14} />
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* MODE, LES TENDANCES */}
        <section className="section tendances" id="tendances">
          <div className="tendances__container">
            <div className="section-head reveal">
              <div>
                <span className="eyebrow"><span className="dot" /> Ray-Ban & Édition 2026</span>
                <h2 className="section-title">Mode, les <em>tendances</em></h2>
              </div>
              <p className="section-sub">
                Focus sur les icônes Ray-Ban et nos silhouettes phares portées en boutique à Douala et Yaoundé.
              </p>
            </div>

            <div className="tendances__grid reveal">
              <div className="tendances__col-imgs">
                <div className="tendances__sq">
                  <img src="/img/tendances/rayban-frame.webp" alt="Monture Ray-Ban Aviator Or" />
                </div>
                <div className="tendances__sq">
                  <img src="/img/tendances/rayban-woman.webp" alt="Femme portant des lunettes Ray-Ban" />
                </div>
              </div>

              <div className="tendances__col-video">
                <div className="tendances__video-box">
                  <video
                    src="/video/tendances-9-16.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TOUT SUR L'OPTIQUE — LE SPÉCIALISTE DE LA VUE */}
        <section className="section optique" id="optique">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <span className="eyebrow"><span className="dot" /> Tout sur l’optique</span>
                <h2 className="section-title">Le spécialiste <em>de la vue</em></h2>
              </div>
              <div className="optique__nav">
                <button
                  type="button"
                  className="optique__arrow"
                  onClick={() => optiqueTrackRef.current?.scrollBy({ left: -340, behavior: 'smooth' })}
                  aria-label="Défiler vers la gauche"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  className="optique__arrow"
                  onClick={() => optiqueTrackRef.current?.scrollBy({ left: 340, behavior: 'smooth' })}
                  aria-label="Défiler vers la droite"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div className="optique__row reveal" ref={optiqueTrackRef}>
              {[
                {
                  img: '/img/optique/essayage-virtuel.webp',
                  desc: 'Essayage virtuel : trouver la monture parfaite',
                  onClick: () => openTryOn(PRODUCTS[0]),
                },
                {
                  img: '/img/optique/exp-360.webp',
                  desc: 'New : expérience 360',
                },
                {
                  img: '/img/optique/verres-vue.webp',
                  desc: 'Verres à ma vue',
                },
                {
                  img: '/img/optique/polarisees.webp',
                  desc: 'Lunettes polarisées',
                },
                {
                  img: '/img/optique/sport.webp',
                  desc: 'Lunettes de sport',
                },
                {
                  img: '/img/optique/rayban-auth.webp',
                  desc: 'Verres authentic Ray-Ban',
                },
              ].map((item) => (
                <article
                  key={item.desc}
                  className={`optique__card ${item.onClick ? 'is-clickable' : ''}`}
                  onClick={item.onClick}
                >
                  <div className="optique__img">
                    <img src={item.img} alt={item.desc} />
                  </div>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS + WHATSAPP PHONE */}
        <section className="section how" id="commander">
          <div className="container how__grid">
            <div className="reveal">
              <span className="eyebrow"><span className="dot" /> Simple & rapide</span>
              <h2 className="section-title">
                Votre monture en <em>4 étapes</em>
              </h2>
              <div className="steps">
                <div className="step">
                  <div className="step__n">01</div>
                  <div>
                    <h4>Choisissez votre monture</h4>
                    <p>Parcourez notre catalogue en ligne et filtrez selon votre style (Homme, Femme ou Mixte).</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step__n">02</div>
                  <div>
                    <h4>Essayez avec « Try »</h4>
                    <p>Visualisez instantanément le rendu sur un modèle de tête ou avec votre caméra.</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step__n">03</div>
                  <div>
                    <h4>Contactez nos opticiens</h4>
                    <p>Notre équipe à Douala ou Yaoundé reçoit votre référence exacte et prépare votre monture.</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step__n">04</div>
                  <div>
                    <h4>Passez en boutique ou faites-vous livrer</h4>
                    <p>Examen de vue, montage de vos verres et ajustement sur place, ou livraison rapide chez vous.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mockup-phone ivo-phone reveal">
              <div className="mockup-phone-camera" />
              <div className="mockup-phone-display">
                <div className="phone__screen">
                  <div className="phone__bar">
                    <img src="/logo.svg" alt="Group Ivo" />
                    <div>
                      <b>Lunetterie Group Ivo</b>
                      <small>En ligne · Douala & Yaoundé</small>
                    </div>
                  </div>
                  <div className="phone__chat">
                    <div className="bubble bubble--me">
                      <div className="bubble__product">
                        <img src={featuredProduct.packshot || featuredProduct.photo} alt={featuredProduct.name} />
                        <div>
                          <strong style={{ display: 'block', fontSize: 10 }}>{featuredProduct.brand}</strong>
                          <span>{featuredProduct.name} · {formatPrice(featuredProduct.price)}</span>
                        </div>
                      </div>
                      Bonjour Group Ivo ! Cette monture est-elle disponible à Akwa ?
                      <time>10:42 ✓✓</time>
                    </div>
                    <div className="bubble bubble--them">
                      Bonjour ! Oui, la <strong>{featuredProduct.ref}</strong> est en stock à Akwa et Yaoundé. Souhaitez-vous un examen de vue ?
                      <time>10:43</time>
                    </div>
                    <div className="bubble bubble--me">
                      Oui parfait, je passe à 15h !
                      <time>10:44 ✓✓</time>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="section" id="services">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <span className="eyebrow"><span className="dot" /> Savoir-faire optique</span>
                <h2 className="section-title">Bien plus qu’une <em>vitrine</em></h2>
              </div>
              <p className="section-sub">
                Nos boutiques de Douala et Yaoundé vous accompagnent de l’examen visuel jusqu’au suivi de vos lunettes.
              </p>
            </div>

            <div className="services reveal">
              {[
                {
                  n: '01',
                  Icon: Eye,
                  title: 'Examen de vue précis',
                  desc: 'Bilan visuel sur place avec nos spécialistes, sans longue attente, et conseils personnalisés.',
                },
                {
                  n: '02',
                  Icon: Sparkles,
                  title: 'Verres sur mesure',
                  desc: 'Unifocaux, progressifs, antireflets, photochromiques ou filtre anti-lumière bleue.',
                },
                {
                  n: '03',
                  Icon: Wrench,
                  title: 'Ajustement & Entretien',
                  desc: 'Réglage des branches, changement de plaquettes et nettoyage ultrasons offerts à nos clients.',
                },
                {
                  n: '04',
                  Icon: Truck,
                  title: 'Livraison & Expédition',
                  desc: 'Livraison le jour même à Douala et Yaoundé, et envoi sécurisé vers les autres villes.',
                },
              ].map(({ n, Icon, title, desc }) => (
                <div key={n} className="service">
                  <span className="service__n">{n}</span>
                  <div className="service__icon"><Icon /></div>
                  <h4>{title}</h4>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHOLESALE */}
        <section className="section" id="grossistes" style={{ paddingTop: 20 }}>
          <div className="container">
            <div className="wholesale reveal">
              <div className="wholesale__copy">
                <span className="eyebrow"><span className="dot" /> Espace B2B & Revendeurs</span>
                <h2>Vente en gros & <em>importation</em></h2>
                <p>
                  Vous tenez une optique ou une boutique au Cameroun ou dans la sous-région ? Accédez au stock central de Group Ivo avec des grilles tarifaires grossistes dédiées.
                </p>
                <ul className="wholesale__list">
                  <li><Check /> Tarifs dégressifs par lot</li>
                  <li><Check /> Stock synchronisé Douala / Yaoundé</li>
                  <li><Check /> Nouveautés hebdomadaires</li>
                  <li><Check /> Expédition rapide CEMAC</li>
                </ul>
                <div>
                  <a
                    href={waLink('Bonjour Lunetterie Group Ivo, je suis professionnel / revendeur et je souhaite recevoir votre catalogue grossiste.')}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--red"
                  >
                    <Package size={18} /> Demander les tarifs grossistes
                  </a>
                </div>
              </div>

              <div className="wholesale__wall" aria-hidden="true">
                <div className="pack"><img src="/img/products/tf-pilot-grey.webp" alt="" /></div>
                <div><img src="/img/boutique/cazal-tortoise-gold.webp" alt="" /></div>
                <div className="red">GI</div>
                <div><img src="/img/boutique/dior-cat-black.webp" alt="" /></div>
                <div className="pack"><img src="/img/products/tf-square-black.webp" alt="" /></div>
                <div><img src="/img/boutique/cartier-black.webp" alt="" /></div>
                <div><img src="/img/boutique/dior-green.webp" alt="" /></div>
                <div className="pack"><img src="/img/products/prada-tortoise.webp" alt="" /></div>
                <div><img src="/img/boutique/db-olive.webp" alt="" /></div>
              </div>
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section className="section reviews">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <span className="eyebrow"><span className="dot" /> Témoignages</span>
                <h2 className="section-title">Ils nous font <em>confiance</em></h2>
              </div>
              <div className="reviews__score">
                <div className="reviews__big">4,9</div>
                <div>
                  <div className="stars">
                    {[0, 1, 2, 3, 4].map((i) => <Star key={i} />)}
                  </div>
                  <small>Note moyenne sur Google (Douala & Yaoundé)</small>
                </div>
              </div>
            </div>
          </div>

          <div className="reviews__rows">
            <div className="reviews__row">
              {[...REVIEWS, ...REVIEWS].map((r, i) => (
                <article key={i} className="review">
                  <div className="stars">
                    {Array.from({ length: r.rating }).map((_, idx) => <Star key={idx} />)}
                  </div>
                  <p>« {r.text} »</p>
                  <div className="review__who">
                    <div className="review__avatar">{r.name[0]}</div>
                    <div>
                      <b>{r.name}</b>
                      <small>{r.city}</small>
                    </div>
                    <span className="g-badge"><Check size={13} style={{ color: '#1a9a4c' }} /> Client vérifié</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* STORES: DOUALA & YAOUNDE */}
        <section className="section" id="boutiques">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <span className="eyebrow"><span className="dot" /> Une seule vitrine</span>
                <h2 className="section-title">Nos deux <em>boutiques</em></h2>
              </div>
              <p className="section-sub">
                Stock partagé en temps réel entre Douala et Yaoundé. Venez essayer nos modèles ou récupérer votre commande préparée.
              </p>
            </div>

            <div className="stores reveal">
              {STORES.map((s) => (
                <article key={s.city} className="store">
                  <div className="store__img">
                    <img src={s.img} alt={`Boutique ${s.city} ${s.area}`} />
                    <span className="store__city">{s.city}</span>
                  </div>
                  <div className="store__body">
                    <div className="open-now"><i /> Ouvert · {s.area}</div>
                    <h3>{s.city}</h3>
                    <div className="store__addr">
                      <MapPin />
                      <span>{s.address}</span>
                    </div>
                    <ul className="hours">
                      {s.hours.map(([d, h]) => (
                        <li key={d}>
                          <span>{d}</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="store__actions">
                      <a
                        href={waLink(`Bonjour Lunetterie Ivo ${s.city}, je souhaite prendre rendez-vous à la boutique (${s.area}).`)}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn--red btn--sm"
                      >
                        <MessageCircle size={15} /> Prendre RDV
                      </a>
                      <a href={s.maps} target="_blank" rel="noreferrer" className="btn btn--ghost btn--sm">
                        <MapPin size={15} /> Itinéraire
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA + NEWSLETTER */}
        <section className="cta">
          <img src="/img/products/tf-square-black.webp" alt="" className="cta__float cta__float--1" />
          <img src="/img/products/prada-tortoise.webp" alt="" className="cta__float cta__float--2" />
          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <span className="eyebrow"><span className="dot" /> Prêt pour votre nouvelle paire ?</span>
            <h2>
              Trouvez la monture<br />qui vous <em>ressemble</em>
            </h2>

            <form className="cta__form" onSubmit={handleNewsletter}>
              <input
                type="email"
                required
                placeholder="Entrez votre email pour recevoir nos nouveautés..."
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value)
                  if (newsletterSent) setNewsletterSent(false)
                }}
                aria-label="Adresse email pour la newsletter"
              />
              <button type="submit" className="btn btn--red btn--sm">
                S’inscrire
              </button>
            </form>

            {newsletterSent && (
              <p className="cta__msg">Merci ! Vous êtes bien inscrit à la newsletter Lunetterie Ivo.</p>
            )}
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer__grid">
            <div>
              <a href="#top" className="brand" onClick={(e) => { e.preventDefault(); scrollToSection('#top') }}>
                <img src="/logo.svg" alt="Group Ivo" className="brand__logo" />
                <div className="brand__text">
                  <span className="brand__name">Lunetterie Ivo</span>
                  <span className="brand__tag">Destination des Stars</span>
                </div>
              </a>
              <p className="footer__about">
                Votre spécialiste et importateur de lunettes de vue, solaires et lentilles au Cameroun. Vente au détail et en gros à Douala et Yaoundé.
              </p>
              <div className="socials">
                <a href={CONTACT.facebook} target="_blank" rel="noreferrer" aria-label="Facebook Group Ivo">
                  <Store />
                </a>
                <a href={waLink('Bonjour Group Ivo')} target="_blank" rel="noreferrer" aria-label="WhatsApp Group Ivo">
                  <MessageCircle />
                </a>
                <a href={`mailto:${CONTACT.email}`} aria-label="Email Group Ivo">
                  <Mail />
                </a>
              </div>
            </div>

            <div>
              <h5>Navigation</h5>
              <ul>
                <li><a href="#categories" onClick={(e) => { e.preventDefault(); scrollToSection('#categories') }}>Catégories</a></li>
                <li><a href="#catalogue" onClick={(e) => { e.preventDefault(); scrollToSection('#catalogue') }}>Catalogue</a></li>
                <li><a href="#commander" onClick={(e) => { e.preventDefault(); scrollToSection('#commander') }}>Commander</a></li>
                <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('#services') }}>Examens & Services</a></li>
                <li><a href="#grossistes" onClick={(e) => { e.preventDefault(); scrollToSection('#grossistes') }}>Espace grossistes</a></li>
              </ul>
            </div>

            <div>
              <h5>Boutiques</h5>
              <ul>
                <li><strong>Douala</strong> — Akwa, Bd de la Liberté</li>
                <li><strong>Yaoundé</strong> — Elisa-Center</li>
                <li><Clock size={14} style={{ verticalAlign: 'middle', color: 'var(--red)', marginRight: 6 }} />Lun – Sam · 8h30 – 19h</li>
              </ul>
            </div>

            <div>
              <h5>Contact direct</h5>
              <ul className="footer__contact">
                <li><MessageCircle /> <a href={waLink('Bonjour Lunetterie Ivo')} target="_blank" rel="noreferrer">WhatsApp : {CONTACT.whatsappLabel}</a></li>
                <li><Phone /> <a href={`tel:${CONTACT.phone.replace(/\s+/g, '')}`}>{CONTACT.phone}</a></li>
                <li><Mail /> <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              </ul>
            </div>
          </div>

          <div className="footer__big" aria-hidden="true">LUNETTERIE IVO</div>

          <div className="footer__bottom">
            <span>© 2026 Lunetterie Group Ivo SARL · Douala & Yaoundé</span>
            <span>Démo vitrine — Proposition Ngounou Randy</span>
          </div>
        </div>
      </footer>

      {/* Calm Floating AI Assistant */}
      <AiAssistant />

      {/* Virtual Try-On Modal (triggered by "Try" button) */}
      <TryOnModal
        open={tryOnOpen}
        onClose={() => setTryOnOpen(false)}
        selectedProduct={tryOnProduct}
        onSelectProduct={setTryOnProduct}
      />

      {/* Drawers */}
      <SearchDrawer open={searchOpen} onClose={() => setSearchOpen(false)} />
      <FavDrawer open={favOpen} onClose={() => setFavOpen(false)} favIds={favIds} onToggleFav={toggleFav} />
    </div>
  )
}
