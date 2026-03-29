/**
 * HII GYOZA - Interactive Script
 * Smoke animations, scroll reveals, language switching (TH/EN/ZH), mobile nav, menu popup
 */

// ===== TRANSLATIONS =====
const translations = {
  th: {
    'nav.about': 'เกี่ยวกับเรา',
    'nav.menu': 'เมนู',
    'nav.gallery': 'แกลเลอรี่',
    'nav.contact': 'ติดต่อ',
    'hero.badge': 'สูตรต้นตำหรับญี่ปุ่น',
    'hero.title1': 'Hii เกี๊ยวซ่า',
    'hero.title2': 'HII GYOZA',
    'hero.tagline': 'เกี๊ยวซ่าปั้นสด สูตรต้นตำหรับญี่ปุ่น อร่อยทุกคำ สดใหม่ทุกวัน',
    'hero.cta1': 'ดูเมนูอาหาร',
    'hero.cta2': 'ติดต่อเรา',
    'about.label': 'เกี่ยวกับเรา',
    'about.title': '<span class="gold">Hii เกี๊ยวซ่า</span> เรื่องราวของเรา',
    'about.heading': 'เกี๊ยวซ่าปั้นสด สูตรต้นตำหรับญี่ปุ่น',
    'about.desc1': 'Hii เกี๊ยวซ่า คือร้านเกี๊ยวซ่าที่ใส่ใจในทุกขั้นตอน ตั้งแต่การคัดเลือกวัตถุดิบคุณภาพ ไปจนถึงการปั้นด้วยมือทุกชิ้น เพื่อให้คุณได้ลิ้มรสความอร่อยแบบต้นตำหรับญี่ปุ่น',
    'about.desc2': 'ทุกจานปรุงสดใหม่ ใช้สูตรดั้งเดิมจากญี่ปุ่นแท้ๆ เพื่อรสชาติที่กลมกล่อม กรอบนอกนุ่มใน พร้อมเสิร์ฟด้วยน้ำจิ้มสูตรเฉพาะ',
    'about.feat1': 'ปั้นสดทุกวัน',
    'about.feat2': 'สูตรต้นตำรับญี่ปุ่น',
    'about.feat3': 'วัตถุดิบสด',
    'about.feat4': 'ราคาเข้าถึงง่าย',
    'menu.label': 'เมนูอาหาร',
    'menu.title': '<span class="gold">เมนู</span>แนะนำ',
    'menu.bestseller': '🔥 ขายดี',
    'menu.item1.title': 'เกี๊ยวซ่าดั้งเดิม',
    'menu.item1.subtitle': 'Original Gyoza',
    'menu.item1.desc': 'เกี๊ยวซ่าปั้นสดไส้หมูสูตรต้นตำหรับ ย่างกรอบทั้งสองด้าน เสิร์ฟร้อนๆ พร้อมน้ำจิ้มสูตรพิเศษ',
    'menu.item2.title': 'เกี๊ยวซ่าไส้กุ้ง',
    'menu.item2.subtitle': 'Shrimp Filled Gyoza',
    'menu.item2.desc': 'เกี๊ยวซ่าไส้กุ้งตัวใหญ่ เนื้อแน่น กรอบนอกนุ่มใน มาพร้อมกุ้งสดตัวโตเต็มคำ',
    'menu.item3.title': 'กุยช่ายทอด',
    'menu.item3.subtitle': 'Crispy Fried Chives Cakes',
    'menu.item3.desc': 'กุยช่ายทอดกรอบนอกนุ่มใน ราดซอสหวาน โรยกระเทียมเจียว เมนูทานเล่นยอดนิยม',
    'menu.item4.title': 'เมนูพิเศษ',
    'menu.item4.subtitle': 'Special Set',
    'menu.item4.desc': 'เซ็ตพิเศษรวมเมนูขายดีทั้งหมด เหมาะสำหรับทานหลายคน',
    'menu.perset': '/ ชุด',
    'menu.handmade': '🤲 ปั้นสด',
    'menu.premium': '🦐 พรีเมียม',
    'menu.popular': '⭐ ยอดนิยม',
    'menu.special': '🎁 สุดคุ้ม',
    'menu.viewfull': 'ดูรูปเต็ม',
    'gallery.label': 'แกลเลอรี่',
    'gallery.title': '<span class="gold">แกลเลอรี่</span>อาหาร',
    'contact.label': 'ติดต่อเรา',
    'contact.title': '<span class="gold">ติดต่อ</span>เรา',
    'contact.phone.title': 'โทรศัพท์',
    'contact.social.title': 'โซเชียลมีเดีย',
    'contact.social.desc': 'ติดตามเราเพื่อรับข่าวสารและโปรโมชั่น',
    'contact.location.title': 'สถานที่ตั้ง',
    'contact.location.desc': 'เปิดทุกวัน พบเราได้ที่ตลาดและอีเวนต์ต่างๆ',
    'contact.location.link': '📍 ดูแผนที่ Google Maps',
    'footer.tagline': 'เกี๊ยวซ่าปั้นสด สูตรต้นตำหรับญี่ปุ่น | Freshly Handmade Gyoza - Japanese Authentic Recipe',
  },
  en: {
    'nav.about': 'About',
    'nav.menu': 'Menu',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact',
    'hero.badge': 'Japanese Authentic Recipe',
    'hero.title1': 'Hii Gyoza',
    'hero.title2': 'HII GYOZA',
    'hero.tagline': 'Freshly handmade gyoza with authentic Japanese recipe. Delicious every bite, fresh every day.',
    'hero.cta1': 'View Menu',
    'hero.cta2': 'Contact Us',
    'about.label': 'ABOUT US',
    'about.title': '<span class="gold">Hii Gyoza</span> Our Story',
    'about.heading': 'Freshly Handmade Gyoza, Authentic Japanese Recipe',
    'about.desc1': 'Hii Gyoza is a gyoza shop that cares about every step — from selecting quality ingredients to handcrafting each piece — to bring you the authentic taste of Japanese gyoza.',
    'about.desc2': 'Every plate is freshly prepared using traditional Japanese recipes for a perfect balance of crispy outside and tender inside, served with our signature dipping sauce.',
    'about.feat1': 'Fresh Daily',
    'about.feat2': 'Japanese Recipe',
    'about.feat3': 'Fresh Ingredients',
    'about.feat4': 'Affordable Price',
    'menu.label': 'OUR MENU',
    'menu.title': '<span class="gold">Recommended</span> Menu',
    'menu.bestseller': '🔥 Best Seller',
    'menu.item1.title': 'Original Gyoza',
    'menu.item1.subtitle': 'Original Gyoza',
    'menu.item1.desc': 'Freshly handmade pork gyoza with authentic recipe, pan-fried to golden crispy perfection. Served hot with special dipping sauce.',
    'menu.item2.title': 'Shrimp Filled Gyoza',
    'menu.item2.subtitle': 'Shrimp Filled Gyoza',
    'menu.item2.desc': 'Gyoza filled with large fresh shrimp, crispy outside and tender inside. Comes with whole jumbo shrimp in every bite.',
    'menu.item3.title': 'Fried Chives Cakes',
    'menu.item3.subtitle': 'Crispy Fried Chives Cakes',
    'menu.item3.desc': 'Crispy fried chives cakes drizzled with sweet sauce and topped with fried garlic. A popular appetizer choice.',
    'menu.item4.title': 'Special Set',
    'menu.item4.subtitle': 'Special Combo',
    'menu.item4.desc': 'Special set combining all bestselling items. Perfect for sharing with friends and family.',
    'menu.perset': '/ set',
    'menu.handmade': '🤲 Handmade',
    'menu.premium': '🦐 Premium',
    'menu.popular': '⭐ Popular',
    'menu.special': '🎁 Best Value',
    'menu.viewfull': 'View Full',
    'gallery.label': 'GALLERY',
    'gallery.title': '<span class="gold">Food</span> Gallery',
    'contact.label': 'CONTACT US',
    'contact.title': '<span class="gold">Contact</span> Us',
    'contact.phone.title': 'Phone',
    'contact.social.title': 'Social Media',
    'contact.social.desc': 'Follow us for news and promotions',
    'contact.location.title': 'Location',
    'contact.location.desc': 'Open every day. Find us at markets and events.',
    'contact.location.link': '📍 View on Google Maps',
    'footer.tagline': 'Freshly Handmade Gyoza — Japanese Authentic Recipe | Hii Gyoza',
  },
  zh: {
    'nav.about': '关于我们',
    'nav.menu': '菜单',
    'nav.gallery': '图库',
    'nav.contact': '联系我们',
    'hero.badge': '日本正宗配方',
    'hero.title1': 'Hii 饺子',
    'hero.title2': 'HII GYOZA',
    'hero.tagline': '每天新鲜手工饺子，日本正宗配方，每一口都美味，每天新鲜制作。',
    'hero.cta1': '查看菜单',
    'hero.cta2': '联系我们',
    'about.label': '关于我们',
    'about.title': '<span class="gold">Hii 饺子</span> 我们的故事',
    'about.heading': '新鲜手工饺子，日本正宗配方',
    'about.desc1': 'Hii 饺子是一家注重每个细节的饺子店，从精选优质食材到手工包制每一个饺子，为您带来正宗日本饺子的味道。',
    'about.desc2': '每道菜都用传统日本配方新鲜制作，达到外酥里嫩的完美口感，搭配我们的特制蘸汁。',
    'about.feat1': '每日新鲜制作',
    'about.feat2': '日本正宗配方',
    'about.feat3': '新鲜食材',
    'about.feat4': '价格实惠',
    'menu.label': '我们的菜单',
    'menu.title': '<span class="gold">推荐</span>菜单',
    'menu.bestseller': '🔥 畅销',
    'menu.item1.title': '原味饺子',
    'menu.item1.subtitle': 'Original Gyoza',
    'menu.item1.desc': '新鲜手工猪肉饺子，采用正宗配方，煎至金黄酥脆。热腾腾搭配特制蘸汁上桌。',
    'menu.item2.title': '鲜虾饺子',
    'menu.item2.subtitle': 'Shrimp Filled Gyoza',
    'menu.item2.desc': '大个鲜虾饺子，外皮酥脆内馅鲜嫩，每一口都有整只大虾。',
    'menu.item3.title': '煎韭菜盒子',
    'menu.item3.subtitle': 'Crispy Fried Chives Cakes',
    'menu.item3.desc': '外酥内软的韭菜盒子，淋上甜酱，撒上炸蒜，是热门开胃小吃。',
    'menu.item4.title': '特别套餐',
    'menu.item4.subtitle': 'Special Set',
    'menu.item4.desc': '包含所有热销菜品的特别套餐，适合多人分享。',
    'menu.perset': '/ 份',
    'menu.handmade': '🤲 手工制作',
    'menu.premium': '🦐 精品',
    'menu.popular': '⭐ 热门',
    'menu.special': '🎁 超值',
    'menu.viewfull': '查看大图',
    'gallery.label': '图库',
    'gallery.title': '<span class="gold">美食</span>图库',
    'contact.label': '联系我们',
    'contact.title': '<span class="gold">联系</span>我们',
    'contact.phone.title': '电话',
    'contact.social.title': '社交媒体',
    'contact.social.desc': '关注我们获取最新资讯和优惠',
    'contact.location.title': '地址',
    'contact.location.desc': '每天营业，在各大市场和活动中找到我们',
    'contact.location.link': '📍 在 Google Maps 上查看',
    'footer.tagline': '每日新鲜手工饺子 — 日本正宗配方 | Hii 饺子',
  }
};

