import { useEffect, useRef, useState } from 'react'

const navLinks = [
  { href: '#igry', label: 'Игры' },
  { href: '#strimery', label: 'Стримеры' },
  { href: '#programma', label: 'Программа' },
  { href: '#brendy', label: 'Бренды' },
  { href: '#kluby', label: 'Клубы' },
  { href: '#bilety', label: 'Билеты' },
]

const stats = [
  { value: 5000, suffix: '+', label: 'участников' },
  { value: 20, suffix: '+', label: 'стримеров' },
  { value: 2, suffix: '', label: 'дня фестиваля' },
]

const activities = [
  { icon: 'T', title: 'Киберспорт турниры', text: 'Сетки по CS2, PUBG и Dota 2 с живыми финалами на сцене.' },
  { icon: 'S', title: 'Стримерские шоу-матчи', text: 'Известные блогеры соберут команды и сыграют перед аудиторией.' },
  { icon: 'B', title: 'Выставка брендов', text: 'Новые девайсы, железо, игровые кресла и тестовые зоны.' },
  { icon: 'P', title: 'Конкурсы и призы', text: 'Ежечасные розыгрыши мерча, периферии и сертификатов.' },
  { icon: 'F', title: 'Фотозона', text: 'Неоновые инсталляции, косплей-уголок и контент-зоны.' },
  { icon: 'G', title: 'Фудкорт', text: 'Кофе, стритфуд и лаунж-пространство для отдыха между матчами.' },
]

const streamers = [
  { name: 'Buster', tag: 'CS2 / IRL' },
  { name: 'Bratishkin', tag: 'Variety / Show' },
  { name: 'Del1ght', tag: 'PUBG / Mobile' },
  { name: 'Sasavot', tag: 'Dota 2 / Cast' },
  { name: 'Korya', tag: 'FPS / Arena' },
  { name: 'Zubarev', tag: 'Entertainment / Live' },
]

const games = [
  { title: 'CS2', pool: '500 000 ₸', format: '5x5 LAN' },
  { title: 'PUBG', pool: '300 000 ₸', format: 'Squad Battle' },
  { title: 'Dota 2', pool: '200 000 ₸', format: '5x5 Pro-Am' },
]

const schedule = {
  day1: [
    { time: '10:00', name: 'Открытие фестиваля и старт expo-зоны', stage: 'Main Hall' },
    { time: '11:30', name: 'Квалификация CS2', stage: 'Arena Stage' },
    { time: '13:00', name: 'Панель со стримерами', stage: 'Creator Stage' },
    { time: '15:00', name: 'Шоу-матч блогеров', stage: 'Main Stage' },
    { time: '18:30', name: 'Вечерний розыгрыш призов', stage: 'Expo Stage' },
  ],
  day2: [
    { time: '10:30', name: 'Открытие второго дня и warm-up зона', stage: 'Main Hall' },
    { time: '12:00', name: 'Полуфиналы PUBG и Dota 2', stage: 'Arena Stage' },
    { time: '14:00', name: 'Meet & Greet со стримерами', stage: 'Creator Stage' },
    { time: '16:30', name: 'Гранд-финал CS2', stage: 'Main Stage' },
    { time: '19:00', name: 'Награждение и закрытие GAMEHUB', stage: 'Main Stage' },
  ],
}

const brandCategories = {
  'Железо': ['Gaming PC', 'GPU Lab', 'Console Zone', 'Laptop Arena'],
  'Периферия': ['Mouse Gear', 'Keyboard Lab', 'Headset Hub', 'Chair Zone'],
  'Банки': ['Kaspi Partner', 'Freedom Bank', 'Digital Wallet', 'Fintech Zone'],
  'Напитки': ['Energy Drink', 'Coffee Bar', 'Water Point', 'Refresh Zone'],
}

const benefits = [
  'Доступ к аудитории игроков и стримеров со всего Казахстана',
  'Промо-стойка для клуба и оффер на вступление в лигу',
  'Нетворкинг с брендами, организаторами турниров и партнёрами',
  'Приоритет в наборе команд на будущие отборочные серии GAMEHUB',
]

const tickets = [
  {
    name: 'Бесплатный',
    price: '0 ₸',
    accent: 'muted',
    features: ['Вход на выставку', 'Доступ в фан-зону', 'Участие в розыгрышах'],
  },
  {
    name: "I'm Star",
    price: '5000 ₸',
    accent: 'orange',
    features: ['Быстрый вход', 'Лучшие места у сцены', 'Подарочный мерч-пак'],
  },
  {
    name: 'VIP',
    price: '15000 ₸',
    accent: 'cyan',
    features: ['VIP lounge', 'Meet & Greet', 'Приоритет на автограф-сессии'],
  },
]

