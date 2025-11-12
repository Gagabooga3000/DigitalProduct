// Mobile menu toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle) {
  mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    mobileMenuToggle.classList.toggle('active');
  });
}

// Scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all elements with data-animate attribute
document.querySelectorAll('[data-animate]').forEach(el => {
  observer.observe(el);
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// Pricing modal
const pricingModal = document.getElementById('pricingModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.querySelector('.modal-close');
const pricingButtons = document.querySelectorAll('.btn-pricing');

const planDetails = {
  start: {
    name: 'Старт',
    price: '₽990',
    period: '/месяц',
    features: [
      'До 1,000 пользователей',
      'Базовая аналитика',
      'Email поддержка',
      '10GB хранилища',
      'Базовые интеграции',
      'Мобильное приложение'
    ]
  },
  pro: {
    name: 'Профессионал',
    price: '₽2,990',
    period: '/месяц',
    features: [
      'До 10,000 пользователей',
      'Продвинутая аналитика',
      'Приоритетная поддержка',
      '100GB хранилища',
      'API доступ',
      'Расширенные интеграции',
      'Мобильное приложение',
      'Кастомные отчеты'
    ]
  },
  business: {
    name: 'Бизнес',
    price: '₽9,990',
    period: '/месяц',
    features: [
      'Безлимитные пользователи',
      'Персональная аналитика',
      'Менеджер аккаунта',
      'Безлимитное хранилище',
      'Приоритетный API',
      'Кастомные интеграции',
      'Мобильное приложение',
      'Персональные отчеты',
      'Обучение команды',
      'SLA гарантия'
    ]
  }
};

function openModal(planKey) {
  const plan = planDetails[planKey];
  if (!plan) return;

  modalBody.innerHTML = `
    <div class="plan-details">
      <h2>${plan.name}</h2>
      <div class="plan-price">
        ${plan.price}<span style="font-size: 1rem; color: #6b7280;">${plan.period}</span>
      </div>
      <ul class="plan-features">
        ${plan.features.map(feature => `<li>✓ ${feature}</li>`).join('')}
      </ul>
      <form class="plan-form" action="php/submit.php" method="POST">
        <input type="hidden" name="plan" value="${planKey}">
        <input 
          type="email" 
          name="email" 
          placeholder="Введите ваш email" 
          required
          class="email-input"
        >
        <button type="submit" class="btn-primary">
          Оформить подписку
        </button>
      </form>
    </div>
  `;

  pricingModal.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Add form submission handler
  const form = modalBody.querySelector('.plan-form');
  if (form) {
    form.addEventListener('submit', handleFormSubmit);
  }
}

function closeModal() {
  pricingModal.classList.remove('active');
  document.body.style.overflow = '';
}

pricingButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    e.preventDefault();
    const planKey = button.getAttribute('data-plan');
    openModal(planKey);
  });
});

if (modalClose) {
  modalClose.addEventListener('click', closeModal);
}

if (pricingModal) {
  pricingModal.addEventListener('click', (e) => {
    if (e.target === pricingModal || e.target.classList.contains('modal-overlay')) {
      closeModal();
    }
  });
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && pricingModal.classList.contains('active')) {
    closeModal();
  }
});

// Form submission handlers
function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const formData = new FormData(form);
  const email = formData.get('email');

  // Basic email validation
  if (!email || !email.includes('@')) {
    alert('Пожалуйста, введите корректный email адрес');
    return;
  }

  // Show loading state
  const submitButton = form.querySelector('button[type="submit"]');
  const originalText = submitButton.textContent;
  submitButton.textContent = 'Отправка...';
  submitButton.disabled = true;

  // Submit form
  fetch(form.action, {
    method: 'POST',
    body: formData
  })
  .then(response => {
    if (response.ok) {
      showSuccessMessage();
      form.reset();
      if (pricingModal.classList.contains('active')) {
        closeModal();
      }
    } else {
      throw new Error('Ошибка отправки формы');
    }
  })
  .catch(error => {
    console.error('Error:', error);
    alert('Произошла ошибка. Пожалуйста, попробуйте еще раз.');
  })
  .finally(() => {
    submitButton.textContent = originalText;
    submitButton.disabled = false;
  });
}

// Attach form handlers
const heroForm = document.getElementById('heroForm');
const ctaForm = document.getElementById('ctaForm');

if (heroForm) {
  heroForm.addEventListener('submit', handleFormSubmit);
}

if (ctaForm) {
  ctaForm.addEventListener('submit', handleFormSubmit);
}

// Success message
function showSuccessMessage() {
  const successMessage = document.getElementById('successMessage');
  if (successMessage) {
    successMessage.classList.add('active');
    setTimeout(() => {
      successMessage.classList.remove('active');
    }, 5000);
  }
}

// Header scroll effect
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
  } else {
    header.style.boxShadow = 'none';
  }
  
  lastScroll = currentScroll;
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const heroImage = document.querySelector('.main-hero-image');
  const floatingCards = document.querySelectorAll('.floating-card');
  
  if (heroImage && scrolled < window.innerHeight) {
    heroImage.style.transform = `translate(-50%, calc(-50% + ${scrolled * 0.3}px))`;
  }
  
  floatingCards.forEach((card, index) => {
    if (scrolled < window.innerHeight) {
      const speed = (index + 1) * 0.1;
      card.style.transform = `translateY(${scrolled * speed}px)`;
    }
  });
});

// Add active class to nav links on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');

function highlightNav() {
  const scrollY = window.pageYOffset;

  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', highlightNav);