let currentLang = 'th';

// ===== LANGUAGE SWITCHING =====
function setLanguage(lang) {
  currentLang = lang;
  const t = translations[lang];

  // Update text elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      el.textContent = t[key];
    }
  });

  // Update HTML elements (with inner HTML like <span>)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (t[key]) {
      el.innerHTML = t[key];
    }
  });

  // Update html lang
  document.documentElement.lang = lang === 'zh' ? 'zh' : lang === 'en' ? 'en' : 'th';

  // Update active button
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

// ===== MENU POPUP LIGHTBOX =====
function initMenuPopup() {
  const overlay = document.getElementById('lightboxOverlay');
  const closeBtn = document.getElementById('lightboxClose');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxPrice = document.getElementById('lightboxPrice');

  function openPopup(card) {
    const imgSrc = card.getAttribute('data-popup-img');
    const titleTh = card.getAttribute('data-popup-title');
    const titleEn = card.getAttribute('data-popup-title-en');
    const titleZh = card.getAttribute('data-popup-title-zh');
    const descTh = card.getAttribute('data-popup-desc');
    const descEn = card.getAttribute('data-popup-desc-en');
    const descZh = card.getAttribute('data-popup-desc-zh');
    const price = card.getAttribute('data-popup-price');

    const title = currentLang === 'en' ? titleEn : currentLang === 'zh' ? titleZh : titleTh;
    const desc = currentLang === 'en' ? descEn : currentLang === 'zh' ? descZh : descTh;

    lightboxImg.src = imgSrc;
    lightboxImg.alt = title;
    lightboxTitle.textContent = title;
    lightboxDesc.textContent = desc;
    lightboxPrice.textContent = `฿${price}`;

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closePopup() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    // Clear image src after transition
    setTimeout(() => {
      lightboxImg.src = '';
    }, 300);
  }

  // Click on menu card image area -> open popup
  document.querySelectorAll('.menu-card').forEach(card => {
    const imgArea = card.querySelector('.menu-card-image');
    if (imgArea) {
      imgArea.addEventListener('click', () => openPopup(card));
      imgArea.style.cursor = 'pointer';
    }
  });

  closeBtn.addEventListener('click', closePopup);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closePopup();
  });

  // Keyboard ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePopup();
  });
}