const socialLinks = [
  { label: 'TG', href: '#partnership' },
  { label: 'IG', href: '#partnership' },
  { label: 'YT', href: '#partnership' },
]

function getCountdown() {
  const target = new Date('2026-04-11T10:00:00+05:00').getTime()
  const distance = Math.max(target - Date.now(), 0)
  const days = Math.floor(distance / (1000 * 60 * 60 * 24))
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((distance / (1000 * 60)) % 60)
  const seconds = Math.floor((distance / 1000) % 60)

  return {
    days,
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  }
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeDay, setActiveDay] = useState('day1')
  const [activeBrand, setActiveBrand] = useState('Железо')
  const [countdown, setCountdown] = useState(getCountdown)
  const [clubFormStatus, setClubFormStatus] = useState('')
  const [partnerStatus, setPartnerStatus] = useState('')
  const statsSectionRef = useRef(null)
  const statRefs = useRef([])
  const cursorRef = useRef(null)

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setCountdown(getCountdown())
    }, 1000)

    return () => window.clearInterval(timerId)
  }, [])

  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.18 },
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const section = statsSectionRef.current
    if (!section || !window.CountUp) {
      return undefined
    }

    let hasAnimated = false
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            hasAnimated = true
            stats.forEach((item, index) => {
              const target = statRefs.current[index]
              if (!target) {
                return
              }

              const counter = new window.CountUp(target, item.value, {
                duration: 2.2,
                separator: ' ',
                useEasing: true,
              })

              if (!counter.error) {
                counter.start()
              }
            })
            observer.disconnect()
          }
        })
      },
      { threshold: 0.45 },
    )

    observer.observe(section)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor || window.matchMedia('(pointer: coarse)').matches) {
      return undefined
    }

    let currentX = window.innerWidth / 2
    let currentY = window.innerHeight / 2
    let targetX = currentX
    let targetY = currentY
    let frameId = 0

    const animateCursor = () => {
      currentX += (targetX - currentX) * 0.18
      currentY += (targetY - currentY) * 0.18
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`
      frameId = window.requestAnimationFrame(animateCursor)
    }

    const handleMove = (event) => {
      targetX = event.clientX
      targetY = event.clientY
    }

    const handleOver = (event) => {
      const interactive = event.target.closest('a, button, input, textarea')
      cursor.classList.toggle('cursor--active', Boolean(interactive))
    }

    window.addEventListener('mousemove', handleMove)
    document.addEventListener('mouseover', handleOver)
    frameId = window.requestAnimationFrame(animateCursor)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseover', handleOver)
      window.cancelAnimationFrame(frameId)
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const handleClubSubmit = (event) => {
    event.preventDefault()
    setClubFormStatus('Заявка отправлена. Мы свяжемся с вашим клубом для подтверждения участия.')
    event.currentTarget.reset()
  }

  const handlePartnerSubmit = (event) => {
    event.preventDefault()
    setPartnerStatus('Спасибо. Письмо для партнёрского отдела зарегистрировано.')
    event.currentTarget.reset()
  }

  return (
    <div className="page-shell">
      <div ref={cursorRef} className="cursor-glow" aria-hidden="true" />

      <header className="site-header">
        <div className="container nav-row">
          <a href="#top" className="brand-mark" onClick={closeMenu}>
            GAMEHUB
          </a>

          <nav className="nav-desktop" aria-label="Основная навигация">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a href="#bilety" className="btn btn-primary nav-ticket">
              Получить билет
            </a>
            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMenuOpen((value) => !value)}
              aria-expanded={menuOpen}
              aria-label="Открыть меню"
            >
              ☰
            </button>
          </div>
        </div>

        <div className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}>
          <div className="container mobile-menu__inner">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            ))}
            <a href="#bilety" className="btn btn-primary mobile-menu__cta" onClick={closeMenu}>
              Получить билет
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero__noise" aria-hidden="true" />
          <div className="hero__grid" aria-hidden="true" />
          <div className="container hero__content">
            <div className="hero__copy" data-reveal>
              <p className="eyebrow">Городской gaming-фестиваль</p>
              <h1>
                GAME
                <span> HUB</span>
              </h1>
              <p className="hero__meta">АЛМАТЫ / 11–12 АПРЕЛЯ</p>
              <div className="countdown-panel">
                <span>До начала осталось:</span>
                <strong>
                  {countdown.days} дней {countdown.hours}:{countdown.minutes}:{countdown.seconds}
                </strong>
              </div>
              <a href="#bilety" className="btn btn-primary btn-large">
                Получить билет
              </a>
            </div>

            <div className="hero__venue" data-reveal>
              <span>Балуан Шолак, Алматы</span>
            </div>
          </div>
        </section>

        <section className="section" id="festival">
          <div className="container two-column about-grid" data-reveal ref={statsSectionRef}>
            <div className="stats-stack">
              {stats.map((item, index) => (
                <article key={item.label} className="stat-card">
                  <div className="stat-number">
                    <span ref={(element) => { statRefs.current[index] = element }} />
                    {item.suffix}
                  </div>
                  <div className="stat-label">{item.label}</div>
                </article>
              ))}
            </div>

            <div className="about-copy">
              <p className="section-kicker">О фестивале</p>
              <h2>Два дня, где встречаются игроки, стримеры, клубы и игровые бренды.</h2>
              <p>
                GAMEHUB объединит турнирные матчи, шоу-программу с блогерами, бренд-зону и
                фан-активности в одном пространстве. Это главный офлайн-уикенд весны для
                киберспортивного сообщества Алматы.
              </p>
              <p>
                В программе финалы, live-контент, розыгрыши, клубный нетворкинг и выставка
                новинок для PC и console-аудитории.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="aktivnosti">
          <div className="container" data-reveal>
            <div className="section-head">
              <p className="section-kicker">Активности</p>
              <h2>Все, за чем стоит прийти на GAMEHUB</h2>
            </div>
            <div className="card-grid card-grid--three">
              {activities.map((activity) => (
                <article key={activity.title} className="glass-card activity-card">
                  <div className="activity-icon">{activity.icon}</div>
                  <h3>{activity.title}</h3>
                  <p>{activity.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="strimery">
          <div className="container" data-reveal>
            <div className="section-head">
              <p className="section-kicker">Стримеры</p>
              <h2>СТРИМЕРЫ И БЛОГЕРЫ</h2>
            </div>
            <div className="streamer-grid">
              {streamers.map((streamer) => (
                <article key={streamer.name} className="glass-card streamer-card">
                  <div className="streamer-card__badge">LIVE</div>
                  <h3>{streamer.name}</h3>
                  <p>{streamer.tag}</p>
                </article>
              ))}
            </div>
            <div className="inline-cta">
              <a href="#bilety" className="btn btn-primary">
                Получить билет
              </a>
            </div>
          </div>
        </section>

        <section className="section" id="igry">
          <div className="container" data-reveal>
            <div className="section-head">
              <p className="section-kicker">Игры</p>
              <h2>ИГРЫ ФЕСТИВАЛЯ</h2>
            </div>
            <div className="card-grid card-grid--three">
              {games.map((game) => (
                <article key={game.title} className="glass-card game-card">
                  <div className="game-logo">{game.title}</div>
                  <div className="game-meta">
                    <span>Призовой фонд</span>
                    <strong>{game.pool}</strong>
                  </div>
                  <span className="format-badge">{game.format}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="programma">
          <div className="container" data-reveal>
            <div className="section-head">
              <p className="section-kicker">Программа</p>
              <h2>РАСПИСАНИЕ ФЕСТИВАЛЯ</h2>
            </div>
            <div className="tab-switcher" role="tablist" aria-label="Программа фестиваля">
              <button
                type="button"
                className={activeDay === 'day1' ? 'tab-switcher__button is-active' : 'tab-switcher__button'}
                onClick={() => setActiveDay('day1')}
              >
                День 1 — 11 апреля
              </button>
              <button
                type="button"
                className={activeDay === 'day2' ? 'tab-switcher__button is-active' : 'tab-switcher__button'}
                onClick={() => setActiveDay('day2')}
              >
                День 2 — 12 апреля
              </button>
            </div>
            <div className="timeline">
              {schedule[activeDay].map((item, index) => (
                <article key={`${activeDay}-${item.time}`} className={`timeline-row ${index % 2 === 1 ? 'timeline-row--alt' : ''}`}>
                  <div className="timeline-row__time">{item.time}</div>
                  <div className="timeline-row__body">
                    <h3>{item.name}</h3>
                    <p>{item.stage}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="inline-cta">
              <a href="#bilety" className="btn btn-primary">
                Получить билет
              </a>
            </div>
          </div>
        </section>

        <section className="section section--dark" id="prizy">
          <div className="container prizes-wrap" data-reveal>
            <p className="section-kicker">Призы</p>
            <h2 className="prize-total">1 000 000 ₸</h2>
            <p className="prize-subtitle">Призовой фонд фестиваля</p>
            <div className="tiers-grid">
              <article className="glass-card tier-card">
                <span>1st</span>
                <strong>500 000 ₸</strong>
              </article>
              <article className="glass-card tier-card">
                <span>2nd</span>
                <strong>300 000 ₸</strong>
              </article>
              <article className="glass-card tier-card">
                <span>3rd</span>
                <strong>200 000 ₸</strong>
              </article>
            </div>
            <div className="inline-cta">
              <a href="#bilety" className="btn btn-primary">
                Получить билет
              </a>
            </div>
          </div>
        </section>

        <section className="section" id="brendy">
          <div className="container" data-reveal>
            <div className="section-head">
              <p className="section-kicker">Бренды</p>
              <h2>ВЫСТАВКА БРЕНДОВ</h2>
            </div>
            <div className="filter-tabs" role="tablist" aria-label="Категории брендов">
              {Object.keys(brandCategories).map((category) => (
                <button
                  key={category}
                  type="button"
                  className={activeBrand === category ? 'filter-tabs__button is-active' : 'filter-tabs__button'}
                  onClick={() => setActiveBrand(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="logo-grid">
              {brandCategories[activeBrand].map((brand) => (
                <article key={brand} className="logo-placeholder">
                  <span>{activeBrand}</span>
                  <strong>{brand}</strong>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="kluby">
          <div className="container two-column clubs-grid" data-reveal>
            <div>
              <p className="section-kicker">Клубы</p>
              <h2>Для владельцев игровых клубов</h2>
              <div className="benefits-list">
                {benefits.map((item) => (
                  <div key={item} className="benefit-item">
                    <span className="benefit-item__icon">+</span>
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <form className="glass-card form-card" onSubmit={handleClubSubmit}>
              <label>
                Название клуба
                <input type="text" name="clubName" placeholder="Arena Point" required />
              </label>
              <label>
                Город
                <input type="text" name="city" placeholder="Алматы" required />
              </label>
              <label>
                Контакт
                <input type="text" name="contact" placeholder="+7 777 000 00 00" required />
              </label>
              <label>
                Email
                <input type="email" name="email" placeholder="club@gamehub.kz" required />
              </label>
              <button type="submit" className="btn btn-primary btn-block">
                Отправить заявку
              </button>
              {clubFormStatus ? <p className="form-status">{clubFormStatus}</p> : null}
            </form>
          </div>
        </section>

        <section className="section" id="bilety">
          <div className="container" data-reveal>
            <div className="section-head section-head--center">
              <p className="section-kicker">Билеты</p>
              <h2>Выберите формат участия</h2>
            </div>
            <div className="pricing-grid">
              {tickets.map((ticket) => (
                <article key={ticket.name} className={`glass-card pricing-card pricing-card--${ticket.accent}`}>
                  <p className="pricing-card__name">{ticket.name}</p>
                  <h3>{ticket.price}</h3>
                  <div className="pricing-card__features">
                    {ticket.features.map((feature) => (
                      <p key={feature}>{feature}</p>
                    ))}
                  </div>
                  <a href="#top" className="btn btn-primary btn-block">
                    Получить билет
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--compact" id="partnership">
          <div className="container partnership-card" data-reveal>
            <p className="section-kicker">Партнёрство</p>
            <h2>Стать партнёром фестиваля</h2>
            <form className="partnership-form" onSubmit={handlePartnerSubmit}>
              <input type="email" placeholder="partner@brand.kz" aria-label="Email для партнёрства" required />
              <button type="submit" className="btn btn-primary">
                Отправить
              </button>
            </form>
            {partnerStatus ? <p className="form-status form-status--center">{partnerStatus}</p> : null}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <a href="#top" className="brand-mark">
              GAMEHUB
            </a>
            <p>11–12 апреля 2026</p>
            <p>Балуан Шолак, Алматы</p>
          </div>
          <nav className="footer-nav" aria-label="Навигация в футере">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="footer-socials">
            {socialLinks.map((social) => (
              <a key={social.label} href={social.href} aria-label={social.label}>
                {social.label}
              </a>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container">
            <p>© 2026 GAMEHUB. Все права защищены.</p>
          </div>
        </div>
      </footer>

      <a href="#bilety" className="btn btn-primary floating-ticket">
        Получить билет
      </a>
    </div>
  )
}

export default App
