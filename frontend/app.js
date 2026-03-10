document.addEventListener('DOMContentLoaded', function() {
  // Glitch Text on Hero Title
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) {
    heroTitle.classList.add('glitch-text');
    setTimeout(() => heroTitle.classList.remove('glitch-text'), 1000);
  }

  // Coin Rain in Hero
  function createCoinRain() {
    const hero = document.getElementById('hero');
    if (!hero) return;
    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        const coin = document.createElement('div');
        coin.className = 'coin';
        coin.innerHTML = '🪙';
        coin.style.left = Math.random() * 100 + '%';
        coin.style.animationDelay = Math.random() * 3 + 's';
        coin.style.animationDuration = (Math.random() * 3 + 2) + 's';
        hero.appendChild(coin);
        setTimeout(() => coin.remove(), 5000);
      }, i * 200);
    }
  }
  createCoinRain();

  // Copy Contract
  const copyBtn = document.getElementById('copy-contract');
  const mascot = document.querySelector('.mascot-hero');
  if (copyBtn) {
    copyBtn.addEventListener('click', function() {
      const contract = document.getElementById('contract-address').textContent;
      navigator.clipboard.writeText(contract).then(() => {
        const bubble = document.createElement('div');
        bubble.className = 'speech-bubble';
        bubble.textContent = 'COPIED! 🐸';
        bubble.style.position = 'absolute';
        bubble.style.top = '50%';
        bubble.style.left = '50%';
        bubble.style.transform = 'translate(-50%, -50%)';
        if (mascot) mascot.parentNode.appendChild(bubble);
        setTimeout(() => bubble.remove(), 2000);
        if (mascot) mascot.style.animation = 'wiggle 0.5s';
      });
    });
  }

  // Scroll Bounce with IntersectionObserver
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('section').forEach(sec => observer.observe(sec));

  // Sticky Nav Hide/Show on Scroll
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('nav');
    if (!nav) return;
    const currentScroll = window.pageYOffset;
    if (currentScroll > lastScroll && currentScroll > 100) {
      nav.style.transform = 'translateY(-100%)';
    } else {
      nav.style.transform = 'translateY(0)';
    }
    lastScroll = currentScroll;
  });

  // Mobile Menu
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });
  }

  // Click Reactions on Buttons
  document.querySelectorAll('.brut-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      btn.classList.add('press');
      setTimeout(() => btn.classList.remove('press'), 100);
      // Burst coins
      for (let i = 0; i < 5; i++) {
        setTimeout(() => {
          const burst = document.createElement('div');
          burst.innerHTML = '🪙';
          burst.style.position = 'fixed';
          burst.style.left = e.clientX + 'px';
          burst.style.top = e.clientY + 'px';
          burst.style.pointerEvents = 'none';
          burst.style.zIndex = '1000';
          burst.style.fontSize = '20px';
          burst.style.transition = 'all 0.5s ease';
          burst.style.transform = 'translate(' + (Math.random() - 0.5) * 100 + 'px, ' + (Math.random() - 0.5) * 100 + 'px)';
          document.body.appendChild(burst);
          setTimeout(() => burst.remove(), 500);
        }, i * 50);
      }
    });
  });

  // Hover Explosions on Cards
  document.querySelectorAll('.brut-card').forEach(card => {
    card.addEventListener('mouseenter', (e) => {
      for (let i = 0; i < 5; i++) {
        setTimeout(() => {
          const spark = document.createElement('div');
          spark.innerHTML = '⭐';
          spark.style.position = 'absolute';
          spark.style.left = Math.random() * card.offsetWidth + 'px';
          spark.style.top = Math.random() * card.offsetHeight + 'px';
          spark.style.pointerEvents = 'none';
          spark.style.zIndex = '10';
          spark.style.fontSize = '20px';
          spark.style.transition = 'all 0.5s ease';
          spark.style.transform = 'translate(50px, -50px)';
          card.appendChild(spark);
          setTimeout(() => spark.remove(), 500);
        }, i * 100);
      }
    });
  });

  // Typewriter Effect for Subheadings
  function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    function type() {
      if (i < text.length) {
        element.innerHTML += text.charAt(i);
        i++;
        setTimeout(type, speed);
      }
    }
    type();
  }
  const subheadings = document.querySelectorAll('.subheading');
  const subObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const text = entry.target.dataset.text || entry.target.textContent;
        typeWriter(entry.target, text);
        subObserver.unobserve(entry.target);
      }
    });
  });
  subheadings.forEach(sub => {
    sub.dataset.text = sub.textContent;
    sub.textContent = '|';
    subObserver.observe(sub);
  });

  // Mascot Animator per Section (simple float/wiggle on view)
  const mascObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const mascot = entry.target.querySelector('.mascot');
        if (mascot) {
          mascot.classList.add('mascot-float');
          if (entry.target.id === 'community') mascot.classList.add('mascot-wiggle');
        }
      }
    });
  });
  document.querySelectorAll('section').forEach(sec => mascObserver.observe(sec));

  // FAQ Accordion
  document.querySelectorAll('.accordion-title').forEach(title => {
    title.addEventListener('click', () => {
      const content = title.nextElementSibling;
      const isOpen = content.style.maxHeight && content.style.maxHeight !== '0px';
      content.style.maxHeight = isOpen ? '0' : content.scrollHeight + 'px';
      title.querySelector('.icon').textContent = isOpen ? '+' : '−';
    });
  });
});