// ===== SMOKE / STEAM PARTICLES =====
function createSmokeParticles(containerId, count = 6) {
  const container = document.getElementById(containerId);
  if (!container) return;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.classList.add('smoke-particle');
    const leftPos = 15 + Math.random() * 70;
    const duration = 4 + Math.random() * 4;
    const delay = Math.random() * 4;
    const drift = -30 + Math.random() * 60;
    const size = 40 + Math.random() * 50;

    particle.style.cssText = `
      left: ${leftPos}%;
      width: ${size}px;
      height: ${size}px;
      --duration: ${duration}s;
      --delay: ${delay}s;
      --drift: ${drift}px;
    `;

    container.appendChild(particle);
  }
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
  );

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    observer.observe(el);
  });
}

// ===== NAVBAR SCROLL =====
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  });
}

// ===== MOBILE MENU =====
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const overlay = document.getElementById('mobileOverlay');

  function closeMenu() {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  function toggleMenu() {
    const isOpen = navLinks.classList.contains('open');
    if (isOpen) {
      closeMenu();
    } else {
      hamburger.classList.add('active');
      navLinks.classList.add('open');
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  hamburger.addEventListener('click', toggleMenu);
  overlay.addEventListener('click', closeMenu);

  // Close on nav link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

// ===== SMOOTH SCROLL =====
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const navHeight = document.getElementById('navbar').offsetHeight;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

// ===== PARALLAX HERO =====
function initParallax() {
  const heroBg = document.querySelector('.hero-bg img');
  if (!heroBg) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroBg.style.transform = `scale(1.1) translateY(${scrolled * 0.2}px)`;
    }
  });
}

