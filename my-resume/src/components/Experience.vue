<template>
  <section class="experience-section" id="experience">
    <div class="container">
      <div class="section-header">
        <span v-reveal="'up'" class="section-badge"><i class="fas fa-briefcase"></i> Карьера</span>
        <h2 v-reveal="'up'" data-delay="80" class="section-heading">Опыт работы</h2>
        <div v-reveal="'zoom'" data-delay="140" class="total-experience">
          <i class="fas fa-clock"></i>
          <span>Общий опыт работы: <strong>{{ totalExperience }}</strong></span>
        </div>
      </div>

      <div class="timeline">
        <div
          v-for="(job, index) in jobs"
          :key="index"
          v-reveal="index % 2 === 0 ? 'right' : 'left'"
          :data-delay="index * 110"
          class="timeline-item"
        >
          <div class="timeline-node" aria-hidden="true"></div>
          <div class="timeline-card">
            <div class="timeline-top">
              <span class="timeline-period">{{ job.period }}</span>
              <span class="timeline-duration">{{ job.duration }}</span>
            </div>

            <h3>{{ job.position }}</h3>

            <div class="company-meta">
              <span class="company-name"><i class="fas fa-building"></i> {{ job.company }}</span>
              <span class="company-location"><i class="fas fa-map-marker-alt"></i> {{ job.location }}</span>
            </div>

            <p class="industry">{{ job.industry }}</p>

            <ul class="responsibilities">
              <li v-for="(responsibility, i) in job.responsibilities" :key="i">
                {{ responsibility }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ExperienceSection',
  data() {
    return {
      totalExperience: '3 года 4 месяца',
      jobs: [
        {
          period: 'Июль 2025 — настоящее время',
          duration: '1 год 3 месяца',
          position: '1С-Битрикс разработчик',
          company: 'LeadSpace',
          location: 'Пермь',
          industry: 'Информационные технологии, системная интеграция, интернет',
          responsibilities: [
            'Разработка и поддержка сайтов на 1С-Битрикс: Управление сайтом',
            'Создание и поддержка расширений и приложений для Битрикс24',
            'Программирование на PHP (D7, CRest, bx24phpsdk), JavaScript, HTML, CSS',
            'Интеграция с внешними системами (CRM, ERP, CMS)',
            'Настройка Битрикс24: аналитические отчеты, сущности CRM, бизнес-процессы'
          ]
        },
        {
          period: 'Декабрь 2023 — Июнь 2025',
          duration: '1 год 6 месяцев',
          position: '1С-Битрикс разработчик',
          company: 'АО Бэкграунд',
          location: 'Пермь, bg59.ru',
          industry: 'Информационные технологии, системная интеграция, интернет',
          responsibilities: [
            'Разработка веб-сайтов на платформе 1С-Битрикс',
            'Создание расширений и приложений для Битрикс24 (облако и коробка) и их поддержка',
            'Программирование на PHP (D7, CRest, bx24phpsdk), JavaScript (jQuery, Bootstrap), HTML, CSS',
            'Интеграция с другими системами (CRM, ERP, CMS)',
            'Управление базами данных MySQL',
            'Работа с Bitrix Framework, администрирование CentOS / BitrixVM',
            'Настройка Битрикс24: аналитические отчеты, сущности CRM, бизнес-процессы'
          ]
        },
        {
          period: 'Январь 2025 — Май 2025',
          duration: '5 месяцев',
          position: 'Веб-разработчик (WordPress)',
          company: 'VIM IT AGENCY',
          location: 'Минск',
          industry: 'Информационные технологии, системная интеграция, интернет',
          responsibilities: [
            'Разработка и поддержка сайтов на WordPress',
            'Интеграция плагинов: WooCommerce, Contact Form 7, Yoast SEO',
            'Ускорение загрузки сайта (оптимизация изображений, кэширование)',
            'Верстка и кастомизация в Elementor',
            'Настройка доменов и SSL-сертификатов'
          ]
        },
        {
          period: 'Июнь 2023 — Январь 2025',
          duration: '1 год 8 месяцев',
          position: 'Асессор / Специалист по разметке данных',
          company: 'ООО Рокет Проджект',
          location: 'Пермь, trainingdata.solutions',
          industry: 'Информационные технологии, системная интеграция, интернет',
          responsibilities: [
            'Разметка данных вручную: категоризация текста, определение объектов на изображениях',
            'Работа в CVAT и Photoshop',
            'Присвоение каждому примеру обучающей выборки соответствующего ярлыка или класса'
          ]
        }
      ]
    }
  }
}
</script>

<style scoped>
.experience-section {
  padding: 5.5rem 0;
  background-color: var(--bg-surface);
}

.total-experience {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  margin-top: 1.15rem;
  padding: 0.6rem 1.25rem;
  border-radius: 999px;
  background: var(--bg-surface-soft);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
  font-size: 0.95rem;
}

.total-experience i {
  color: var(--accent-primary);
}

.total-experience strong {
  color: var(--text-primary);
  font-weight: 700;
}

.timeline {
  position: relative;
  max-width: 980px;
  margin: 0 auto;
}

.timeline::before {
  content: '';
  position: absolute;
  width: 3px;
  background: linear-gradient(180deg, var(--accent-primary), var(--accent-secondary), rgba(14, 165, 233, 0.2));
  top: 0;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  border-radius: 3px;
}

.timeline-item {
  position: relative;
  width: 50%;
  padding: 0.75rem 2.5rem 2rem;
}

.timeline-item:nth-child(odd) {
  left: 0;
}

.timeline-item:nth-child(even) {
  left: 50%;
}

.timeline-node {
  position: absolute;
  top: 1.65rem;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--bg-surface);
  border: 4px solid var(--accent-primary);
  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.14);
  z-index: 2;
}

.timeline-item:nth-child(odd) .timeline-node {
  right: -9px;
}

.timeline-item:nth-child(even) .timeline-node {
  left: -9px;
}

.timeline-card {
  background: var(--bg-surface-soft);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 1.65rem;
  box-shadow: var(--shadow-sm);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.timeline-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
  border-color: var(--border-hover);
  background: var(--bg-surface);
}

.timeline-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.85rem;
}

.timeline-period {
  display: inline-block;
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
  background: var(--accent-gradient);
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 600;
}

.timeline-duration {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  color: var(--text-muted);
  background: var(--bg-surface);
  padding: 0.25rem 0.6rem;
  border-radius: 6px;
  border: 1px solid var(--border-subtle);
}

.timeline-card h3 {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.45rem;
}

.company-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--accent-primary);
  margin-bottom: 0.35rem;
}

.company-meta i {
  margin-right: 0.35rem;
  opacity: 0.85;
}

.company-location {
  color: var(--text-secondary);
  font-weight: 500;
}

.industry {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-bottom: 1rem;
}

.responsibilities {
  padding-left: 1.1rem;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  color: var(--text-secondary);
  font-size: 0.92rem;
}

.responsibilities li::marker {
  color: var(--accent-primary);
}

@media (max-width: 820px) {
  .timeline::before {
    left: 20px;
    transform: none;
  }

  .timeline-item {
    width: 100%;
    left: 0 !important;
    padding: 0.5rem 0 1.75rem 3.25rem;
  }

  .timeline-item:nth-child(odd) .timeline-node,
  .timeline-item:nth-child(even) .timeline-node {
    left: 12px;
    right: auto;
  }
}
</style>
