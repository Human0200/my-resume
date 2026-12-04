<template>
  <section class="contact-section" id="contact">
    <div class="container">
      <div class="section-header">
        <span v-reveal="'up'" class="section-badge"><i class="fas fa-paper-plane"></i> Связь</span>
        <h2 v-reveal="'up'" data-delay="80" class="section-heading">Контакты</h2>
        <p v-reveal="'up'" data-delay="120" class="section-sub">
          Открыт к интересным проектам и предложениям о сотрудничестве
        </p>
      </div>

      <div class="contact-content">
        <div v-reveal="'right'" data-delay="140" class="contact-info">
          <div class="contact-cards">
            <div class="contact-item" v-for="(item, index) in contacts" :key="index">
              <div class="icon-wrapper">
                <i :class="item.icon"></i>
              </div>
              <div class="contact-details">
                <p class="contact-label">{{ item.label }}</p>
                <a v-if="item.link" :href="item.link" target="_blank" rel="noopener">{{ item.value }}</a>
                <span v-else>{{ item.value }}</span>
              </div>
            </div>
          </div>

          <div class="social-links">
            <a
              v-for="(social, index) in socials"
              :key="'social-' + index"
              :href="social.link"
              target="_blank"
              rel="noopener"
              :aria-label="social.name"
            >
              <i :class="social.icon"></i>
            </a>
          </div>
        </div>

        <div v-reveal="'left'" data-delay="180" class="contact-form">
          <h3 class="form-title">Напишите мне</h3>
          <form @submit.prevent="sendMessage" class="message-form">
            <div class="form-group" :class="{ 'has-error': errors.name }">
              <label for="contact-name">Имя</label>
              <input
                id="contact-name"
                type="text"
                v-model="form.name"
                placeholder="Как к вам обращаться?"
                required
                @focus="clearError('name')"
              >
              <span class="error-message" v-if="errors.name">{{ errors.name }}</span>
            </div>

            <div class="form-group" :class="{ 'has-error': errors.email }">
              <label for="contact-email">Email</label>
              <input
                id="contact-email"
                type="email"
                v-model="form.email"
                placeholder="name@example.com"
                required
                @focus="clearError('email')"
              >
              <span class="error-message" v-if="errors.email">{{ errors.email }}</span>
            </div>

            <div class="form-group" :class="{ 'has-error': errors.message }">
              <label for="contact-message">Сообщение</label>
              <textarea
                id="contact-message"
                v-model="form.message"
                placeholder="Расскажите о вашей задаче или предложении..."
                required
                @focus="clearError('message')"
              ></textarea>
              <span class="error-message" v-if="errors.message">{{ errors.message }}</span>
            </div>

            <button type="submit" class="submit-btn" :disabled="isSubmitting">
              <span v-if="!isSubmitting">
                <i class="fas fa-paper-plane"></i> Отправить сообщение
              </span>
              <span v-else class="loading">
                <i class="fas fa-spinner fa-spin"></i> Отправка...
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>

    <transition name="slide">
      <div
        v-if="notification.show"
        :class="['notification', notification.type]"
        @click="hideNotification"
      >
        {{ notification.message }}
      </div>
    </transition>
  </section>
</template>

<script>
import emailjs from '@emailjs/browser'

