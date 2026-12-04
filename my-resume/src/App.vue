<template>
  <div id="app">
    <!-- Полоса прогресса прокрутки -->
    <div class="scroll-progress" :style="{ width: scrollProgress + '%' }"></div>

    <!-- Навигация -->
    <nav class="navbar" :class="{ scrolled: isScrolled }">
      <div class="container nav-container">
        <a href="#top" class="nav-brand">
          <span class="brand-dot"></span>
          <span>Антон Русаков</span>
        </a>

        <button
          class="nav-toggle"
          @click="mobileMenuOpen = !mobileMenuOpen"
          :aria-expanded="mobileMenuOpen"
          aria-label="Открыть меню"
        >
          <i :class="mobileMenuOpen ? 'fas fa-times' : 'fas fa-bars'"></i>
        </button>

        <ul class="nav-links" :class="{ open: mobileMenuOpen }">
          <li><a href="#about" @click="mobileMenuOpen = false">Обо мне</a></li>
          <li><a href="#experience" @click="mobileMenuOpen = false">Опыт</a></li>
          <li><a href="#skills" @click="mobileMenuOpen = false">Навыки</a></li>
          <li><a href="#portfolio" @click="mobileMenuOpen = false">Портфолио</a></li>
          <li><a href="#contact" class="nav-cta" @click="mobileMenuOpen = false">Связаться</a></li>
        </ul>
      </div>
    </nav>

    <!-- Фоновые декоративные орбы -->
    <div class="background-animation" aria-hidden="true">
      <div class="bg-orb bg-orb-1"></div>
      <div class="bg-orb bg-orb-2"></div>
      <div class="particles"></div>
    </div>

    <!-- Основное содержимое -->
    <main class="content-wrapper">
      <HeaderSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <PortfolioSection />
      <ContactSection />
    </main>

    <footer class="footer">
      <div class="container footer-container">
        <div class="footer-info">
          <p class="footer-name">Русаков Антон Сергеевич</p>
          <p class="footer-copy">&copy; {{ currentYear }} • Fullstack-разработчик • Новороссийск</p>
        </div>
        <div class="social-links">
          <a href="https://vk.com/antosian" target="_blank" rel="noopener" aria-label="VKontakte">
            <i class="fab fa-vk"></i>
          </a>
          <a href="https://t.me/ruant02" target="_blank" rel="noopener" aria-label="Telegram">
            <i class="fab fa-telegram-plane"></i>
          </a>
          <a href="https://github.com/Human0200" target="_blank" rel="noopener" aria-label="GitHub">
            <i class="fab fa-github"></i>
          </a>
          <a href="mailto:login00200@gmail.com" aria-label="Email">
            <i class="fas fa-envelope"></i>
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
import HeaderSection from './components/Header.vue'
import AboutSection from './components/About.vue'
import ExperienceSection from './components/Experience.vue'
import SkillsSection from './components/Skills.vue'
import PortfolioSection from './components/Portfolio.vue'
import ContactSection from './components/Contact.vue'

export default {
  name: 'App',
  components: {
    HeaderSection,
    AboutSection,
    ExperienceSection,
    SkillsSection,
    PortfolioSection,
    ContactSection
  },
  data() {
    return {
      isScrolled: false,
      scrollProgress: 0,
      mobileMenuOpen: false
    }
  },
  computed: {
    currentYear() {
      return new Date().getFullYear()
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll, { passive: true })
    this.handleScroll()
  },
  unmounted() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    handleScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      this.isScrolled = scrollTop > 40
      this.scrollProgress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0
    }
  }
}
</script>

<style>
#app {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.container {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

/* Полоса прогресса */
.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  height: 3px;
  background: var(--accent-gradient);
  z-index: 1000;
  transition: width 0.1s linear;
}

/* Навигация */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 900;
  padding: 1rem 0;
  transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.navbar.scrolled {
  padding: 0.7rem 0;
  background: rgba(11, 17, 32, 0.86);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 10px 30px rgba(2, 6, 23, 0.18);
}

.nav-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  color: #ffffff;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 700;
  font-size: 1.05rem;
  letter-spacing: -0.01em;
}

.brand-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--accent-secondary);
  box-shadow: 0 0 12px rgba(14, 165, 233, 0.85);
}

.nav-links {
  display: flex;
  align-items: center;
  list-style: none;
  gap: 1.8rem;
}

.nav-links a {
  color: rgba(255, 255, 255, 0.82);
  font-size: 0.92rem;
  font-weight: 500;
  transition: color 0.25s ease;
  position: relative;
}

.nav-links a:not(.nav-cta)::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 0;
  height: 2px;
  background: var(--accent-secondary);
  border-radius: 2px;
  transition: width 0.25s ease;
}

.nav-links a:not(.nav-cta):hover {
  color: #ffffff;
}

.nav-links a:not(.nav-cta):hover::after {
  width: 100%;
}

.nav-cta {
  padding: 0.5rem 1.15rem;
  border-radius: 999px;
  background: var(--accent-gradient);
  color: #ffffff !important;
  font-weight: 600;
  box-shadow: 0 4px 14px rgba(37, 99, 235, 0.35);
  transition: transform 0.25s ease, box-shadow 0.25s ease !important;
}

