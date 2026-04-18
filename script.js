// ===== 네비게이션 스크롤 효과 =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== 모바일 메뉴 토글 =====
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');
navToggle.addEventListener('click', () => {
  navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
  navLinks.style.flexDirection = 'column';
  navLinks.style.position = 'absolute';
  navLinks.style.top = '70px';
  navLinks.style.right = '20px';
  navLinks.style.background = 'white';
  navLinks.style.padding = '16px 24px';
  navLinks.style.borderRadius = '12px';
  navLinks.style.boxShadow = '0 8px 40px rgba(0,0,0,0.12)';
});

// ===== 스크롤 등장 애니메이션 =====
const fadeTargets = document.querySelectorAll(
  '.gallery-card, .feature-item, .spec-card, .step-card, .process-step, .stat-item, .section-header'
);

// 각 요소에 fade-up 클래스 추가
fadeTargets.forEach((el, i) => {
  el.classList.add('fade-up');
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
});

// IntersectionObserver로 뷰포트 진입 감지
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

fadeTargets.forEach(el => observer.observe(el));

// ===== 히어로 섹션 parallax =====
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const heroImg = document.getElementById('hero-product-img');
  if (heroImg && scrollY < window.innerHeight) {
    heroImg.style.transform = `translateY(${scrollY * 0.08}px)`;
  }
});

// ===== 스펙 카드 숫자 카운트업 애니메이션 =====
function animateNumber(el, target, suffix, duration = 1200) {
  const isFloat = target % 1 !== 0;
  const start = performance.now();
  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
    const current = isFloat
      ? (eased * target).toFixed(1)
      : Math.round(eased * target);
    el.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

// 스펙 섹션 진입 시 카운트업
const specsSection = document.getElementById('specs');
let specsAnimated = false;
const specsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !specsAnimated) {
    specsAnimated = true;
    const specValues = document.querySelectorAll('.spec-value');
    const data = [
      { target: 32, suffix: ' × 40' },
      { target: 8.2, suffix: '' },
      { target: 72, suffix: '' },
      { target: 0.1, suffix: '' },
      { target: 0, suffix: 'IP68' },
      { target: 0, suffix: 'BLE' },
    ];
    specValues.forEach((el, i) => {
      if (data[i].target === 0) {
        // 텍스트만 있는 경우
        el.style.opacity = '0';
        setTimeout(() => {
          el.style.transition = 'opacity 0.6s ease';
          el.style.opacity = '1';
        }, i * 120);
      } else {
        el.textContent = '0';
        setTimeout(() => {
          animateNumber(el, data[i].target, data[i].suffix);
        }, i * 120);
      }
    });
  }
}, { threshold: 0.3 });
if (specsSection) specsObserver.observe(specsSection);

// ===== 갤러리 카드 커서 기울기 효과 =====
document.querySelectorAll('.gallery-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    card.style.transform = `perspective(800px) rotateY(${x}deg) rotateX(${-y}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s ease, box-shadow 0.35s ease';
  });
});

// ===== 네비게이션 활성 링크 하이라이트 =====
const sections = ['hero', 'product', 'design', 'sketch', 'how-to-use', 'specs', 'buy'];
const navLinkEls = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinkEls.forEach(link => link.style.color = '');
      const id = entry.target.id;
      navLinkEls.forEach(link => {
        if (link.getAttribute('href') === `#${id}`) {
          link.style.color = '#6b7a66';
          link.style.fontWeight = '500';
        } else {
          link.style.fontWeight = '400';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(id => {
  const el = document.getElementById(id);
  if (el) sectionObserver.observe(el);
});

// ===== 부드러운 앵커 스크롤 =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
      // 모바일 메뉴 닫기
      if (navLinks) navLinks.style.display = '';
    }
  });
});
