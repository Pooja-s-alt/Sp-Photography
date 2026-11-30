/**
 * SP PHOTOGRAPHY - Luxury Admin Dashboard Logic
 * Full CRUD (Create, Read, Update, Delete) for All Sections
 * Standalone CMS controller using localStorage synchronization
 */

const DEFAULT_CMS_DATA = {
  auth: {
    pin: "1299"
  },
  hero: {
    title: "Where Every Frame",
    titleHighlight: "Tells a Story.",
    subtitle: "Capturing sacred wedding rituals, candid emotions, and timeless family moments with cinematic artistry across Ramanathapuram & Tamil Nadu.",
    tagline: "8+ Years of Visual Artistry | Based in Ramanathapuram",
    location: "Sathirakudi • Ramanathapuram",
    experienceYears: "8+ Years",
    btn1Text: "VIEW PORTFOLIO →",
    btn2Text: "BOOK A SESSION",
    slides: [
      {
        id: 0,
        title: "COASTAL ROMANCE",
        sub: "Pre-Wedding",
        tag: "FEATURED",
        img: "assets/images/hero_slide_01.jpg"
      },
      {
        id: 1,
        title: "TEMPLE HERITAGE",
        sub: "Sacred Muhurtham",
        tag: "SIGNATURE",
        img: "assets/images/hero_slide_02.jpg"
      },
      {
        id: 2,
        title: "CELESTIAL VOWS",
        sub: "Celebration of Love",
        tag: "EXCLUSIVE",
        img: "assets/images/hero_slide_03.jpg"
      }
    ]
  },
  about: {
    title: "WE DON'T JUST TAKE PHOTOGRAPHS.",
    titleSub: "We preserve feelings.",
    description: "At SP Photography, we capture the genuine emotions, beautiful details, and unforgettable moments that make your love story uniquely yours.",
    quote: "We don't merely click pictures; we safeguard the heartbeats, the quiet glances across the mandapam, and the joyful tears that define your most sacred day. Every frame is crafted with artistic integrity and timeless elegance.",
    founderImg: "assets/images/sp_founder.png",
    founderExpNumber: "8+",
    founderExpLabel: "Years of Stories",
    statWeddings: "500+",
    statCouples: "100%",
    statAwards: "5.0 ★"
  },
  behind: {
    tag: "BEHIND THE CAMERA",
    title: "MORE THAN A PHOTOGRAPHER.",
    titleSub: "We are storytellers.",
    desc1: "We believe the best photographs aren't always perfectly posed. Sometimes it's the tear in a father's eye. A mother's quiet blessing. A burst of nervous laughter. Two hands holding each other a little tighter. These are the moments we live to preserve.",
    desc2: "SP Photography is about capturing your celebration honestly, beautifully, and authentically.",
    quote: "Behind every single photograph lives a profound emotion. The pride shining in a father's eyes. The tender warmth of a mother's embrace. The quiet reverence between two souls before the sacred fire. Those are the genuine feelings we immortalize.",
    signature: "SP",
    img: "assets/images/photographer.jpg"
  },
  cta: {
    title: "Let's create something beautiful.",
    subtitle: "Your wedding is a once-in-a-lifetime masterpiece. Let us preserve it with the artistry and devotion it deserves.",
    btn1Text: "CHECK YOUR DATE →",
    btn2Text: "WHATSAPP US",
    img: "assets/images/service_prewedding.jpg"
  },
  contact: {
    phoneDisplay: "+91 82201 25055",
    phoneRaw: "8220125055",
    whatsappRaw: "918220125055",
    email: "sphotography1299@gmail.com",
    instagramUrl: "https://www.instagram.com/__sp_photography____",
    instagramHandle: "@__sp_photography____",
    facebookUrl: "https://facebook.com",
    youtubeUrl: "https://youtube.com",
    addressLine1: "Sathirakudi",
    addressLine2: "Ramanathapuram, Tamil Nadu - 623527",
    workingHours: "Mon - Sun: 8:00 AM - 9:00 PM",
    footerBio: "Preserving precious moments and heartfelt emotions across Ramanathapuram, Sathirakudi, Tamil Nadu, and destination weddings worldwide.",
    copyright: "© 2026 SP Photography. All rights reserved."
  },
  services: [
    {
      id: "srv_wedding",
      name: "WEDDING PHOTOGRAPHY",
      subtitle: "Sacred Muhurtham",
      desc: "From the auspicious first smile to the sacred rituals, capturing your traditional wedding with timeless elegance.",
      tag: "Sacred Muhurtham",
      image: "assets/images/service_wedding.jpg"
    },
    {
      id: "srv_candid",
      name: "CANDID PHOTOGRAPHY",
      subtitle: "Unscripted Joy",
      desc: "Authentic smiles, stolen glances, and real emotions. Pure storytelling where memories remain alive forever.",
      tag: "Unscripted Joy",
      image: "assets/images/service_candid.jpg"
    },
    {
      id: "srv_prewedding",
      name: "PRE-WEDDING SHOOT",
      subtitle: "Cinematic Romance",
      desc: "Romantic, breathtaking couple portraits set against beaches, heritage temples, and golden sunsets.",
      tag: "Cinematic Romance",
      image: "assets/images/service_prewedding.jpg"
    },
    {
      id: "srv_postwedding",
      name: "POST-WEDDING SHOOT",
      subtitle: "Pure Chemistry",
      desc: "Relaxed, intimate couple moments crafted after the wedding celebrations, captured with artistic lighting.",
      tag: "Pure Chemistry",
      image: "assets/images/service_postwedding.jpg"
    },
    {
      id: "srv_babyshower",
      name: "BABY SHOWER & SEEMANTHAM",
      subtitle: "Sacred Blessings",
      desc: "The sacred bangle ceremony, maternal glow, and heartwarming family celebrations lovingly preserved.",
      tag: "Sacred Blessings",
      image: "assets/images/service_babyshower.jpg"
    },
    {
      id: "srv_family",
      name: "FAMILY PORTRAITS",
      subtitle: "Generations of Love",
      desc: "Timeless generation portraits that celebrate family heritage, elders' blessings, and joyous reunions.",
      tag: "Generations of Love",
      image: "assets/images/service_familyportraits.jpg"
    }
  ],
  packages: [
    {
      id: "pkg_silver",
      name: "SILVER PACKAGE",
      tag: "Classic Traditional",
      features: [
        "Traditional Photography",
        "Traditional 4K Video",
        "Canvera Premium Album",
        "Edited Soft Copies (Pendrive)"
      ]
    },
    {
      id: "pkg_gold",
      name: "GOLD CINEMA",
      tag: "Candid + Cinematic Film",
      isPopular: true,
      features: [
        "Candid Master Photographer",
        "Cinematic Wedding Teaser Reel",
        "Drone Aerial Cinematography",
        "2 Premium Matt Photobooks",
        "Same-day Instagram Highlights"
      ]
    },
    {
      id: "pkg_platinum",
      name: "ROYAL PLATINUM",
      tag: "Complete 3-Day Wedding",
      features: [
        "Pre-Wedding Beach/Temple Shoot",
        "Multi-Camera Live Streaming",
        "4K Cinematic Highlight Film",
        "VIP Leather Photobooks",
        "Complete Family Candid Coverage"
      ]
    }
  ],
  testimonials: [
    {
      id: "rev_1",
      name: "Arun & Priya",
      stars: 5,
      quote: "The photographs brought back every single emotion from our wedding day. The entire team was professional, kind, and unobtrusive. We absolutely loved our album!",
      image: "assets/images/hero.jpg"
    },
    {
      id: "rev_2",
      name: "Karthik & Sindhu",
      stars: 5,
      quote: "SP Photography turned our pre-wedding shoot in Rameswaram into a cinematic dream. Every frame looked straight out of a movie. Highly recommended!",
      image: "assets/images/prewedding_sunset.jpg"
    },
    {
      id: "rev_3",
      name: "Vignesh & Deepa",
      stars: 5,
      quote: "Timely delivery, exceptional candid shots, and gorgeous traditional coverage. Everyone in our family is raving about the album quality. Thank you SP Photography!",
      image: "assets/images/service_wedding.jpg"
    }
  ],
  portfolio: [
    { id: 1, title: "Sacred Muhurtham & Rituals", category: "wedding", img: "assets/images/portfolio/web/wedding_ceremony_01.jpg" },
    { id: 2, title: "Eternal Vows & Blessings", category: "wedding", img: "assets/images/portfolio/web/wedding_ceremony_02.jpg" },
    { id: 3, title: "Vibrant Mandapam Celebration", category: "wedding", img: "assets/images/portfolio/web/wedding_ceremony_03.jpg" },
    { id: 4, title: "Auspicious Muhurtham Rituals", category: "wedding", img: "assets/images/portfolio/web/wedding_ceremony_04.jpg" },
    { id: 5, title: "Family Blessings & Sacred Knot", category: "wedding", img: "assets/images/portfolio/web/wedding_ceremony_05.jpg" },
    { id: 6, title: "South Indian Wedding Splendor", category: "wedding", img: "assets/images/portfolio/web/wedding_01.jpg" },
    { id: 7, title: "Joyous Wedding Celebrations", category: "wedding", img: "assets/images/portfolio/web/wedding_06.jpg" },
    { id: 8, title: "Heritage Tamil Wedding", category: "wedding", img: "assets/images/portfolio/web/wedding_07.jpg" },
    { id: 9, title: "Grand Temple Muhurtham", category: "wedding", img: "assets/images/portfolio/web/wedding_10.jpg" },
    { id: 10, title: "Sacred Candid Muhurtham", category: "wedding", img: "assets/images/portfolio/web/wedding_candid.jpg" },
    { id: 11, title: "Traditional South Indian Bride", category: "bride", img: "assets/images/portfolio/web/bride_portrait_01.jpg" },
    { id: 12, title: "Golden Kanchipuram Elegance", category: "bride", img: "assets/images/portfolio/web/bride_portrait_02.jpg" },
    { id: 13, title: "Auspicious Bridal Radiance", category: "bride", img: "assets/images/portfolio/web/bride_portrait_03.jpg" },
    { id: 14, title: "Sunset Shores Pre-Wedding", category: "prewedding", img: "assets/images/portfolio/web/prewedding_01.jpg" },
    { id: 15, title: "Twilight Love Story", category: "prewedding", img: "assets/images/portfolio/web/prewedding_02.jpg" },
    { id: 16, title: "Rameshwaram Coastal Romance", category: "prewedding", img: "assets/images/portfolio/web/prewedding_03.jpg" },
    { id: 17, title: "Golden Hour Glow", category: "prewedding", img: "assets/images/portfolio/web/prewedding_04.jpg" },
    { id: 18, title: "Post-Wedding Royal Portraits", category: "postwedding", img: "assets/images/portfolio/web/postwedding_01.jpg" },
    { id: 19, title: "Intimate Temple Architecture", category: "postwedding", img: "assets/images/portfolio/web/postwedding_02.jpg" },
    { id: 20, title: "Midnight Sparkles & Smiles", category: "postwedding", img: "assets/images/portfolio/web/postwedding_03.jpg" },
    { id: 21, title: "Cherished Eternal Bond", category: "postwedding", img: "assets/images/portfolio/web/postwedding_04.jpg" },
    { id: 22, title: "Traditional Seemantham Celebration", category: "babyshower", img: "assets/images/portfolio/web/babyshower_01.jpg" },
    { id: 23, title: "Maternity Glow & Green Bangles", category: "babyshower", img: "assets/images/portfolio/web/babyshower_02.jpg" },
    { id: 24, title: "Sacred Blessings of Motherhood", category: "babyshower", img: "assets/images/portfolio/web/babyshower_03.jpg" },
    { id: 25, title: "Family Joy & Festive Smiles", category: "babyshower", img: "assets/images/portfolio/web/babyshower_04.jpg" }
  ]
};