.nav-cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(37, 99, 235, 0.45);
}

.nav-toggle {
  display: none;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: #ffffff;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  font-size: 1.1rem;
  cursor: pointer;
}

/* Общие заголовки секций */
.section-header {
  text-align: center;
  margin-bottom: 3.25rem;
}

.section-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent-primary);
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 0.85rem;
}

.section-heading {
  font-size: clamp(1.85rem, 3.2vw, 2.5rem);
  font-weight: 800;
  color: var(--text-primary);
  line-height: 1.2;
}

.section-sub {
  color: var(--text-secondary);
  max-width: 580px;
  margin: 0.75rem auto 0;
  font-size: 1rem;
}

/* Фоновые эффекты */
.background-animation {
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
}

.bg-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  opacity: 0.35;
}

.bg-orb-1 {
  width: 480px;
  height: 480px;
  top: 25%;
  left: -140px;
  background: rgba(37, 99, 235, 0.14);
}

.bg-orb-2 {
  width: 520px;
  height: 520px;
  bottom: 10%;
  right: -160px;
  background: rgba(14, 165, 233, 0.14);
}

.particles {
  position: absolute;
  inset: -10%;
  background-image: radial-gradient(rgba(37, 99, 235, 0.11) 1px, transparent 1px);
  background-size: 32px 32px;
  animation: particles-move 45s linear infinite;
}

@keyframes particles-move {
  0% { transform: translate(0, 0); }
  50% { transform: translate(-32px, 32px); }
  100% { transform: translate(0, 0); }
}

.content-wrapper {
  position: relative;
  z-index: 1;
  flex: 1;
  display: flex;
  flex-direction: column;
}

/* Футер */
.footer {
  background: linear-gradient(135deg, #0b1120 0%, #132240 100%);
  color: #ffffff;
  padding: 2.5rem 0;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.footer-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
}

.footer-name {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 700;
  font-size: 1.05rem;
  margin-bottom: 0.25rem;
}

.footer-copy {
  color: rgba(255, 255, 255, 0.65);
  font-size: 0.88rem;
}

.footer .social-links {
  display: flex;
  gap: 0.85rem;
}

.footer .social-links a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #ffffff;
  font-size: 1.15rem;
  transition: all 0.25s ease;
}

.footer .social-links a:hover {
  background: var(--accent-primary);
  border-color: var(--accent-primary);
  transform: translateY(-3px);
}

@media (max-width: 768px) {
  .nav-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .nav-links {
    position: fixed;
    top: 68px;
    left: 1rem;
    right: 1rem;
    flex-direction: column;
    background: rgba(11, 17, 32, 0.96);
    backdrop-filter: blur(16px);
    padding: 1.5rem;
    border-radius: var(--radius-md);
    border: 1px solid rgba(255, 255, 255, 0.12);
    gap: 1.1rem;
    opacity: 0;
    pointer-events: none;
    transform: translateY(-10px);
    transition: all 0.25s ease;
  }

  .nav-links.open {
    opacity: 1;
    pointer-events: auto;
    transform: translateY(0);
  }

  .footer-container {
    flex-direction: column;
    text-align: center;
  }
}

/* ===== WOW-анимации появления (директива v-reveal) ===== */
.v-reveal {
  opacity: 0;
  transition: opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    filter 0.55s ease;
  will-change: opacity, transform;
}

.v-reveal[data-effect="up"] {
  transform: translateY(45px);
}

.v-reveal[data-effect="down"] {
  transform: translateY(-45px);
}

.v-reveal[data-effect="left"] {
  transform: translateX(60px);
}

.v-reveal[data-effect="right"] {
  transform: translateX(-60px);
}

.v-reveal[data-effect="zoom"] {
  transform: scale(0.88);
  filter: blur(6px);
}

.v-reveal[data-effect="flip"] {
  transform: perspective(1200px) rotateX(14deg) translateY(32px);
  filter: blur(3px);
}

.v-reveal[data-effect="blocks"] {
  position: relative;
  clip-path: inset(20% 40% 20% 40%);
  transform: scale(0.9);
  filter: blur(4px);
}

.v-reveal.in-view {
  opacity: 1;
  transform: none;
  filter: none;
  clip-path: none;
}

.v-reveal[data-effect="blocks"]::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 2;
  background: linear-gradient(105deg, transparent 40%, rgba(255, 255, 255, 0.45) 50%, transparent 60%);
  transform: translateX(-130%);
  transition: transform 0.9s ease 0.25s;
  pointer-events: none;
}

.v-reveal[data-effect="blocks"].in-view::after {
  transform: translateX(130%);
}

.v-reveal[data-effect="spin"] {
  transform: perspective(1000px) rotateY(-25deg) translateZ(-40px);
}

html.no-observer .v-reveal {
  opacity: 1 !important;
  transform: none !important;
  filter: none !important;
  clip-path: none !important;
}

@media (prefers-reduced-motion: reduce) {
  .v-reveal {
    opacity: 1 !important;
    transform: none !important;
    filter: none !important;
    transition: none !important;
    clip-path: none !important;
  }
}
</style>
