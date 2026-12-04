<template>
  <section class="portfolio-section" id="portfolio">
    <div class="container">
      <div class="section-header">
        <span v-reveal="'up'" class="section-badge"><i class="fas fa-laptop-code"></i> Работы</span>
        <h2 v-reveal="'up'" data-delay="80" class="section-heading">Портфолио</h2>
        <p v-reveal="'up'" data-delay="120" class="section-sub">
          Реальные коммерческие и пет-проекты на 1С-Битрикс, WordPress и Vue.js
        </p>
      </div>

      <div v-reveal="'zoom'" data-delay="140" class="portfolio-filter">
        <button
          v-for="category in categories"
          :key="category"
          @click="activeCategory = category"
          :class="{ active: activeCategory === category }"
        >
          {{ category }}
        </button>
      </div>

      <div class="portfolio-grid">
        <div
          v-for="(project, index) in filteredProjects"
          :key="activeCategory + '-' + project.title"
          class="portfolio-item"
          @click="openModal(project)"
        >
          <div class="portfolio-image">
            <img :src="project.image" :alt="project.title" loading="lazy">
          </div>
          <div class="portfolio-overlay">
            <span class="project-tech-badge">{{ project.technology }}</span>
            <div class="overlay-bottom">
              <h3>{{ project.title }}</h3>
              <span class="overlay-more">Подробнее <i class="fas fa-arrow-right"></i></span>
            </div>
          </div>
        </div>
      </div>

      <transition name="modal-fade">
        <div v-if="selectedProject" class="portfolio-modal" @click.self="closeModal">
          <div class="modal-content" role="dialog" aria-modal="true">
            <button class="close-btn" @click="closeModal" aria-label="Закрыть">&times;</button>
            <div class="modal-header">
              <span class="modal-tech-pill">{{ selectedProject.technology }}</span>
              <h3>{{ selectedProject.title }}</h3>
            </div>
            <div class="modal-image">
              <img :src="selectedProject.image" :alt="selectedProject.title">
            </div>
            <p class="modal-desc">{{ selectedProject.description }}</p>
            <div class="modal-actions">
              <a :href="selectedProject.link" target="_blank" rel="noopener" class="modal-link">
                <span>Открыть сайт</span>
                <i class="fas fa-external-link-alt"></i>
              </a>
            </div>
          </div>
        </div>
      </transition>
    </div>
  </section>
</template>

<script>
export default {
  name: 'PortfolioSection',
  data() {
    return {
      activeCategory: 'Все',
      selectedProject: null,
      categories: ['Все', 'Bitrix', 'WordPress', 'Vue.js'],
      projects: [
        {
          title: 'Babynails',
          technology: 'Vue.js',
          category: 'Vue.js',
          image: './images/babynails.png',
          description: 'Сайт профессионального мастера по маникюру и педикюру.',
          link: 'https://babynails.ru/'
        },
        {
          title: 'Podocentr',
          technology: 'WordPress',
          category: 'WordPress',
          image: './images/podocentr.png',
          description: 'Сайт медицинского центра с возможностью онлайн-оплаты и блогом.',
          link: 'https://podocentr.by/'
        },
        {
          title: 'Lifepravo',
          technology: 'WordPress',
          category: 'WordPress',
          image: './images/lifepravo.png',
          description: 'Юридический сайт с возможностью оставить заявку на консультацию.',
          link: 'https://lifepravo.ru/'
        },
        {
          title: 'Palmira59',
          technology: '1С-Битрикс',
          category: 'Bitrix',
          image: './images/palmira.png',
          description: 'Сайт по продаже автозапчастей.',
          link: 'https://palmira59.ru/'
        },
        {
          title: 'Promportal24',
          technology: '1С-Битрикс',
          category: 'Bitrix',
          image: './images/promportal.png',
          description: 'Сайт по продаже оборудования для заводов.',
          link: 'https://promportal24.ru/'
        },
        {
          title: 'GTNT',
          technology: '1С-Битрикс',
          category: 'Bitrix',
          image: './images/gtnt.png',
          description: 'Сайт компании, предоставляющей услуги в телекоммуникационной области.',
          link: 'https://gtnt.ru/'
        },
        {
          title: 'Зонд пак',
          technology: '1С-Битрикс',
          category: 'Bitrix',
          image: './images/zond-pak.png',
          description: 'Сайт по продаже собственного оборудования для заводов.',
          link: 'https://zond-pak.bitrix24shop.ru/'
        },
        {
          title: 'Мое резюме',
          technology: 'Vue.js',
          category: 'Vue.js',
          image: './images/myresume.png',
          description: 'Персональный сайт-резюме и портфолио на Vue.js.',
          link: 'http://a0922102.xsph.ru/'
        }
      ]
    }
  },
  computed: {
    filteredProjects() {
      if (this.activeCategory === 'Все') {
        return this.projects
      }
      return this.projects.filter(project => project.category === this.activeCategory)
    }
  },
  mounted() {
    window.addEventListener('keydown', this.handleKeydown)
  },
  unmounted() {
    window.removeEventListener('keydown', this.handleKeydown)
    document.body.style.overflow = ''
  },
  methods: {
    openModal(project) {
      this.selectedProject = project
      document.body.style.overflow = 'hidden'
    },
    closeModal() {
      this.selectedProject = null
      document.body.style.overflow = ''
    },
    handleKeydown(e) {
      if (e.key === 'Escape' && this.selectedProject) {
        this.closeModal()
      }
    }
  }
}
</script>