// ===== SPARKLE DECORATIONS =====
function createSparkles() {
  const hero = document.querySelector('.hero-content');
  if (!hero) return;

  for (let i = 0; i < 8; i++) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.cssText = `
      top: ${Math.random() * 100}%;
      left: ${Math.random() * 100}%;
      animation-delay: ${Math.random() * 3}s;
      animation-duration: ${2 + Math.random() * 3}s;
    `;
    hero.appendChild(sparkle);
  }
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  // Smoke particles
  createSmokeParticles('heroSmoke', 8);
  createSmokeParticles('aboutSmoke', 5);
  createSmokeParticles('menuSmoke1', 4);
  createSmokeParticles('menuSmoke2', 4);
  createSmokeParticles('menuSmoke3', 4);
  createSmokeParticles('menuSmoke4', 4);

  // Scroll reveal
  initScrollReveal();

  // Navbar
  initNavbarScroll();

  // Mobile menu
  initMobileMenu();

  // Smooth scroll
  initSmoothScroll();

  // Parallax
  initParallax();

  // Sparkle decorations
  createSparkles();

  // Menu popup lightbox
  initMenuPopup();

  // Language switcher
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setLanguage(btn.dataset.lang);
    });
  });

  // Set default language
  setLanguage('th');

  // Hide scroll indicator on scroll
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (scrollIndicator) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        scrollIndicator.style.opacity = '0';
        scrollIndicator.style.pointerEvents = 'none';
      } else {
        scrollIndicator.style.opacity = '1';
        scrollIndicator.style.pointerEvents = 'auto';
      }
    });
  }

  // Card hover subtle glow
  document.querySelectorAll('.menu-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'all 0.4s cubic-bezier(0.25,0.46,0.45,0.94)';
    });
  });
});
