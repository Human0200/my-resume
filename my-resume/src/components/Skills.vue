<template>
  <section class="skills-section" id="skills">
    <div class="container">
      <div class="section-header">
        <span v-reveal="'up'" class="section-badge"><i class="fas fa-layer-group"></i> Стек</span>
        <h2 v-reveal="'up'" data-delay="80" class="section-heading">Навыки</h2>
      </div>

      <div class="skills-grid">
        <div v-reveal="'flip'" data-delay="100" class="skill-category">
          <div class="category-head">
            <span class="category-icon"><i class="fas fa-server"></i></span>
            <h3>Технические навыки</h3>
          </div>
          <div class="skills-list">
            <div v-for="(skill, index) in technicalSkills" :key="'tech-'+index" class="skill-item">
              <div class="skill-meta">
                <span class="skill-name">{{ skill.name }}</span>
                <span class="skill-percent">{{ skill.level }}%</span>
              </div>
              <div class="skill-bar">
                <div class="skill-level" :style="{ width: barsActive ? skill.level + '%' : '0%' }"></div>
              </div>
            </div>
          </div>
        </div>

        <div v-reveal="'flip'" data-delay="220" class="skill-category">
          <div class="category-head">
            <span class="category-icon"><i class="fas fa-code"></i></span>
            <h3>Языки программирования</h3>
          </div>
          <div class="skills-list">
            <div v-for="(skill, index) in programmingLanguages" :key="'prog-'+index" class="skill-item">
              <div class="skill-meta">
                <span class="skill-name">{{ skill.name }}</span>
                <span class="skill-percent">{{ skill.level }}%</span>
              </div>
              <div class="skill-bar">
                <div class="skill-level" :style="{ width: barsActive ? skill.level + '%' : '0%' }"></div>
              </div>
            </div>
          </div>
        </div>

        <div v-reveal="'flip'" data-delay="340" class="skill-category">
          <div class="category-head">
            <span class="category-icon"><i class="fas fa-globe"></i></span>
            <h3>Иностранные языки</h3>
          </div>
          <div class="skills-list">
            <div v-for="(skill, index) in languageSkills" :key="'lang-'+index" class="skill-item">
              <div class="skill-meta">
                <span class="skill-name">{{ skill.name }}</span>
                <span class="skill-percent">{{ skill.level }}%</span>
              </div>
              <div class="skill-bar">
                <div class="skill-level" :style="{ width: barsActive ? skill.level + '%' : '0%' }"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-reveal="'up'" data-delay="180" class="other-skills">
        <div class="category-head">
          <span class="category-icon"><i class="fas fa-tools"></i></span>
          <h3>Инструменты и технологии</h3>
        </div>
        <div class="tags">
          <span
            v-for="(skill, index) in otherSkills"
            :key="'other-'+index"
            class="tag"
            :style="{ animationDelay: `${index * 45}ms` }"
          >{{ skill }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'SkillsSection',
  data() {
    return {
      barsActive: false,
      technicalSkills: [
        { name: '1С-Битрикс', level: 75 },
        { name: 'WordPress', level: 65 },
        { name: 'Git', level: 75 },
        { name: 'Docker', level: 50 },
        { name: 'MySQL', level: 50 },
        { name: 'Linux', level: 60 }
      ],
      programmingLanguages: [
        { name: 'PHP', level: 75 },
        { name: 'JavaScript', level: 65 },
        { name: 'HTML/CSS', level: 90 },
        { name: 'C#', level: 20 },
        { name: 'Python', level: 50 },
        { name: 'SQL', level: 70 }
      ],
      languageSkills: [
        { name: 'Русский', level: 100 },
        { name: 'Английский (A2)', level: 50 }
      ],
      otherSkills: [
        'MS Office', 'Active Directory', 'Windows Server', 'Unity',
        'Blender3D', 'CVAT', 'Photoshop', 'Bootstrap', 'jQuery',
        'API', 'Bitrix Framework', 'Elementor', 'WooCommerce'
      ]
    }
  },
  mounted() {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.barsActive = true
            obs.disconnect()
          }
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(this.$el)
    this._barsObserver = observer
  },
  unmounted() {
    this._barsObserver?.disconnect()
  }
}
</script>

<style scoped>
.skills-section {
  padding: 5.5rem 0;
  background-color: var(--bg-page);
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.75rem;
  margin-bottom: 2rem;
}

.skill-category,
.other-skills {
  background: var(--bg-surface);
  padding: 1.85rem;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-sm);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.skill-category:hover,
.other-skills:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
  border-color: var(--border-hover);
}

.category-head {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1.5rem;
}

.category-icon {
  width: 40px;
  height: 40px;
  border-radius: 11px;
  background: var(--accent-soft);
  color: var(--accent-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
}

.category-head h3 {
  font-size: 1.18rem;
  font-weight: 700;
  color: var(--text-primary);
}

.skills-list {
  display: flex;
  flex-direction: column;
  gap: 1.05rem;
}

.skill-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.4rem;
}

.skill-name {
  font-weight: 600;
  font-size: 0.94rem;
  color: var(--text-primary);
}

.skill-percent {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--accent-primary);
}

.skill-bar {
  height: 8px;
  background-color: #e2e8f0;
  border-radius: 999px;
  overflow: hidden;
}

.skill-level {
  height: 100%;
  background: var(--accent-gradient);
  border-radius: 999px;
  width: 0;
  transition: width 1.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.tag {
  background-color: var(--bg-surface-soft);
  border: 1px solid var(--border-subtle);
  color: var(--text-primary);
  padding: 0.5rem 1rem;
  border-radius: 999px;
  font-size: 0.88rem;
  font-weight: 500;
  opacity: 0;
  transform: translateY(10px) scale(0.92);
  transition: all 0.25s ease;
  cursor: default;
}

.other-skills.in-view .tag {
  animation: tag-pop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

@keyframes tag-pop {
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.tag:hover {
  background: var(--accent-gradient);
  border-color: transparent;
  color: #ffffff;
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(37, 99, 235, 0.25);
}
</style>