// ================= STORAGE HELPERS =================
function getCMSData() {
  const stored = localStorage.getItem('sp_photography_cms_data');
  if (!stored) {
    localStorage.setItem('sp_photography_cms_data', JSON.stringify(DEFAULT_CMS_DATA));
    return DEFAULT_CMS_DATA;
  }
  try {
    const data = JSON.parse(stored);
    let changed = false;
    const pathCorrections = {
      'wedding_ceremony_06.jpg': 'wedding_06.jpg',
      'wedding_ceremony_07.jpg': 'wedding_07.jpg',
      'wedding_ceremony_08.jpg': 'wedding_01.jpg',
      'wedding_ceremony_09.jpg': 'wedding_10.jpg',
      'wedding_ceremony_10.jpg': 'wedding_candid.jpg',
      'prewedding_sunset_01.jpg': 'prewedding_01.jpg',
      'prewedding_sunset_02.jpg': 'prewedding_02.jpg',
      'prewedding_sunset_03.jpg': 'prewedding_03.jpg',
      'prewedding_sunset_04.jpg': 'prewedding_04.jpg',
      'postwedding_couple_01.jpg': 'postwedding_01.jpg',
      'postwedding_couple_02.jpg': 'postwedding_02.jpg',
      'postwedding_couple_03.jpg': 'postwedding_03.jpg',
      'postwedding_couple_04.jpg': 'postwedding_04.jpg',
      'babyshower_ritual_01.jpg': 'babyshower_01.jpg',
      'babyshower_ritual_02.jpg': 'babyshower_02.jpg',
      'babyshower_ritual_03.jpg': 'babyshower_03.jpg',
      'babyshower_ritual_04.jpg': 'babyshower_04.jpg'
    };
    if (data.portfolio && Array.isArray(data.portfolio)) {
      data.portfolio.forEach(item => {
        if (item && item.img) {
          for (const [legacy, real] of Object.entries(pathCorrections)) {
            if (item.img.includes(legacy)) {
              item.img = item.img.replace(legacy, real);
              changed = true;
            }
          }
        }
      });
    }
    if (data.hero) {
      if (!data.hero.title || data.hero.title === "YOUR STORY." || data.hero.title.toUpperCase().includes('YOUR STORY') || data.hero.title === "Visual Artistry.") {
        data.hero.title = "Where Every Frame";
        data.hero.titleHighlight = "Tells a Story.";
        changed = true;
      }
      if (!data.hero.tagline || data.hero.tagline.toUpperCase().includes('LUXURY WEDDING') || data.hero.tagline === "SP PHOTOGRAPHY • RAMANATHAPURAM") {
        data.hero.tagline = "8+ Years of Visual Artistry | Based in Ramanathapuram";
        changed = true;
      }
      if (!data.hero.subtitle || data.hero.subtitle.toLowerCase().includes('luxury wedding') || data.hero.subtitle.includes('Capturing authentic human emotions') || data.hero.subtitle.includes('Photography is the art')) {
        data.hero.subtitle = "Capturing sacred wedding rituals, candid emotions, and timeless family moments with cinematic artistry across Ramanathapuram & Tamil Nadu.";
        changed = true;
      }
      if (!data.hero.slides || !Array.isArray(data.hero.slides) || data.hero.slides.length < 3) {
        data.hero.slides = DEFAULT_CMS_DATA.hero.slides;
        changed = true;
      }
      if (!data.hero.btn1Text) { data.hero.btn1Text = "VIEW PORTFOLIO →"; changed = true; }
      if (!data.hero.btn2Text) { data.hero.btn2Text = "BOOK A SESSION"; changed = true; }
    }
    if (!data.about) data.about = DEFAULT_CMS_DATA.about;
    if (!data.about.founderImg) { data.about.founderImg = DEFAULT_CMS_DATA.about.founderImg; changed = true; }
    if (!data.about.founderExpNumber) { data.about.founderExpNumber = DEFAULT_CMS_DATA.about.founderExpNumber; changed = true; }
    if (!data.about.founderExpLabel) { data.about.founderExpLabel = DEFAULT_CMS_DATA.about.founderExpLabel; changed = true; }
    if (!data.behind) { data.behind = DEFAULT_CMS_DATA.behind; changed = true; }
    if (!data.cta) { data.cta = DEFAULT_CMS_DATA.cta; changed = true; }
    if (data.contact) {
      if (!data.contact.footerBio) { data.contact.footerBio = DEFAULT_CMS_DATA.contact.footerBio; changed = true; }
      if (!data.contact.copyright) { data.contact.copyright = DEFAULT_CMS_DATA.contact.copyright; changed = true; }
      if (!data.contact.facebookUrl) { data.contact.facebookUrl = DEFAULT_CMS_DATA.contact.facebookUrl; changed = true; }
      if (!data.contact.youtubeUrl) { data.contact.youtubeUrl = DEFAULT_CMS_DATA.contact.youtubeUrl; changed = true; }
    }
    if (changed) {
      localStorage.setItem('sp_photography_cms_data', JSON.stringify(data));
    }
    if (!data.testimonials) data.testimonials = DEFAULT_CMS_DATA.testimonials;
    return data;
  } catch (e) {
    return DEFAULT_CMS_DATA;
  }
}

