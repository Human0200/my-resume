<template>
  <section class="about-section" id="about">
    <div class="container">
      <div class="section-header">
        <span v-reveal="'up'" class="section-badge"><i class="fas fa-user"></i> Профиль</span>
        <h2 v-reveal="'up'" data-delay="80" class="section-heading">Обо мне</h2>
      </div>

      <div class="about-content">
        <div v-reveal="'right'" data-delay="80" class="about-card about-text">
          <div class="card-accent-line"></div>
          <p class="lead-text">
            Техник по информационным системам и Fullstack-разработчик. Имею практический опыт разработки и поддержки
            веб-приложений, уверенно работаю с PHP, JavaScript и современными фреймворками.
          </p>
          <p class="body-text">
            Специализируюсь на платформе 1С-Битрикс и Битрикс24, включая разработку кастомных модулей, приложений и
            интеграцию CRM-решений с внешними сервисами. Постоянно развиваюсь в сфере веб-технологий и архитектуры.
          </p>

          <h3>Личные качества</h3>
          <ul class="qualities-list">
            <li v-for="(item, idx) in qualities" :key="idx">
              <span class="check-icon"><i class="fas fa-check"></i></span>
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>

        <div class="about-details">
          <div
            v-for="(card, idx) in detailCards"
            :key="card.title"
            v-reveal="'up'"
            :data-delay="80 + idx * 60"
            class="detail-card"
          >
            <div class="detail-icon">
              <i :class="card.icon"></i>
            </div>
            <div class="detail-body">
              <h4>{{ card.title }}</h4>
              <p v-for="(line, lIdx) in card.lines" :key="lIdx">{{ line }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'AboutSection',
  data() {
    return {
      qualities: [
        'Ответственный и дисциплинированный подход к задачам',
        'Высокая работоспособность и быстрая адаптация к новым технологиям (Bitrix, CRM, PHP, JS)',
        'Умение самостоятельно организовывать процесс разработки и доводить задачи до результата',
        'Коммуникабельность и эффективная работа в команде',
        'Аналитическое мышление и внимательность к деталям'
      ],
      detailCards: [
        {
          icon: 'fas fa-graduation-cap',
          title: 'Образование',
          lines: [
            'Среднее проф. и неоконченное высшее',
            'РЭУ им. Г.В. Плеханова — Информационные системы / Прикладная информатика',
            'Московский финансово-промышленный университет «Синергия», Москва (2029)'
          ]
        },
        {
          icon: 'fas fa-map-marked-alt',
          title: 'Локация и переезд',
          lines: ['г. Новороссийск', 'Готов к переезду']
        },
        {
          icon: 'fas fa-passport',
          title: 'Гражданство и статус',
          lines: ['Гражданство: Россия', 'Разрешение на работу: Россия']
        },
        {
          icon: 'fas fa-car',
          title: 'Водительские права',
          lines: ['Категория B, есть личный автомобиль']
        }
      ]
    }
  }
}
</script>

<style scoped>
.about-section {
  padding: 5.5rem 0;
  background-color: var(--bg-page);
}

.about-content {
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  gap: 2rem;
  align-items: start;
}

.about-card {
  position: relative;
  background: var(--bg-surface);
  padding: 2.25rem;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-md);
  overflow: hidden;
}

.card-accent-line {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: var(--accent-gradient);
}

.lead-text {
  font-size: 1.08rem;
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: 1rem;
}

.body-text {
  color: var(--text-secondary);
  margin-bottom: 1.75rem;
}

.about-card h3 {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 1rem;
}

.qualities-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.qualities-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  color: var(--text-secondary);
  font-size: 0.96rem;
}

.check-icon {
  flex-shrink: 0;
  width: 22px;
  height: 22px;
  margin-top: 2px;
  border-radius: 6px;
  background: var(--accent-soft);
  color: var(--accent-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.72rem;
}

.about-details {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.1rem;
}

.detail-card {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  background: var(--bg-surface);
  padding: 1.35rem 1.5rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-sm);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.detail-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
  border-color: var(--border-hover);
}

.detail-icon {
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--accent-soft);
  color: var(--accent-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
}

.detail-body h4 {
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.3rem;
}

.detail-body p {
  font-size: 0.92rem;
  color: var(--text-secondary);
  line-height: 1.5;
}

.detail-body p + p {
  margin-top: 0.2rem;
}

@media (max-width: 900px) {
  .about-content {
    grid-template-columns: 1fr;
  }
}
</style>