<style scoped>
.portfolio-section {
  padding: 5.5rem 0;
  background-color: var(--bg-surface);
}

.portfolio-filter {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 2.5rem;
}

.portfolio-filter button {
  padding: 0.55rem 1.35rem;
  background: var(--bg-surface-soft);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
  border-radius: 999px;
  cursor: pointer;
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem;
  font-weight: 600;
  transition: all 0.25s ease;
}

.portfolio-filter button:hover {
  border-color: var(--border-hover);
  color: var(--accent-primary);
}

.portfolio-filter button.active {
  background: var(--accent-gradient);
  border-color: transparent;
  color: #ffffff;
  box-shadow: 0 6px 18px rgba(37, 99, 235, 0.28);
}

.portfolio-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
  gap: 1.5rem;
}

.portfolio-item {
  position: relative;
  border-radius: var(--radius-md);
  overflow: hidden;
  cursor: pointer;
  aspect-ratio: 16 / 10;
  background: #0f172a;
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-sm);
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
}

.portfolio-item:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-lg);
}

.portfolio-image {
  width: 100%;
  height: 100%;
}

.portfolio-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.portfolio-item:hover .portfolio-image img {
  transform: scale(1.06);
}

.portfolio-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.25rem;
  background: linear-gradient(
    to top,
    rgba(11, 17, 32, 0.92) 0%,
    rgba(11, 17, 32, 0.45) 45%,
    rgba(11, 17, 32, 0.15) 100%
  );
  color: #ffffff;
  transition: background 0.3s ease;
}

.project-tech-badge {
  align-self: flex-start;
  padding: 0.28rem 0.75rem;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.72);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.18);
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.74rem;
  font-weight: 500;
  color: #e0f2fe;
}

.overlay-bottom {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.75rem;
}

.overlay-bottom h3 {
  font-size: 1.18rem;
  font-weight: 700;
  margin: 0;
}

.overlay-more {
  font-size: 0.82rem;
  font-weight: 600;
  color: #7dd3fc;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  opacity: 0.85;
  transition: transform 0.25s ease, opacity 0.25s ease;
}

.portfolio-item:hover .overlay-more {
  opacity: 1;
  transform: translateX(3px);
}

/* Модальное окно */
.portfolio-modal {
  position: fixed;
  inset: 0;
  background-color: rgba(11, 17, 32, 0.78);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1.25rem;
}

.modal-content {
  background-color: var(--bg-surface);
  max-width: 780px;
  width: 100%;
  border-radius: var(--radius-lg);
  padding: 2rem;
  position: relative;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: var(--shadow-lg);
}

.close-btn {
  position: absolute;
  top: 1.1rem;
  right: 1.1rem;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--bg-surface-soft);
  border: 1px solid var(--border-subtle);
  font-size: 1.35rem;
  line-height: 1;
  cursor: pointer;
  color: var(--text-secondary);
  transition: all 0.2s ease;
}

.close-btn:hover {
  background: var(--text-primary);
  color: #ffffff;
}

.modal-header {
  padding-right: 2.5rem;
}

.modal-tech-pill {
  display: inline-block;
  padding: 0.28rem 0.75rem;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent-primary);
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  font-weight: 600;
  margin-bottom: 0.55rem;
}

.modal-content h3 {
  color: var(--text-primary);
  font-size: 1.6rem;
  font-weight: 800;
}

.modal-image {
  margin: 1.35rem 0;
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 1px solid var(--border-subtle);
}

.modal-image img {
  width: 100%;
  display: block;
}

.modal-desc {
  color: var(--text-secondary);
  font-size: 1rem;
  line-height: 1.65;
  margin-bottom: 1.5rem;
}

.modal-link {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.8rem 1.5rem;
  background: var(--accent-gradient);
  color: #ffffff;
  border-radius: 10px;
  font-weight: 600;
  box-shadow: 0 8px 20px rgba(37, 99, 235, 0.28);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.modal-link:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 26px rgba(37, 99, 235, 0.38);
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.25s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
</style>
