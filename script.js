// ===== אנימציית כניסה לכרטיסים =====
// פונקציה שמזהה אלמנטים שנכנסים לתצוגה ומוסיפה להם אנימציה

function animateOnScroll() {
  const cards = document.querySelectorAll('.agency-card, .summary-card, .insight-card');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target); // הפסק מעקב אחרי הכניסה הראשונה
        }
      });
    },
    { threshold: 0.15 }
  );

  // הגדר מצב התחלתי שקוף
  cards.forEach((card) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(card);
  });
}

// ===== הדגשת ניווט פעיל =====
// עוקב אחרי הסקציה הנוכחית ומדגיש את הקישור המתאים בניווט

function highlightNavOnScroll() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-bar a');

  window.addEventListener('scroll', () => {
    let currentSection = '';

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 80;
      if (window.scrollY >= sectionTop) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.style.color = '';
      link.style.borderBottomColor = '';
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.style.color = '#D4A437';
        link.style.borderBottomColor = '#D4A437';
      }
    });
  });
}

// ===== ספירה אנימטיבית של מספרים בסטטיסטיקות =====
function animateNumbers() {
  const statBoxes = document.querySelectorAll('.stat-number');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const text = target.textContent;
          const num = parseInt(text);

          // רק אם זה מספר אמיתי (לא ₪ למשל)
          if (!isNaN(num)) {
            let current = 0;
            const step = Math.ceil(num / 40);
            const timer = setInterval(() => {
              current += step;
              if (current >= num) {
                current = num;
                clearInterval(timer);
              }
              target.textContent = current + (text.includes('+') ? '+' : '') + (text.includes('%') ? '%' : '');
            }, 40);
          }

          observer.unobserve(target);
        }
      });
    },
    { threshold: 0.5 }
  );

  statBoxes.forEach((box) => observer.observe(box));
}

// ===== הפעלה בטעינת הדף =====
document.addEventListener('DOMContentLoaded', () => {
  animateOnScroll();
  highlightNavOnScroll();
  animateNumbers();
});