export default {
  name: 'ContactSection',
  data() {
    return {
      contacts: [
        { icon: 'fas fa-envelope', value: 'login00200@gmail.com', link: 'mailto:login00200@gmail.com', label: 'Email' },
        { icon: 'fab fa-telegram-plane', value: '@ruant02', link: 'https://t.me/ruant02', label: 'Telegram' },
        { icon: 'fab fa-vk', value: 'vk.com/antosian', link: 'https://vk.com/antosian', label: 'VKontakte' },
        { icon: 'fab fa-github', value: 'github.com/Human0200', link: 'https://github.com/Human0200', label: 'GitHub' },
        { icon: 'fas fa-map-marker-alt', value: 'Новороссийск, Россия', label: 'Местоположение' }
      ],
      socials: [
        { name: 'VKontakte', icon: 'fab fa-vk', link: 'https://vk.com/antosian' },
        { name: 'Telegram', icon: 'fab fa-telegram-plane', link: 'https://t.me/ruant02' },
        { name: 'GitHub', icon: 'fab fa-github', link: 'https://github.com/Human0200' },
        { name: 'Email', icon: 'fas fa-envelope', link: 'mailto:login00200@gmail.com' }
      ],
      form: {
        name: '',
        email: '',
        message: ''
      },
      errors: {
        name: '',
        email: '',
        message: ''
      },
      isSubmitting: false,
      notification: {
        show: false,
        message: '',
        type: 'success'
      }
    }
  },
  methods: {
    validateForm() {
      let isValid = true

      if (!this.form.name.trim()) {
        this.errors.name = 'Пожалуйста, введите ваше имя'
        isValid = false
      }

      if (!this.form.email.trim()) {
        this.errors.email = 'Пожалуйста, введите ваш email'
        isValid = false
      } else if (!/^\S+@\S+\.\S+$/.test(this.form.email)) {
        this.errors.email = 'Пожалуйста, введите корректный email'
        isValid = false
      }

      if (!this.form.message.trim()) {
        this.errors.message = 'Пожалуйста, введите ваше сообщение'
        isValid = false
      }

      return isValid
    },
    clearError(field) {
      this.errors[field] = ''
    },
    showNotification(message, type = 'success') {
      this.notification = {
        show: true,
        message,
        type
      }
      setTimeout(() => {
        this.hideNotification()
      }, 5000)
    },
    hideNotification() {
      this.notification.show = false
    },
    async sendMessage() {
      if (!this.validateForm()) return

      this.isSubmitting = true

      try {
        const templateParams = {
          name: this.form.name,
          email: this.form.email,
          message: this.form.message,
          time: new Date().toLocaleString()
        }

        await emailjs.send(
          'service_uozg6wo',
          'template_as9lc8i',
          templateParams,
          '_qD0EhgsHlYKIYuVn'
        )

        this.showNotification('Сообщение отправлено! Я свяжусь с вами в ближайшее время.')

        this.form = {
          name: '',
          email: '',
          message: ''
        }
      } catch (error) {
        console.error('Ошибка отправки:', error)
        this.showNotification('Произошла ошибка при отправке. Пожалуйста, попробуйте позже.', 'error')
      } finally {
        this.isSubmitting = false
      }
    }
  }
}
</script>

<style scoped>
.contact-section {
  padding: 5.5rem 0;
  background-color: var(--bg-page);
  position: relative;
}

.contact-content {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 2.25rem;
  align-items: start;
}

.contact-cards {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.25rem;
  background: var(--bg-surface);
  border-radius: var(--radius-md);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-sm);
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}

.contact-item:hover {
  transform: translateX(4px);
  border-color: var(--border-hover);
  box-shadow: var(--shadow-md);
}

.icon-wrapper {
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

.contact-label {
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--text-muted);
  margin-bottom: 0.15rem;
}

.contact-details a,
.contact-details span {
  color: var(--text-primary);
  font-weight: 600;
  font-size: 0.96rem;
  transition: color 0.2s ease;
}

.contact-details a:hover {
  color: var(--accent-primary);
}

.social-links {
  display: flex;
  gap: 0.85rem;
  margin-top: 1.5rem;
}

.social-links a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  color: var(--text-primary);
  font-size: 1.15rem;
  box-shadow: var(--shadow-sm);
  transition: all 0.25s ease;
}

.social-links a:hover {
  background: var(--accent-gradient);
  border-color: transparent;
  color: #ffffff;
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(37, 99, 235, 0.28);
}

.contact-form {
  background: var(--bg-surface);
  padding: 2.25rem;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-md);
}

.form-title {
  font-size: 1.45rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: var(--text-primary);
}

.message-form {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.form-group label {
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.85rem 1rem;
  background: var(--bg-surface-soft);
  border: 1px solid var(--border-subtle);
  border-radius: 10px;
  font-family: inherit;
  font-size: 0.96rem;
  color: var(--text-primary);
  transition: border-color 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
}

.form-group textarea {
  min-height: 135px;
  resize: vertical;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  background: var(--bg-surface);
  border-color: var(--accent-primary);
  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1);
}

.has-error input,
.has-error textarea {
  border-color: #ef4444;
}

.error-message {
  color: #ef4444;
  font-size: 0.82rem;
}

.submit-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  background: var(--accent-gradient);
  color: #ffffff;
  border: none;
  padding: 0.95rem 1.5rem;
  font-family: inherit;
  font-size: 0.98rem;
  font-weight: 600;
  border-radius: 12px;
  cursor: pointer;
  box-shadow: 0 8px 22px rgba(37, 99, 235, 0.28);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 12px 28px rgba(37, 99, 235, 0.38);
}

.submit-btn:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.notification {
  position: fixed;
  bottom: 24px;
  right: 24px;
  padding: 1rem 1.5rem;
  border-radius: 12px;
  color: #ffffff;
  font-weight: 500;
  box-shadow: var(--shadow-lg);
  z-index: 1000;
  cursor: pointer;
}

.notification.success {
  background: #10b981;
}

.notification.error {
  background: #ef4444;
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateY(30px);
  opacity: 0;
}

@media (max-width: 860px) {
  .contact-content {
    grid-template-columns: 1fr;
  }
}
</style>