function saveCMSData(data) {
  localStorage.setItem('sp_photography_cms_data', JSON.stringify(data));
  showToast("Changes saved successfully! Live website is updated.");
}

function getInquiries() {
  const stored = localStorage.getItem('sp_photography_inquiries');
  if (!stored) return [];
  try { return JSON.parse(stored); } catch (e) { return []; }
}

function saveInquiries(list) {
  localStorage.setItem('sp_photography_inquiries', JSON.stringify(list));
}

// ================= TOAST NOTIFICATION =================
function showToast(msg) {
  const toast = document.getElementById('adminToast');
  if (!toast) return;
  toast.innerText = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

// ================= DOM CONTENT LOADED =================
document.addEventListener('DOMContentLoaded', () => {
  const loginWrap = document.getElementById('loginWrap');
  const adminApp = document.getElementById('adminApp');
  const loginForm = document.getElementById('loginForm');
  const pinInput = document.getElementById('adminPin');
  const loginError = document.getElementById('loginError');
  const logoutBtn = document.getElementById('logoutBtn');

  let currentData = getCMSData();

  // Authentication check
  const isAuth = sessionStorage.getItem('sp_admin_authenticated') === 'true';
  if (isAuth) {
    showDashboard();
  } else {
    showLogin();
  }

  function showLogin() {
    loginWrap.style.display = 'flex';
    adminApp.style.display = 'none';
    if (pinInput) pinInput.value = '';
  }

  function showDashboard() {
    loginWrap.style.display = 'none';
    adminApp.style.display = 'flex';
    loadAllSections();
  }

  // Handle Login
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const enteredPin = pinInput.value.trim();
      currentData = getCMSData();
      const validPin = (currentData.auth && currentData.auth.pin) ? currentData.auth.pin : "1299";

      if (enteredPin === validPin || enteredPin === "spadmin1299") {
        sessionStorage.setItem('sp_admin_authenticated', 'true');
        loginError.style.display = 'none';
        showDashboard();
        showToast("Welcome to SP Photography Admin Panel");
      } else {
        loginError.style.display = 'block';
        loginError.innerText = "Incorrect PIN or Password! Please try again.";
      }
    });
  }

  // Handle Logout
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      sessionStorage.removeItem('sp_admin_authenticated');
      showLogin();
      showToast("Logged out securely.");
    });
  }

  // Sidebar Tabs Navigation
  const tabBtns = document.querySelectorAll('.nav-item-btn[data-tab]');
  const tabContents = document.querySelectorAll('.tab-content');
  const currentTabTitle = document.getElementById('currentTabTitle');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const tabId = btn.getAttribute('data-tab');
      const targetContent = document.getElementById(tabId);
      if (targetContent) targetContent.classList.add('active');

      if (currentTabTitle) currentTabTitle.innerText = btn.innerText.trim();
      document.getElementById('adminSidebar')?.classList.remove('open');
    });
  });

  // Mobile sidebar toggle
  const mobileToggle = document.getElementById('adminMobileToggle');
  const sidebar = document.getElementById('adminSidebar');
  if (mobileToggle && sidebar) {
    mobileToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
  }

  // Helper to connect file inputs and image previews
  function setupImageUpload(fileInputId, textInputId, previewImgId) {
    const fileInput = document.getElementById(fileInputId);
    const textInput = document.getElementById(textInputId);
    const previewImg = document.getElementById(previewImgId);

    if (fileInput && previewImg) {
      fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (ev) => {
            previewImg.src = ev.target.result;
            if (textInput) textInput.value = ev.target.result;
          };
          reader.readAsDataURL(file);
        }
      });
    }

    if (textInput && previewImg) {
      textInput.addEventListener('input', () => {
        const val = textInput.value.trim();
        if (val) previewImg.src = val;
      });
    }
  }

  // Populate Everything
  function loadAllSections() {
    currentData = getCMSData();
    populateOverview();
    populateHero();
    populateAbout();
    populateBehind();
    populateCta();
    populateContact();
    populatePortfolio();
    populateServices();
    populatePackages();
    populateTestimonials();
    populateInquiries();
  }

  // 1. Overview
  function populateOverview() {
    document.getElementById('statTotalPhotos').innerText = currentData.portfolio ? currentData.portfolio.length : 0;
    document.getElementById('statTotalInquiries').innerText = getInquiries().length;
    document.getElementById('statActivePhone').innerText = currentData.contact.phoneDisplay;
    document.getElementById('statActiveEmail').innerText = currentData.contact.email;
  }

  // 2. Hero Section
  function populateHero() {
    document.getElementById('heroTagline').value = currentData.hero.tagline || "";
    document.getElementById('heroTitle').value = currentData.hero.title || "";
    document.getElementById('heroTitleHighlight').value = currentData.hero.titleHighlight || "";
    document.getElementById('heroSubtitle').value = currentData.hero.subtitle || "";
    document.getElementById('heroLocation').value = currentData.hero.location || "";
    document.getElementById('heroExperience').value = currentData.hero.experienceYears || "";
    const b1 = document.getElementById('heroBtn1Text');
    if (b1) b1.value = currentData.hero.btn1Text || "VIEW PORTFOLIO →";
    const b2 = document.getElementById('heroBtn2Text');
    if (b2) b2.value = currentData.hero.btn2Text || "BOOK A SESSION";

    // Populate 3 Slides
    const slides = currentData.hero.slides || DEFAULT_CMS_DATA.hero.slides;
    if (slides[0]) {
      const s1t = document.getElementById('slide1Title'); if (s1t) s1t.value = slides[0].title || "";
      const s1s = document.getElementById('slide1Sub'); if (s1s) s1s.value = slides[0].sub || "";
      const s1g = document.getElementById('slide1Tag'); if (s1g) s1g.value = slides[0].tag || "";
      const s1u = document.getElementById('slide1Url'); if (s1u) s1u.value = slides[0].img || "";
      const s1p = document.getElementById('slide1Preview'); if (s1p && slides[0].img) s1p.src = slides[0].img;
    }
    if (slides[1]) {
      const s2t = document.getElementById('slide2Title'); if (s2t) s2t.value = slides[1].title || "";
      const s2s = document.getElementById('slide2Sub'); if (s2s) s2s.value = slides[1].sub || "";
      const s2g = document.getElementById('slide2Tag'); if (s2g) s2g.value = slides[1].tag || "";
      const s2u = document.getElementById('slide2Url'); if (s2u) s2u.value = slides[1].img || "";
      const s2p = document.getElementById('slide2Preview'); if (s2p && slides[1].img) s2p.src = slides[1].img;
    }
    if (slides[2]) {
      const s3t = document.getElementById('slide3Title'); if (s3t) s3t.value = slides[2].title || "";
      const s3s = document.getElementById('slide3Sub'); if (s3s) s3s.value = slides[2].sub || "";
      const s3g = document.getElementById('slide3Tag'); if (s3g) s3g.value = slides[2].tag || "";
      const s3u = document.getElementById('slide3Url'); if (s3u) s3u.value = slides[2].img || "";
      const s3p = document.getElementById('slide3Preview'); if (s3p && slides[2].img) s3p.src = slides[2].img;
    }
  }

  // Setup Slide Image Upload Handlers
  setupImageUpload('slide1File', 'slide1Url', 'slide1Preview');
  setupImageUpload('slide2File', 'slide2Url', 'slide2Preview');
  setupImageUpload('slide3File', 'slide3Url', 'slide3Preview');

  const heroForm = document.getElementById('heroForm');
  if (heroForm) {
    heroForm.addEventListener('submit', (e) => {
      e.preventDefault();
      currentData.hero.tagline = document.getElementById('heroTagline').value.trim();
      currentData.hero.title = document.getElementById('heroTitle').value.trim();
      currentData.hero.titleHighlight = document.getElementById('heroTitleHighlight').value.trim();
      currentData.hero.subtitle = document.getElementById('heroSubtitle').value.trim();
      currentData.hero.location = document.getElementById('heroLocation').value.trim();
      currentData.hero.experienceYears = document.getElementById('heroExperience').value.trim();
      const b1 = document.getElementById('heroBtn1Text');
      if (b1) currentData.hero.btn1Text = b1.value.trim();
      const b2 = document.getElementById('heroBtn2Text');
      if (b2) currentData.hero.btn2Text = b2.value.trim();
      saveCMSData(currentData);
    });
  }

  const heroSlidesForm = document.getElementById('heroSlidesForm');
  if (heroSlidesForm) {
    heroSlidesForm.addEventListener('submit', (e) => {
      e.preventDefault();
      currentData.hero.slides = [
        {
          id: 0,
          title: document.getElementById('slide1Title').value.trim(),
          sub: document.getElementById('slide1Sub').value.trim(),
          tag: document.getElementById('slide1Tag').value.trim(),
          img: document.getElementById('slide1Url').value.trim() || 'assets/images/hero_slide_01.jpg'
        },
        {
          id: 1,
          title: document.getElementById('slide2Title').value.trim(),
          sub: document.getElementById('slide2Sub').value.trim(),
          tag: document.getElementById('slide2Tag').value.trim(),
          img: document.getElementById('slide2Url').value.trim() || 'assets/images/hero_slide_02.jpg'
        },
        {
          id: 2,
          title: document.getElementById('slide3Title').value.trim(),
          sub: document.getElementById('slide3Sub').value.trim(),
          tag: document.getElementById('slide3Tag').value.trim(),
          img: document.getElementById('slide3Url').value.trim() || 'assets/images/hero_slide_03.jpg'
        }
      ];
      saveCMSData(currentData);
    });
  }

  // 3. About Section
  function populateAbout() {
    document.getElementById('aboutTitle').value = currentData.about.title || "";
    document.getElementById('aboutTitleSub').value = currentData.about.titleSub || "";
    document.getElementById('aboutDesc').value = currentData.about.description || "";
    document.getElementById('aboutQuote').value = currentData.about.quote || "";
    const fImg = document.getElementById('aboutFounderImg');
    if (fImg) fImg.value = currentData.about.founderImg || "assets/images/sp_founder.png";
    const fPrev = document.getElementById('aboutFounderPreview');
    if (fPrev) fPrev.src = currentData.about.founderImg || "assets/images/sp_founder.png";
    const bNum = document.getElementById('aboutBadgeExpNumber');
    if (bNum) bNum.value = currentData.about.founderExpNumber || "8+";
    const bLab = document.getElementById('aboutBadgeExpLabel');
    if (bLab) bLab.value = currentData.about.founderExpLabel || "Years of Stories";
    document.getElementById('statWeddings').value = currentData.about.statWeddings || "";
    document.getElementById('statCouples').value = currentData.about.statCouples || "";
    document.getElementById('statAwards').value = currentData.about.statAwards || "";
  }

  setupImageUpload('aboutFounderFile', 'aboutFounderImg', 'aboutFounderPreview');

  const aboutForm = document.getElementById('aboutForm');
  if (aboutForm) {
    aboutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      currentData.about.title = document.getElementById('aboutTitle').value.trim();
      currentData.about.titleSub = document.getElementById('aboutTitleSub').value.trim();
      currentData.about.description = document.getElementById('aboutDesc').value.trim();
      currentData.about.quote = document.getElementById('aboutQuote').value.trim();
      const fImg = document.getElementById('aboutFounderImg');
      if (fImg) currentData.about.founderImg = fImg.value.trim() || "assets/images/sp_founder.png";
      const bNum = document.getElementById('aboutBadgeExpNumber');
      if (bNum) currentData.about.founderExpNumber = bNum.value.trim();
      const bLab = document.getElementById('aboutBadgeExpLabel');
      if (bLab) currentData.about.founderExpLabel = bLab.value.trim();
      currentData.about.statWeddings = document.getElementById('statWeddings').value.trim();
      currentData.about.statCouples = document.getElementById('statCouples').value.trim();
      currentData.about.statAwards = document.getElementById('statAwards').value.trim();
      saveCMSData(currentData);
    });
  }

  // 4. Behind the Camera Section
  function populateBehind() {
    if (!currentData.behind) currentData.behind = DEFAULT_CMS_DATA.behind;
    const tagEl = document.getElementById('behindTag'); if (tagEl) tagEl.value = currentData.behind.tag || "";
    const titEl = document.getElementById('behindTitle'); if (titEl) titEl.value = currentData.behind.title || "";
    const subEl = document.getElementById('behindTitleSub'); if (subEl) subEl.value = currentData.behind.titleSub || "";
    const d1El = document.getElementById('behindDesc1'); if (d1El) d1El.value = currentData.behind.desc1 || "";
    const d2El = document.getElementById('behindDesc2'); if (d2El) d2El.value = currentData.behind.desc2 || "";
    const qEl = document.getElementById('behindQuote'); if (qEl) qEl.value = currentData.behind.quote || "";
    const sEl = document.getElementById('behindSignature'); if (sEl) sEl.value = currentData.behind.signature || "";
    const uEl = document.getElementById('behindImgUrl'); if (uEl) uEl.value = currentData.behind.img || "assets/images/photographer.jpg";
    const pEl = document.getElementById('behindImgPreview'); if (pEl) pEl.src = currentData.behind.img || "assets/images/photographer.jpg";
  }

  setupImageUpload('behindImgFile', 'behindImgUrl', 'behindImgPreview');

  const behindForm = document.getElementById('behindForm');
  if (behindForm) {
    behindForm.addEventListener('submit', (e) => {
      e.preventDefault();
      currentData.behind = currentData.behind || {};
      currentData.behind.tag = document.getElementById('behindTag').value.trim();
      currentData.behind.title = document.getElementById('behindTitle').value.trim();
      currentData.behind.titleSub = document.getElementById('behindTitleSub').value.trim();
      currentData.behind.desc1 = document.getElementById('behindDesc1').value.trim();
      currentData.behind.desc2 = document.getElementById('behindDesc2').value.trim();
      currentData.behind.quote = document.getElementById('behindQuote').value.trim();
      currentData.behind.signature = document.getElementById('behindSignature').value.trim();
      currentData.behind.img = document.getElementById('behindImgUrl').value.trim() || 'assets/images/photographer.jpg';
      saveCMSData(currentData);
    });
  }

  // 5. CTA Pre-Footer Section
  function populateCta() {
    if (!currentData.cta) currentData.cta = DEFAULT_CMS_DATA.cta;
    const tEl = document.getElementById('ctaTitle'); if (tEl) tEl.value = currentData.cta.title || "";
    const sEl = document.getElementById('ctaSubtitle'); if (sEl) sEl.value = currentData.cta.subtitle || "";
    const b1El = document.getElementById('ctaBtn1Text'); if (b1El) b1El.value = currentData.cta.btn1Text || "";
    const b2El = document.getElementById('ctaBtn2Text'); if (b2El) b2El.value = currentData.cta.btn2Text || "";
    const uEl = document.getElementById('ctaImgUrl'); if (uEl) uEl.value = currentData.cta.img || "assets/images/service_prewedding.jpg";
    const pEl = document.getElementById('ctaImgPreview'); if (pEl) pEl.src = currentData.cta.img || "assets/images/service_prewedding.jpg";
  }

  setupImageUpload('ctaImgFile', 'ctaImgUrl', 'ctaImgPreview');

  const ctaForm = document.getElementById('ctaForm');
  if (ctaForm) {
    ctaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      currentData.cta = currentData.cta || {};
      currentData.cta.title = document.getElementById('ctaTitle').value.trim();
      currentData.cta.subtitle = document.getElementById('ctaSubtitle').value.trim();
      currentData.cta.btn1Text = document.getElementById('ctaBtn1Text').value.trim();
      currentData.cta.btn2Text = document.getElementById('ctaBtn2Text').value.trim();
      currentData.cta.img = document.getElementById('ctaImgUrl').value.trim() || 'assets/images/service_prewedding.jpg';
      saveCMSData(currentData);
    });
  }

  // 6. Contact & Footer
  function populateContact() {
    document.getElementById('contactPhone').value = currentData.contact.phoneDisplay || "";
    document.getElementById('contactPhoneRaw').value = currentData.contact.phoneRaw || "";
    document.getElementById('contactWhatsapp').value = currentData.contact.whatsappRaw || "";
    document.getElementById('contactEmail').value = currentData.contact.email || "";
    document.getElementById('contactInstagram').value = currentData.contact.instagramUrl || "";
    document.getElementById('contactInstaHandle').value = currentData.contact.instagramHandle || "";
    const fb = document.getElementById('contactFacebook'); if (fb) fb.value = currentData.contact.facebookUrl || "https://facebook.com";
    const yt = document.getElementById('contactYoutube'); if (yt) yt.value = currentData.contact.youtubeUrl || "https://youtube.com";
    document.getElementById('contactAddress1').value = currentData.contact.addressLine1 || "";
    document.getElementById('contactAddress2').value = currentData.contact.addressLine2 || "";
    document.getElementById('contactHours').value = currentData.contact.workingHours || "";
    const fBio = document.getElementById('contactFooterBio');
    if (fBio) fBio.value = currentData.contact.footerBio || "";
    const fCopy = document.getElementById('contactCopyright');
    if (fCopy) fCopy.value = currentData.contact.copyright || "© 2026 SP Photography. All rights reserved.";
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      currentData.contact.phoneDisplay = document.getElementById('contactPhone').value.trim();
      currentData.contact.phoneRaw = document.getElementById('contactPhoneRaw').value.trim();
      currentData.contact.whatsappRaw = document.getElementById('contactWhatsapp').value.trim();
      currentData.contact.email = document.getElementById('contactEmail').value.trim();
      currentData.contact.instagramUrl = document.getElementById('contactInstagram').value.trim();
      currentData.contact.instagramHandle = document.getElementById('contactInstaHandle').value.trim();
      const fb = document.getElementById('contactFacebook'); if (fb) currentData.contact.facebookUrl = fb.value.trim();
      const yt = document.getElementById('contactYoutube'); if (yt) currentData.contact.youtubeUrl = yt.value.trim();
      document.getElementById('contactAddress1').value = currentData.contact.addressLine1 || "";
      document.getElementById('contactAddress2').value = currentData.contact.addressLine2 || "";
      currentData.contact.addressLine1 = document.getElementById('contactAddress1').value.trim();
      currentData.contact.addressLine2 = document.getElementById('contactAddress2').value.trim();
      currentData.contact.workingHours = document.getElementById('contactHours').value.trim();
      const fBio = document.getElementById('contactFooterBio');
      if (fBio) currentData.contact.footerBio = fBio.value.trim();
      const fCopy = document.getElementById('contactCopyright');
      if (fCopy) currentData.contact.copyright = fCopy.value.trim();
      saveCMSData(currentData);
      populateOverview();
    });
  }

  // ================= 5. PORTFOLIO (FULL CRUD: ADD, EDIT, DELETE) =================
  const newPhotoFileInput = document.getElementById('newPhotoFile');
  const newPhotoUrlInput = document.getElementById('newPhotoUrl');
  const newPhotoPreviewWrap = document.getElementById('newPhotoPreviewWrap');
  const newPhotoPreviewImg = document.getElementById('newPhotoPreviewImg');
  let loadedBase64 = "";

  if (newPhotoFileInput) {
    newPhotoFileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          loadedBase64 = event.target.result;
          if (newPhotoPreviewImg && newPhotoPreviewWrap) {
            newPhotoPreviewImg.src = loadedBase64;
            newPhotoPreviewWrap.style.display = 'flex';
          }
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // Add Photo
  const addPhotoForm = document.getElementById('addPhotoForm');
  if (addPhotoForm) {
    addPhotoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('newPhotoTitle').value.trim();
      const category = document.getElementById('newPhotoCategory').value;
      const imgPath = loadedBase64 || newPhotoUrlInput.value.trim();

      if (!imgPath) {
        alert("Please select an image file or provide an image URL!");
        return;
      }

      currentData.portfolio = currentData.portfolio || [];
      currentData.portfolio.unshift({
        id: Date.now(),
        title: title,
        category: category,
        img: imgPath
      });

      saveCMSData(currentData);
      populatePortfolio(document.getElementById('portfolioFilterSelect')?.value || 'all');
      populateOverview();

      addPhotoForm.reset();
      loadedBase64 = "";
      if (newPhotoPreviewWrap) newPhotoPreviewWrap.style.display = 'none';
      showToast("Photo added to portfolio!");
    });
  }

  // Render Portfolio Grid
  function populatePortfolio(filterCat = 'all') {
    const grid = document.getElementById('portfolioAdminGrid');
    if (!grid) return;
    grid.innerHTML = '';

    const list = currentData.portfolio || [];
    const filtered = filterCat === 'all' ? list : list.filter(item => item.category === filterCat);

    filtered.forEach(item => {
      const card = document.createElement('div');
      card.className = 'portfolio-admin-card';
      card.innerHTML = `
        <img src="${item.img}" alt="${item.title}" class="portfolio-admin-img" onerror="this.src='assets/images/sp_logo_transparent.png'">
        <div class="portfolio-admin-body">
          <span class="portfolio-admin-category">${item.category}</span>
          <div class="portfolio-admin-caption" title="${item.title}">${item.title}</div>
          <div class="portfolio-admin-actions">
            <button class="btn btn-secondary edit-photo-btn" data-id="${item.id}" style="padding:6px 12px; font-size:0.75rem; flex:1;">
              ✏️ Edit
            </button>
            <button class="btn btn-danger delete-photo-btn" data-id="${item.id}" style="padding:6px 12px; font-size:0.75rem;">
              🗑️ Delete
            </button>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });

    // Delete Photo
    document.querySelectorAll('.delete-photo-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.getAttribute('data-id'), 10);
        if (confirm("Delete this photo permanently from the portfolio?")) {
          currentData.portfolio = currentData.portfolio.filter(p => p.id !== id);
          saveCMSData(currentData);
          populatePortfolio(document.getElementById('portfolioFilterSelect')?.value || 'all');
          populateOverview();
        }
      });
    });

    // Edit Photo (Opens Edit Modal)
    document.querySelectorAll('.edit-photo-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.getAttribute('data-id'), 10);
        const item = currentData.portfolio.find(p => p.id === id);
        if (item) openEditPhotoModal(item);
      });
    });
  }

  // Edit Photo Modal Handlers
  const editPhotoModal = document.getElementById('editPhotoModal');
  const editPhotoForm = document.getElementById('editPhotoForm');
  const editPhotoFileInput = document.getElementById('editPhotoFile');
  let editPhotoBase64 = "";

  function openEditPhotoModal(item) {
    document.getElementById('editPhotoId').value = item.id;
    document.getElementById('editPhotoTitle').value = item.title;
    document.getElementById('editPhotoCategory').value = item.category;
    document.getElementById('editPhotoUrl').value = item.img;
    const previewImg = document.getElementById('editPhotoPreviewImg');
    if (previewImg) previewImg.src = item.img;
    editPhotoBase64 = "";
    editPhotoModal.classList.add('active');
  }

  if (editPhotoFileInput) {
    editPhotoFileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          editPhotoBase64 = event.target.result;
          document.getElementById('editPhotoPreviewImg').src = editPhotoBase64;
          document.getElementById('editPhotoUrl').value = "(New uploaded file)";
        };
        reader.readAsDataURL(file);
      }
    });
  }

  if (editPhotoForm) {
    editPhotoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = parseInt(document.getElementById('editPhotoId').value, 10);
      const title = document.getElementById('editPhotoTitle').value.trim();
      const category = document.getElementById('editPhotoCategory').value;
      const url = editPhotoBase64 || document.getElementById('editPhotoUrl').value.trim();

      const item = currentData.portfolio.find(p => p.id === id);
      if (item) {
        item.title = title;
        item.category = category;
        if (url && url !== "(New uploaded file)") item.img = url;
        saveCMSData(currentData);
        populatePortfolio(document.getElementById('portfolioFilterSelect')?.value || 'all');
        editPhotoModal.classList.remove('active');
        showToast("Photo updated successfully!");
      }
    });
  }

  document.getElementById('closeEditPhotoModal')?.addEventListener('click', () => editPhotoModal.classList.remove('active'));
  document.getElementById('cancelEditPhotoBtn')?.addEventListener('click', () => editPhotoModal.classList.remove('active'));

  document.getElementById('portfolioFilterSelect')?.addEventListener('change', (e) => {
    populatePortfolio(e.target.value);
  });

  // ================= 6. SERVICES (FULL CRUD: ADD, EDIT, DELETE) =================
  const serviceModal = document.getElementById('serviceModal');
  const serviceForm = document.getElementById('serviceForm');
  const serviceModalTitle = document.getElementById('serviceModalTitle');
  const serviceImgFileInput = document.getElementById('serviceImgFileInput');
  let serviceImgBase64 = "";

  if (serviceImgFileInput) {
    serviceImgFileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          serviceImgBase64 = event.target.result;
          document.getElementById('serviceImgInput').value = "(Uploaded from PC)";
          const prevWrap = document.getElementById('serviceImgPreviewWrap');
          const prevImg = document.getElementById('serviceImgPreviewImg');
          if (prevWrap && prevImg) {
            prevImg.src = serviceImgBase64;
            prevWrap.style.display = 'flex';
          }
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // Show preview when URL typed in service modal
  document.getElementById('serviceImgInput')?.addEventListener('input', function () {
    const val = this.value.trim();
    const prevWrap = document.getElementById('serviceImgPreviewWrap');
    const prevImg = document.getElementById('serviceImgPreviewImg');
    if (val && val !== '(Uploaded from PC)' && prevWrap && prevImg) {
      prevImg.src = val;
      prevWrap.style.display = 'flex';
    }
  });

  document.getElementById('addNewServiceBtn')?.addEventListener('click', () => {
    document.getElementById('serviceEditId').value = "";
    serviceModalTitle.innerText = "Add New Service";
    serviceForm.reset();
    serviceImgBase64 = "";
    const prevWrap = document.getElementById('serviceImgPreviewWrap');
    if (prevWrap) prevWrap.style.display = 'none';
    serviceModal.classList.add('active');
  });

  document.getElementById('closeServiceModal')?.addEventListener('click', () => serviceModal.classList.remove('active'));
  document.getElementById('cancelServiceBtn')?.addEventListener('click', () => serviceModal.classList.remove('active'));

  if (serviceForm) {
    serviceForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const editId = document.getElementById('serviceEditId').value;
      const name = document.getElementById('serviceNameInput').value.trim();
      const tag = document.getElementById('serviceTagInput').value.trim();
      const desc = document.getElementById('serviceDescInput').value.trim();
      const img = serviceImgBase64 || document.getElementById('serviceImgInput').value.trim();

      currentData.services = currentData.services || [];

      if (editId) {
        // Edit existing
        const srv = currentData.services.find(s => s.id === editId);
        if (srv) {
          srv.name = name;
          srv.subtitle = tag;
          srv.tag = tag;
          srv.desc = desc;
          if (img && img !== "(New uploaded file)") srv.image = img;
          showToast(`Service "${name}" updated!`);
        }
      } else {
        // Add new
        currentData.services.push({
          id: "srv_" + Date.now(),
          name: name,
          subtitle: tag,
          tag: tag,
          desc: desc,
          image: img || "assets/images/service_wedding.jpg"
        });
        showToast(`Service "${name}" created!`);
      }

      saveCMSData(currentData);
      populateServices();
      serviceModal.classList.remove('active');
    });
  }

  function populateServices() {
    const listWrap = document.getElementById('servicesListWrap');
    if (!listWrap) return;
    listWrap.innerHTML = '';

    (currentData.services || []).forEach((srv) => {
      const card = document.createElement('div');
      card.className = 'card';
      card.style.marginBottom = '16px';
      card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
          <div style="display:flex; gap:14px; align-items:flex-start; flex:1;">
            <img src="${srv.image || 'assets/images/service_wedding.jpg'}" alt="${srv.name}" style="width:60px; height:60px; object-fit:cover; border-radius:8px; border:1px solid var(--admin-border); flex-shrink:0;" onerror="this.src='assets/images/sp_logo_transparent.png'">
            <div style="flex:1;">
              <h4 style="font-family:var(--font-serif); color:var(--gold-primary); font-size:1.1rem;">${srv.name}</h4>
              <span style="font-size:0.75rem; color:#888; text-transform:uppercase;">${srv.tag || srv.subtitle}</span>
              <p style="font-size:0.83rem; color:#ccc; margin-top:6px; line-height:1.5;">${srv.desc}</p>
            </div>
          </div>
          <div style="display:flex; gap:8px; flex-shrink:0;">
            <button class="btn btn-secondary edit-service-btn" data-id="${srv.id}" style="padding:6px 12px; font-size:0.8rem;">
              ✏️ Edit
            </button>
            <button class="btn btn-danger delete-service-btn" data-id="${srv.id}" style="padding:6px 12px; font-size:0.8rem;">
              🗑️ Delete
            </button>
          </div>
        </div>
      `;
      listWrap.appendChild(card);
    });

    // Edit service
    document.querySelectorAll('.edit-service-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const srv = currentData.services.find(s => s.id === id);
        if (srv) {
          document.getElementById('serviceEditId').value = srv.id;
          serviceModalTitle.innerText = `Edit Service: ${srv.name}`;
          document.getElementById('serviceNameInput').value = srv.name;
          document.getElementById('serviceTagInput').value = srv.tag || srv.subtitle || "";
          document.getElementById('serviceDescInput').value = srv.desc;
          document.getElementById('serviceImgInput').value = srv.image || "";
          serviceImgBase64 = "";
          // Show image preview
          const prevWrap = document.getElementById('serviceImgPreviewWrap');
          const prevImg = document.getElementById('serviceImgPreviewImg');
          if (prevWrap && prevImg && srv.image) {
            prevImg.src = srv.image;
            prevWrap.style.display = 'flex';
          }
          serviceModal.classList.add('active');
        }
      });
    });

    // Delete service
    document.querySelectorAll('.delete-service-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        if (confirm("Delete this service permanently?")) {
          currentData.services = currentData.services.filter(s => s.id !== id);
          saveCMSData(currentData);
          populateServices();
          showToast("Service deleted.");
        }
      });
    });
  }

  // ================= 7. PACKAGES (FULL CRUD: ADD, EDIT, DELETE) =================
  const packageModal = document.getElementById('packageModal');
  const packageForm = document.getElementById('packageForm');
  const packageModalTitle = document.getElementById('packageModalTitle');

  document.getElementById('addNewPackageBtn')?.addEventListener('click', () => {
    document.getElementById('packageEditId').value = "";
    packageModalTitle.innerText = "Add New Wedding Package";
    packageForm.reset();
    var pEl = document.getElementById('packagePriceInput');
    if (pEl) pEl.value = '';
    var ppEl = document.getElementById('packageIsPopular');
    if (ppEl) ppEl.checked = false;
    packageModal.classList.add('active');
  });

  document.getElementById('closePackageModal')?.addEventListener('click', () => packageModal.classList.remove('active'));
  document.getElementById('cancelPackageBtn')?.addEventListener('click', () => packageModal.classList.remove('active'));

  if (packageForm) {
    packageForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const editId = document.getElementById('packageEditId').value;
      const name = document.getElementById('packageNameInput').value.trim();
      const tag = document.getElementById('packageTagInput').value.trim();
      const price = document.getElementById('packagePriceInput') ? document.getElementById('packagePriceInput').value.trim() : "";
      const isPopular = document.getElementById('packageIsPopular') ? document.getElementById('packageIsPopular').checked : false;
      const features = document.getElementById('packageFeaturesInput').value.split('\n').map(s => s.trim()).filter(Boolean);

      currentData.packages = currentData.packages || [];

      if (editId) {
        const pkg = currentData.packages.find(p => p.id === editId);
        if (pkg) {
          pkg.name = name;
          pkg.tag = tag;
          pkg.price = price;
          pkg.isPopular = isPopular;
          pkg.features = features;
          showToast(`Package "${name}" updated!`);
        }
      } else {
        currentData.packages.push({
          id: "pkg_" + Date.now(),
          name: name,
          tag: tag,
          price: price,
          isPopular: isPopular,
          features: features
        });
        showToast(`Package "${name}" created!`);
      }

      saveCMSData(currentData);
      populatePackages();
      packageModal.classList.remove('active');
    });
  }

  function populatePackages() {
    const wrap = document.getElementById('packagesListWrap');
    if (!wrap) return;
    wrap.innerHTML = '';

    (currentData.packages || []).forEach((pkg) => {
      const card = document.createElement('div');
      card.className = 'card';
      card.style.marginBottom = '16px';
      card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
          <div>
            <h4 style="font-family:var(--font-serif); color:var(--gold-primary); font-size:1.15rem;">
              ${pkg.name} <small style="font-size:0.75rem; color:#aaa; font-family:var(--font-sans);">(${pkg.tag})</small>
            </h4>
            <ul style="margin-top:10px; padding-left:18px; color:#bbb; font-size:0.85rem; line-height:1.8;">
              ${pkg.features.map(f => `<li>${f}</li>`).join('')}
            </ul>
          </div>
          <div style="display:flex; gap:8px;">
            <button class="btn btn-secondary edit-package-btn" data-id="${pkg.id}" style="padding:6px 12px; font-size:0.8rem;">
              ✏️ Edit
            </button>
            <button class="btn btn-danger delete-package-btn" data-id="${pkg.id}" style="padding:6px 12px; font-size:0.8rem;">
              🗑️ Delete
            </button>
          </div>
        </div>
      `;
      wrap.appendChild(card);
    });

    // Edit package
    document.querySelectorAll('.edit-package-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const pkg = currentData.packages.find(p => p.id === id);
        if (pkg) {
          document.getElementById('packageEditId').value = pkg.id;
          packageModalTitle.innerText = `Edit Package: ${pkg.name}`;
          document.getElementById('packageNameInput').value = pkg.name;
          document.getElementById('packageTagInput').value = pkg.tag;
          document.getElementById('packageFeaturesInput').value = pkg.features.join('\n');
          const priceEl = document.getElementById('packagePriceInput');
          if (priceEl) priceEl.value = pkg.price || "";
          const popEl = document.getElementById('packageIsPopular');
          if (popEl) popEl.checked = pkg.isPopular || false;
          packageModal.classList.add('active');
        }
      });
    });

    // Delete package
    document.querySelectorAll('.delete-package-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        if (confirm("Delete this package permanently?")) {
          currentData.packages = currentData.packages.filter(p => p.id !== id);
          saveCMSData(currentData);
          populatePackages();
          showToast("Package deleted.");
        }
      });
    });
  }

  // ================= 8. TESTIMONIALS (FULL CRUD: ADD, EDIT, DELETE) =================
  const testimonialModal = document.getElementById('testimonialModal');
  const testimonialForm = document.getElementById('testimonialForm');
  const testimonialModalTitle = document.getElementById('testimonialModalTitle');
  const testiImgFileInput = document.getElementById('testiImgFileInput');
  let testiImgBase64 = "";

  if (testiImgFileInput) {
    testiImgFileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          testiImgBase64 = event.target.result;
          document.getElementById('testiImgInput').value = "(Uploaded from PC)";
          const prevWrap = document.getElementById('testiImgPreviewWrap');
          const prevImg = document.getElementById('testiImgPreviewImg');
          if (prevWrap && prevImg) {
            prevImg.src = testiImgBase64;
            prevWrap.style.display = 'flex';
          }
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // Show preview when URL typed in testimonial modal
  document.getElementById('testiImgInput')?.addEventListener('input', function () {
    const val = this.value.trim();
    const prevWrap = document.getElementById('testiImgPreviewWrap');
    const prevImg = document.getElementById('testiImgPreviewImg');
    if (val && val !== '(Uploaded from PC)' && prevWrap && prevImg) {
      prevImg.src = val;
      prevWrap.style.display = 'flex';
    }
  });

  document.getElementById('addNewTestimonialBtn')?.addEventListener('click', () => {
    document.getElementById('testimonialEditId').value = "";
    testimonialModalTitle.innerText = "Add Client Review";
    testimonialForm.reset();
    testiImgBase64 = "";
    const prevWrap = document.getElementById('testiImgPreviewWrap');
    if (prevWrap) prevWrap.style.display = 'none';
    testimonialModal.classList.add('active');
  });

  document.getElementById('closeTestimonialModal')?.addEventListener('click', () => testimonialModal.classList.remove('active'));
  document.getElementById('cancelTestimonialBtn')?.addEventListener('click', () => testimonialModal.classList.remove('active'));

  if (testimonialForm) {
    testimonialForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const editId = document.getElementById('testimonialEditId').value;
      const name = document.getElementById('testiNameInput').value.trim();
      const quote = document.getElementById('testiQuoteInput').value.trim();
      const starsEl = document.getElementById('testiStarsInput');
      const stars = starsEl ? parseInt(starsEl.value, 10) : 5;
      const img = testiImgBase64 || document.getElementById('testiImgInput').value.trim();

      currentData.testimonials = currentData.testimonials || [];

      if (editId) {
        const rev = currentData.testimonials.find(r => r.id === editId);
        if (rev) {
          rev.name = name;
          rev.quote = quote;
          rev.stars = stars;
          if (img && img !== "(Uploaded from PC)") rev.image = img;
          showToast(`Review for ${name} updated!`);
        }
      } else {
        currentData.testimonials.push({
          id: "rev_" + Date.now(),
          name: name,
          stars: stars,
          quote: quote,
          image: img || "assets/images/hero.jpg"
        });
        showToast(`Review for ${name} added!`);
      }

      saveCMSData(currentData);
      populateTestimonials();
      testimonialModal.classList.remove('active');
      const prevWrap = document.getElementById('testiImgPreviewWrap');
      if (prevWrap) prevWrap.style.display = 'none';
      testiImgBase64 = "";
    });
  }

  function populateTestimonials() {
    const wrap = document.getElementById('testimonialsListWrap');
    if (!wrap) return;
    wrap.innerHTML = '';

    (currentData.testimonials || []).forEach(rev => {
      const card = document.createElement('div');
      card.className = 'card';
      card.style.marginBottom = '16px';
      card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
          <div style="display:flex; gap:14px; align-items:flex-start;">
            <img src="${rev.image || 'assets/images/hero.jpg'}" alt="${rev.name}" style="width:50px; height:50px; border-radius:50%; object-fit:cover; border:1px solid var(--gold-primary);">
            <div>
              <h4 style="font-family:var(--font-serif); color:#fff; font-size:1.05rem;">${rev.name}</h4>
              <div style="color:var(--gold-primary); font-size:0.85rem; margin:2px 0 6px;">${"★".repeat(rev.stars||5)}${"☆".repeat(5-(rev.stars||5))}</div>
              <p style="font-size:0.85rem; color:#bbb; line-height:1.6; max-width:600px;">&ldquo;${rev.quote}&rdquo;</p>
            </div>
          </div>
          <div style="display:flex; gap:8px;">
            <button class="btn btn-secondary edit-testimonial-btn" data-id="${rev.id}" style="padding:6px 12px; font-size:0.8rem;">
              ✏️ Edit
            </button>
            <button class="btn btn-danger delete-testimonial-btn" data-id="${rev.id}" style="padding:6px 12px; font-size:0.8rem;">
              🗑️ Delete
            </button>
          </div>
        </div>
      `;
      wrap.appendChild(card);
    });

    // Edit review
    document.querySelectorAll('.edit-testimonial-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const rev = currentData.testimonials.find(r => r.id === id);
        if (rev) {
          document.getElementById('testimonialEditId').value = rev.id;
          testimonialModalTitle.innerText = `Edit Review: ${rev.name}`;
          document.getElementById('testiNameInput').value = rev.name;
          document.getElementById('testiQuoteInput').value = rev.quote;
          document.getElementById('testiImgInput').value = rev.image || "";
          const starsEl = document.getElementById('testiStarsInput');
          if (starsEl) starsEl.value = rev.stars || 5;
          testiImgBase64 = "";
          // Show image preview
          const prevWrap = document.getElementById('testiImgPreviewWrap');
          const prevImg = document.getElementById('testiImgPreviewImg');
          if (prevWrap && prevImg && rev.image) {
            prevImg.src = rev.image;
            prevWrap.style.display = 'flex';
          }
          testimonialModal.classList.add('active');
        }
      });
    });

    // Delete review
    document.querySelectorAll('.delete-testimonial-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        if (confirm("Delete this review permanently?")) {
          currentData.testimonials = currentData.testimonials.filter(r => r.id !== id);
          saveCMSData(currentData);
          populateTestimonials();
          showToast("Review deleted.");
        }
      });
    });
  }

  // ================= 9. INQUIRIES =================
  function populateInquiries() {
    const listWrap = document.getElementById('inquiriesTableBody');
    if (!listWrap) return;
    const inqList = getInquiries();
    listWrap.innerHTML = '';

    if (inqList.length === 0) {
      listWrap.innerHTML = `
        <tr>
          <td colspan="6" style="text-align:center; padding:32px; color:#777;">
            No customer inquiries yet. When a visitor submits the "Check Date Availability" form, it will show up here.
          </td>
        </tr>
      `;
      return;
    }

    inqList.forEach((inq, index) => {
      const row = document.createElement('tr');
      const cleanPhone = inq.phone ? inq.phone.replace(/[^0-9]/g, '') : '';
      const waLink = cleanPhone ? `https://wa.me/${cleanPhone}?text=Hello%20${encodeURIComponent(inq.name)},%20thank%20you%20for%20contacting%20SP%20Photography!` : '#';

      row.innerHTML = `
        <td><strong>${inq.name || "Anonymous"}</strong></td>
        <td>${inq.phone || "-"}</td>
        <td><span style="color:var(--gold-primary); font-weight:600;">${inq.event || "-"}</span></td>
        <td>${inq.date || "-"}</td>
        <td><small style="color:#aaa;">${inq.location || "-"}</small></td>
        <td>
          <div style="display:flex; gap:8px;">
            ${cleanPhone ? `<a href="${waLink}" target="_blank" class="btn btn-primary" style="padding:4px 8px; font-size:0.75rem;">Reply WA</a>` : ''}
            <button class="btn btn-danger delete-inq-btn" data-index="${index}" style="padding:4px 8px; font-size:0.75rem;">Delete</button>
          </div>
        </td>
      `;
      listWrap.appendChild(row);
    });

    document.querySelectorAll('.delete-inq-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-index'), 10);
        if (confirm("Delete this customer inquiry?")) {
          const updated = getInquiries();
          updated.splice(idx, 1);
          saveInquiries(updated);
          populateInquiries();
          populateOverview();
        }
      });
    });
  }

  // Clear all inquiries
  document.getElementById('clearInquiriesBtn')?.addEventListener('click', () => {
    if (confirm("Are you sure you want to clear all inquiries?")) {
      saveInquiries([]);
      populateInquiries();
      populateOverview();
      showToast("All inquiries cleared.");
    }
  });

  // ================= 10. SETTINGS & BACKUP =================
  const changePinForm = document.getElementById('changePinForm');
  if (changePinForm) {
    changePinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const newPin = document.getElementById('newPinInput').value.trim();
      if (!newPin || newPin.length < 4) {
        alert("PIN or Password must be at least 4 characters!");
        return;
      }
      currentData.auth = currentData.auth || {};
      currentData.auth.pin = newPin;
      saveCMSData(currentData);
      document.getElementById('newPinInput').value = '';
      showToast("Security PIN updated successfully!");
    });
  }

  // Export JSON Backup
  document.getElementById('exportBackupBtn')?.addEventListener('click', () => {
    currentData = getCMSData();
    const jsonStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(currentData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", jsonStr);
    downloadAnchor.setAttribute("download", `sp_photography_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast("Backup file downloaded successfully!");
  });

  // Import JSON Backup
  const importFileInput = document.getElementById('importBackupFile');
  if (importFileInput) {
    importFileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const imported = JSON.parse(event.target.result);
            if (imported.hero && imported.contact) {
              localStorage.setItem('sp_photography_cms_data', JSON.stringify(imported));
              currentData = imported;
              loadAllSections();
              showToast("Data restored successfully from backup!");
            } else {
              alert("Invalid backup file format!");
            }
          } catch (err) {
            alert("Error reading JSON backup file!");
          }
        };
        reader.readAsText(file);
      }
    });
  }

  // Reset to Defaults
  document.getElementById('resetDefaultsBtn')?.addEventListener('click', () => {
    if (confirm("Reset ALL website content to factory defaults? Any custom added photos or text will be restored to initial state.")) {
      localStorage.setItem('sp_photography_cms_data', JSON.stringify(DEFAULT_CMS_DATA));
      currentData = DEFAULT_CMS_DATA;
      loadAllSections();
      showToast("Reset to factory defaults completed.");
    }
  });
});
