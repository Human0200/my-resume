<template>
  <header class="header" id="top">
    <div class="header-bg" aria-hidden="true">
      <div class="hero-glow hero-glow-1"></div>
      <div class="hero-glow hero-glow-2"></div>
      <div class="hero-grid"></div>
    </div>

    <div class="container header-content">
      <div v-reveal="'zoom'" class="profile-image-wrap" data-delay="80">
        <div class="profile-ring"></div>
        <div class="profile-image">
          <img src="/images/profile.jpg" alt="Русаков Антон Сергеевич">
        </div>
        <div class="status-badge">
          <span class="status-pulse"></span>
          <span>Fullstack Dev</span>
        </div>
      </div>

      <div class="profile-info">
        <div v-reveal="'up'" data-delay="180">
          <div class="hero-eyebrow">
            <i class="fas fa-code"></i>
            <span>PHP • 1С-Битрикс • Vue.js • Битрикс24</span>
          </div>
          <h1>Русаков Антон <span class="name-accent">Сергеевич</span></h1>
          <p class="subtitle">Fullstack-разработчик — создаю быстрые веб-приложения, корпоративные порталы и CRM-интеграции</p>
        </div>

        <div v-reveal="'up'" data-delay="320" class="info-grid">
          <div class="info-pill">
            <i class="fas fa-birthday-cake"></i>
            <span>24 года</span>
          </div>
          <div class="info-pill">
            <i class="fas fa-map-marker-alt"></i>
            <span>Новороссийск, Россия</span>
          </div>
          <a class="info-pill info-link" href="mailto:login00200@gmail.com">
            <i class="fas fa-envelope"></i>
            <span>login00200@gmail.com</span>
          </a>
          <a class="info-pill info-link" href="https://t.me/ruant02" target="_blank" rel="noopener">
            <i class="fab fa-telegram-plane"></i>
            <span>@ruant02</span>
          </a>
          <a class="info-pill info-link" href="https://github.com/Human0200" target="_blank" rel="noopener">
            <i class="fab fa-github"></i>
            <span>Human0200</span>
          </a>
          <a class="info-pill info-link" href="https://vk.com/antosian" target="_blank" rel="noopener">
            <i class="fab fa-vk"></i>
            <span>vk.com/antosian</span>
          </a>
        </div>

        <div v-reveal="'up'" data-delay="440" class="hero-actions">
          <a href="#contact" class="btn-primary">
            <i class="fas fa-paper-plane"></i>
            <span>Написать мне</span>
          </a>
          <a href="#portfolio" class="btn-secondary">
            <i class="fas fa-briefcase"></i>
            <span>Смотреть проекты</span>
          </a>
        </div>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: 'HeaderSection'
}
</script>

<style scoped>
.header {
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #0b1120 0%, #132240 55%, #1a3260 100%);
  color: #ffffff;
  padding: 7.5rem 0 5rem;
}

.header-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.hero-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
}

.hero-glow-1 {
  width: 420px;
  height: 420px;
  top: -120px;
  right: -80px;
  background: rgba(14, 165, 233, 0.25);
}

.hero-glow-2 {
  width: 360px;
  height: 360px;
  bottom: -140px;
  left: -60px;
  background: rgba(37, 99, 235, 0.28);
}

.hero-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(circle at center, black 40%, transparent 90%);
}

.header-content {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 3.5rem;
}

.profile-image-wrap {
  position: relative;
  flex-shrink: 0;
  width: 224px;
  height: 224px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.profile-ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: linear-gradient(135deg, #38bdf8, #2563eb, #6366f1);
  opacity: 0.85;
  animation: spin-slow 14s linear infinite;
}

@keyframes spin-slow {
  to { transform: rotate(360deg); }
}

.profile-image {
  position: relative;
  width: 212px;
  height: 212px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid #0b1120;
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.45);
  background: #132240;
}

.profile-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.status-badge {
  position: absolute;
  bottom: 4px;
  left: 50%;
  transform: translateX(-50%);
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.9);
  border: 1px solid rgba(56, 189, 248, 0.45);
  backdrop-filter: blur(8px);
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.76rem;
  font-weight: 600;
  color: #e0f2fe;
  white-space: nowrap;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
}

.status-pulse {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22c55e;
  box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7);
  animation: pulse-green 2s infinite;
}

@keyframes pulse-green {
  0% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7); }
  70% { box-shadow: 0 0 0 8px rgba(34, 197, 94, 0); }
  100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
}

.profile-info {
  flex: 1;
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  background: rgba(56, 189, 248, 0.12);
  border: 1px solid rgba(56, 189, 248, 0.25);
  color: #7dd3fc;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.8rem;
  margin-bottom: 1rem;
}

.profile-info h1 {
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 800;
  line-height: 1.15;
  margin-bottom: 0.75rem;
}

.name-accent {
  background: linear-gradient(135deg, #ffffff 0%, #7dd3fc 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.subtitle {
  font-size: 1.08rem;
  color: rgba(226, 232, 240, 0.85);
  max-width: 620px;
  margin-bottom: 1.75rem;
}

.info-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
  margin-bottom: 2rem;
}

.info-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.5rem 0.95rem;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: rgba(241, 245, 249, 0.95);
  font-size: 0.9rem;
  transition: all 0.25s ease;
}

.info-pill i {
  color: #38bdf8;
  font-size: 0.95rem;
}

.info-link:hover {
  background: rgba(56, 189, 248, 0.16);
  border-color: rgba(56, 189, 248, 0.4);
  transform: translateY(-2px);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.btn-primary,
.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.85rem 1.55rem;
  border-radius: 12px;
  font-weight: 600;
  font-size: 0.95rem;
  transition: all 0.25s ease;
}

.btn-primary {
  background: var(--accent-gradient);
  color: #ffffff;
  box-shadow: 0 10px 25px rgba(37, 99, 235, 0.35);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 30px rgba(37, 99, 235, 0.45);
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: #ffffff;
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.15);
  transform: translateY(-2px);
}

@media (max-width: 860px) {
  .header {
    padding: 6.5rem 0 4rem;
  }

  .header-content {
    flex-direction: column;
    text-align: center;
    gap: 2.25rem;
  }

  .subtitle {
    margin-left: auto;
    margin-right: auto;
  }

  .info-grid,
  .hero-actions {
    justify-content: center;
  }
}
</style>
