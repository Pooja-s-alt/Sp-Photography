/**
 * SP PHOTOGRAPHY - Interactive JavaScript
 * Sathirakudi, Ramanathapuram, Tamil Nadu
 * Fixed: Robust Modal Controller, Smooth Scroll Lock/Unlock, Zero Overlap, Mobile Menu & Lightbox
 */

document.addEventListener('DOMContentLoaded', () => {
  // =========================================================================
  // 1. Centralized Modal Controller (Guarantees Free Scrolling & Zero Overlap)
  // =========================================================================
  const allModals = document.querySelectorAll('.modal-backdrop, .lightbox-modal');
  let openModalCount = 0;

  function unlockScroll() {
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    document.body.classList.remove('modal-open');
    openModalCount = 0;
  }

  function lockScroll() {
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    document.body.classList.add('modal-open');
  }

  function openModal(modal) {
    if (!modal) return;
    // Close other open modals first to prevent overlapping popups
    allModals.forEach(m => {
      if (m !== modal && m.classList.contains('active')) {
        m.classList.remove('active');
      }
    });

    modal.classList.add('active');
    openModalCount = 1;
    lockScroll();
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('active');
    
    // Check if any other modal is still active
    const anyStillActive = Array.from(allModals).some(m => m.classList.contains('active'));
    if (!anyStillActive) {
      unlockScroll();
    }
  }

  function closeAllModals() {
    allModals.forEach(m => m.classList.remove('active'));
    unlockScroll();
  }

  // Bind backdrop click to close for every modal
  allModals.forEach(modal => {
    modal.addEventListener('click', (e) => {
      // If user clicked the backdrop itself (not the inner dialog box or lightbox image)
      if (e.target === modal) {
        closeModal(modal);
      }
    });
  });

  // ESC key closes all active modals and frees scrolling
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
    }
  });

  // =========================================================================
  // 2. Sticky Navbar on Scroll
  // =========================================================================
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // =========================================================================
  // 3. Mobile Navigation Menu
  // =========================================================================
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileNav = document.getElementById('mobileNav');
  const closeMobileNav = document.getElementById('closeMobileNav');

  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(mobileNav);
    });
  }

  if (closeMobileNav && mobileNav) {
    closeMobileNav.addEventListener('click', (e) => {
      e.preventDefault();
      closeModal(mobileNav);
    });
  }

  // Close mobile nav when clicking any nav link
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      closeModal(mobileNav);
    });
  });

  // Mobile nav "CHECK AVAILABILITY" button
  const mobileNavBookBtn = mobileNav ? mobileNav.querySelector('.btn-gold') : null;
  if (mobileNavBookBtn) {
    mobileNavBookBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeModal(mobileNav);
      setTimeout(() => {
        openModal(bookingModal);
      }, 150);
    });
  }

  // =========================================================================
  // 4. Booking & Date Availability Modal
  // =========================================================================
  const bookingModal = document.getElementById('bookingModal');
  const openModalBtns = document.querySelectorAll('.open-booking-modal');
  const closeBookingModalBtn = document.getElementById('closeBookingModal');
  const bookingForm = document.getElementById('bookingForm');
  const eventTypeSelect = document.getElementById('eventType');
  const clientNotesTextarea = document.getElementById('clientNotes');

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      const service = btn.getAttribute('data-service');
      if (service && eventTypeSelect) {
        // Select matching option if found
        let found = false;
        for (let i = 0; i < eventTypeSelect.options.length; i++) {
          if (eventTypeSelect.options[i].value.toLowerCase().includes(service.toLowerCase())) {
            eventTypeSelect.selectedIndex = i;
            found = true;
            break;
          }
        }
        if (!found && clientNotesTextarea) {
          clientNotesTextarea.value = `Interested in: ${service}\n`;
        }
      }

      openModal(bookingModal);
    });
  });

  if (closeBookingModalBtn) {
    closeBookingModalBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeModal(bookingModal);
    });
  }

  // WhatsApp submission handler
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('clientName')?.value.trim() || '';
      const phone = document.getElementById('clientPhone')?.value.trim() || '';
      const eventType = eventTypeSelect ? eventTypeSelect.value : 'Wedding Photography';
      const eventDate = document.getElementById('eventDate')?.value || '';
      const eventLocation = document.getElementById('eventLocation')?.value.trim() || '';
      const message = clientNotesTextarea?.value.trim() || '';

      const defaultStudioNumber = "918220125055"; // SP Photography Official WhatsApp contact

      const text = `*Hello SP Photography!*%0A%0A` +
        `I would like to inquire about wedding photography availability:%0A` +
        `• *Name:* ${encodeURIComponent(name)}%0A` +
        `• *Phone:* ${encodeURIComponent(phone)}%0A` +
        `• *Event Type:* ${encodeURIComponent(eventType)}%0A` +
        `• *Event Date:* ${encodeURIComponent(eventDate)}%0A` +
        `• *Location/City:* ${encodeURIComponent(eventLocation || 'Ramnathapuram / Tamil Nadu')}%0A` +
        (message ? `• *Notes:* ${encodeURIComponent(message)}%0A` : '') +
        `%0A_Sent via SP Photography Official Website_`;

      // Save inquiry to Admin CMS Log
      try {
        const inquiries = JSON.parse(localStorage.getItem('sp_photography_inquiries') || '[]');
        inquiries.unshift({
          id: Date.now(),
          name: name,
          phone: phone,
          event: eventType,
          date: eventDate,
          location: eventLocation,
          message: message,
          submittedAt: new Date().toLocaleString()
        });
        localStorage.setItem('sp_photography_inquiries', JSON.stringify(inquiries));
      } catch (err) {
        console.warn("Could not save inquiry to local CMS:", err);
      }

      const whatsappUrl = `https://wa.me/${defaultStudioNumber}?text=${text}`;
      window.open(whatsappUrl, '_blank');
      closeModal(bookingModal);
    });
  }

  // =========================================================================
  // 5. Exclusive Packages Modal
  // =========================================================================
  const packagesModal = document.getElementById('packagesModal');
  const openPackagesBtns = document.querySelectorAll('.open-packages-modal');
  const closePackagesModalBtn = document.getElementById('closePackagesModal');

  openPackagesBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openModal(packagesModal);
    });
  });

  if (closePackagesModalBtn) {
    closePackagesModalBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeModal(packagesModal);
    });
  }

  // Inquire buttons inside packages modal
  document.querySelectorAll('.package-inquire-btn').forEach(pkgBtn => {
    pkgBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      const packageName = pkgBtn.getAttribute('data-package') || 'Wedding Photography';

      // 1. Close packages modal smoothly
      closeModal(packagesModal);

      // 2. Prefill booking modal with package details
      if (eventTypeSelect) {
        let matchIndex = -1;
        for (let i = 0; i < eventTypeSelect.options.length; i++) {
          if (packageName.toLowerCase().includes(eventTypeSelect.options[i].value.toLowerCase()) ||
              eventTypeSelect.options[i].value.toLowerCase().includes(packageName.toLowerCase().split(' ')[0])) {
            matchIndex = i;
            break;
          }
        }
        if (matchIndex >= 0) {
          eventTypeSelect.selectedIndex = matchIndex;
        }
      }

      if (clientNotesTextarea) {
        clientNotesTextarea.value = `Inquiring about package: ${packageName}`;
      }

      // 3. Open booking modal without overlapping
      setTimeout(() => {
        openModal(bookingModal);
      }, 150);
    });
  });

  // =========================================================================
  // 3. Full Screen Home Hero Slider (Rotates 3 Photos Every 2 Seconds)
  // =========================================================================
  const heroFsTrack = document.getElementById('heroFsTrack');
  if (heroFsTrack) {
    const slides = heroFsTrack.querySelectorAll('.hero-fs-slide');
    const dots = document.querySelectorAll('.hero-fs-dot');
    const fsNum = document.getElementById('heroFsNum');
    const fsTitle = document.getElementById('heroFsTitle');
    const fsCategory = document.getElementById('heroFsCategory');
    const fsPill = document.getElementById('heroFsPill');
    const prevBtn = document.getElementById('heroFsPrev');
    const nextBtn = document.getElementById('heroFsNext');

    let currentSlide = 0;
    const totalSlides = slides.length;
    const slideDuration = 2000; // Exact 2 seconds as requested
    let slideTimer = null;

    function goToSlide(index) {
      if (!totalSlides) return;
      currentSlide = (index + totalSlides) % totalSlides;

      slides.forEach((slide, idx) => {
        const isActive = idx === currentSlide;
        slide.classList.toggle('active', isActive);

        if (isActive) {
          const numStr = String(idx + 1).padStart(2, '0');
          const totalStr = String(totalSlides).padStart(2, '0');
          if (fsNum) fsNum.textContent = `${numStr} / ${totalStr}`;
          if (fsTitle) fsTitle.textContent = slide.getAttribute('data-title') || 'SP PHOTOGRAPHY';
          if (fsCategory) fsCategory.textContent = `(${slide.getAttribute('data-sub') || 'Real Wedding'})`;
          if (fsPill) fsPill.textContent = slide.getAttribute('data-tag') || 'FEATURED';
        }
      });

      // Animate 2-second progress dots
      dots.forEach((dot, idx) => {
        const progress = dot.querySelector('.dot-progress');
        if (idx === currentSlide) {
          dot.classList.add('active');
          if (progress) {
            progress.style.transition = 'none';
            progress.style.width = '0%';
            void progress.offsetWidth; // Force CSS reflow
            progress.style.transition = `width ${slideDuration}ms linear`;
            progress.style.width = '100%';
          }
        } else {
          dot.classList.remove('active');
          if (progress) {
            progress.style.transition = 'none';
            progress.style.width = '0%';
          }
        }
      });
    }

    function startAutoSlide() {
      stopAutoSlide();
      slideTimer = setInterval(() => {
        goToSlide(currentSlide + 1);
      }, slideDuration);
    }

    function stopAutoSlide() {
      if (slideTimer) {
        clearInterval(slideTimer);
        slideTimer = null;
      }
    }

    // Previous / Next controls
    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        goToSlide(currentSlide - 1);
        startAutoSlide();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        goToSlide(currentSlide + 1);
        startAutoSlide();
      });
    }

    // Dot indicators
    dots.forEach((dot) => {
      dot.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const targetIdx = parseInt(dot.getAttribute('data-slide'), 10);
        goToSlide(targetIdx);
        startAutoSlide();
      });
    });

    // Mobile touch swipe support
    let touchStartX = 0;
    const heroSection = document.getElementById('hero');
    if (heroSection) {
      heroSection.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoSlide();
      }, { passive: true });

      heroSection.addEventListener('touchend', (e) => {
        const touchEndX = e.changedTouches[0].screenX;
        const diff = touchEndX - touchStartX;
        if (Math.abs(diff) > 40) {
          if (diff > 0) {
            goToSlide(currentSlide - 1); // Swipe right -> prev
          } else {
            goToSlide(currentSlide + 1); // Swipe left -> next
          }
        }
        startAutoSlide();
      }, { passive: true });
    }

    // Start auto slide
    goToSlide(0);
    startAutoSlide();
  }

  // =========================================================================
  // Live CMS Synchronization (Syncs edits from Admin Panel via localStorage)
  // =========================================================================
  function syncCMSContent() {
    const rawData = localStorage.getItem('sp_photography_cms_data');
    if (!rawData) return;
    try {
      const cms = JSON.parse(rawData);

      // Self-heal legacy broken filenames in stored localStorage portfolio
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

      if (cms.portfolio && Array.isArray(cms.portfolio)) {
        cms.portfolio.forEach(item => {
          if (item && item.img) {
            for (const [legacy, real] of Object.entries(pathCorrections)) {
              if (item.img.includes(legacy)) {
                item.img = item.img.replace(legacy, real);
                changed = true;
              }
            }
          }
        });
        if (changed) {
          localStorage.setItem('sp_photography_cms_data', JSON.stringify(cms));
        }
      }

      // 1. Hero updates
      if (cms.hero) {
        if (!cms.hero.title || cms.hero.title === "YOUR STORY." || cms.hero.title.toUpperCase().includes('YOUR STORY') || cms.hero.title === "Visual Artistry.") {
          cms.hero.title = "Where Every Frame";
          cms.hero.titleHighlight = "Tells a Story.";
          changed = true;
        }
        if (!cms.hero.tagline || cms.hero.tagline.toUpperCase().includes('LUXURY WEDDING') || cms.hero.tagline === "SP PHOTOGRAPHY • RAMANATHAPURAM") {
          cms.hero.tagline = "8+ Years of Visual Artistry | Based in Ramanathapuram";
          changed = true;
        }
        if (!cms.hero.subtitle || cms.hero.subtitle.toLowerCase().includes('luxury wedding') || cms.hero.subtitle.includes('Capturing authentic human emotions') || cms.hero.subtitle.includes('Photography is the art')) {
          cms.hero.subtitle = "Capturing sacred wedding rituals, candid emotions, and timeless family moments with cinematic artistry across Ramanathapuram & Tamil Nadu.";
          changed = true;
        }
        if (changed) {
          localStorage.setItem('sp_photography_cms_data', JSON.stringify(cms));
        }

        const titleEl = document.querySelector('.hero-title');
        if (titleEl && cms.hero.title) {
          const mainTitle = cms.hero.title.trim();
          const highlight = cms.hero.titleHighlight || 'Tells a Story.';
          titleEl.innerHTML = `${mainTitle}<br><span class="hero-title-accent">${highlight}</span>`;
        }
        const subheadEl = document.querySelector('.hero-subhead-en');
        if (subheadEl && cms.hero.subtitle) subheadEl.innerText = cms.hero.subtitle;

        // Badge update
        const badgeSpan = document.querySelector('.hero-badge span, .hero-tag span');
        if (badgeSpan && cms.hero.tagline) {
          badgeSpan.innerText = cms.hero.tagline;
        } else {
          const tagEl = document.querySelector('.hero-tag');
          if (tagEl && cms.hero.tagline) tagEl.innerText = cms.hero.tagline;
        }
        const locBadgeEl = document.querySelector('.hero-location-badge .loc-text');
        if (locBadgeEl && cms.hero.location) locBadgeEl.innerText = cms.hero.location;

        // Hero CTA buttons
        const heroBtn1 = document.querySelector('.hero-buttons .btn-gold');
        if (heroBtn1 && cms.hero.btn1Text) heroBtn1.innerHTML = cms.hero.btn1Text;
        const heroBtn2 = document.querySelector('.hero-buttons .btn-outline');
        if (heroBtn2 && cms.hero.btn2Text) heroBtn2.innerText = cms.hero.btn2Text;

        // Hero 3 Background Slides
        if (cms.hero.slides && Array.isArray(cms.hero.slides)) {
          const slideEls = document.querySelectorAll('.hero-fs-slide');
          cms.hero.slides.forEach((sl, idx) => {
            if (slideEls[idx]) {
              if (sl.title) slideEls[idx].setAttribute('data-title', sl.title);
              if (sl.sub) slideEls[idx].setAttribute('data-sub', sl.sub);
              if (sl.tag) slideEls[idx].setAttribute('data-tag', sl.tag);
              const imgEl = slideEls[idx].querySelector('.hero-fs-img');
              if (imgEl && sl.img) imgEl.src = sl.img;
            }
          });
        }
      }

      // 2. About updates
      if (cms.about) {
        const aboutTitleEl = document.querySelector('.about-title');
        if (aboutTitleEl && cms.about.title) {
          aboutTitleEl.innerHTML = `${cms.about.title} <em>${cms.about.titleSub || ''}</em>`;
        }
        const aboutDescEl = document.querySelector('.about-desc-en');
        if (aboutDescEl && cms.about.description) aboutDescEl.innerText = cms.about.description;
        const quoteEl = document.querySelector('.about-desc-en[style*="border-left"]');
        if (quoteEl && cms.about.quote) quoteEl.innerHTML = `&ldquo;${cms.about.quote}&rdquo;`;

        // Founder portrait & experience badge
        const fImg = document.querySelector('.about-img');
        if (fImg && cms.about.founderImg) {
          fImg.src = cms.about.founderImg;
          const parentCard = document.querySelector('.about-image-card');
          if (parentCard) parentCard.setAttribute('data-img-src', cms.about.founderImg);
        }
        const bNum = document.querySelector('.about-badge-exp .number');
        if (bNum && cms.about.founderExpNumber) bNum.innerText = cms.about.founderExpNumber;
        const bLab = document.querySelector('.about-badge-exp .label');
        if (bLab && cms.about.founderExpLabel) bLab.innerText = cms.about.founderExpLabel;

        const stats = document.querySelectorAll('.feature-stat .stat-num');
        if (stats.length >= 3) {
          if (cms.about.statWeddings) stats[0].innerText = cms.about.statWeddings;
          if (cms.about.statCouples) stats[1].innerText = cms.about.statCouples;
          if (cms.about.statAwards) stats[2].innerText = cms.about.statAwards;
        }
      }

      // 2.5 Behind the Camera updates
      if (cms.behind) {
        const bTag = document.querySelector('.behind-left .section-tag');
        if (bTag && cms.behind.tag) bTag.innerText = cms.behind.tag;
        const bTitle = document.querySelector('.behind-title');
        if (bTitle && cms.behind.title) {
          bTitle.innerHTML = `${cms.behind.title} <em>${cms.behind.titleSub || ''}</em>`;
        }
        const bDescs = document.querySelectorAll('.behind-desc-en');
        if (bDescs[0] && cms.behind.desc1) bDescs[0].innerText = cms.behind.desc1;
        if (bDescs[1] && cms.behind.desc2) bDescs[1].innerText = cms.behind.desc2;
        const bQuote = document.querySelector('.behind-right p');
        if (bQuote && cms.behind.quote) bQuote.innerHTML = `&ldquo;${cms.behind.quote}&rdquo;`;
        const bSig = document.querySelector('.behind-signature');
        if (bSig && cms.behind.signature) bSig.innerText = cms.behind.signature;
        const bImg = document.querySelector('.behind-bg-img');
        if (bImg && cms.behind.img) bImg.src = cms.behind.img;
      }

      // 2.8 CTA Pre-Footer updates
      if (cms.cta) {
        const cTitle = document.querySelector('.cta-script-title');
        if (cTitle && cms.cta.title) cTitle.innerText = cms.cta.title;
        const cSub = document.querySelector('.cta-banner-content p');
        if (cSub && cms.cta.subtitle) cSub.innerText = cms.cta.subtitle;
        const cBtn1 = document.querySelector('.cta-buttons .btn-gold');
        if (cBtn1 && cms.cta.btn1Text) cBtn1.innerHTML = cms.cta.btn1Text;
        const cBtn2 = document.querySelector('.cta-buttons .btn-whatsapp');
        if (cBtn2 && cms.cta.btn2Text) {
          const svg = cBtn2.querySelector('svg');
          cBtn2.innerHTML = '';
          if (svg) cBtn2.appendChild(svg);
          cBtn2.appendChild(document.createTextNode(' ' + cms.cta.btn2Text));
        }
        const cImg = document.querySelector('.cta-banner-img');
        if (cImg && cms.cta.img) cImg.src = cms.cta.img;
      }

      // 3. Contact & Social updates
      if (cms.contact) {
        // Phone numbers
        document.querySelectorAll('a[href^="tel:"]').forEach(a => {
          if (cms.contact.phoneRaw) a.setAttribute('href', `tel:${cms.contact.phoneRaw}`);
          if (a.classList.contains('brand-logo-phone')) a.innerText = `Call: ${cms.contact.phoneDisplay}`;
        });
        // WhatsApp links
        document.querySelectorAll('a[href*="wa.me"]').forEach(a => {
          if (cms.contact.whatsappRaw) {
            const currentHref = a.getAttribute('href');
            a.setAttribute('href', currentHref.replace(/wa\.me\/\d+/, `wa.me/${cms.contact.whatsappRaw}`));
          }
        });
        // Email links
        document.querySelectorAll('a[href^="mailto:"]').forEach(a => {
          if (cms.contact.email) {
            a.setAttribute('href', `mailto:${cms.contact.email}`);
            a.innerText = cms.contact.email;
          }
        });
        // Social links
        document.querySelectorAll('a[href*="instagram.com"]').forEach(a => {
          if (cms.contact.instagramUrl) a.setAttribute('href', cms.contact.instagramUrl);
        });
        if (cms.contact.facebookUrl) {
          document.querySelectorAll('a[aria-label="Facebook"]').forEach(a => a.setAttribute('href', cms.contact.facebookUrl));
        }
        if (cms.contact.youtubeUrl) {
          document.querySelectorAll('a[aria-label="YouTube"]').forEach(a => a.setAttribute('href', cms.contact.youtubeUrl));
        }
        // Footer bio & copyright
        const fBio = document.querySelector('.footer-bio');
        if (fBio && cms.contact.footerBio) fBio.innerText = cms.contact.footerBio;
        const fCopy = document.querySelector('.footer-bottom div:first-child');
        if (fCopy && cms.contact.copyright) fCopy.innerText = cms.contact.copyright;
      }

      // 4. Portfolio updates (renders any photos added/deleted in admin panel)
      if (cms.portfolio && cms.portfolio.length > 0) {
        const grid = document.getElementById('portfolioGrid');
        if (grid) {
          grid.innerHTML = '';
          cms.portfolio.forEach(item => {
            const el = document.createElement('div');
            el.className = 'portfolio-item';
            el.setAttribute('data-category', item.category);
            el.setAttribute('data-lightbox', '');
            el.setAttribute('data-img-src', item.img);
            el.setAttribute('data-caption', `${item.title} | SP Photography`);
            el.innerHTML = `
              <div class="portfolio-item-inner">
                <img src="${item.img}" alt="${item.title}" class="portfolio-img" loading="lazy" onerror="this.onerror=null; this.src='assets/images/portfolio/web/wedding_01.jpg';">
                <div class="portfolio-overlay">
                  <span class="portfolio-badge">${item.category}</span>
                  <h4 class="portfolio-title">${item.title}</h4>
                  <div class="portfolio-zoom-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
                  </div>
                </div>
              </div>
            `;
            grid.appendChild(el);
          });

          // Update filter counts
          const counts = { all: cms.portfolio.length, wedding: 0, bride: 0, prewedding: 0, postwedding: 0, babyshower: 0 };
          cms.portfolio.forEach(item => { if (counts[item.category] !== undefined) counts[item.category]++; });
          document.querySelectorAll('.portfolio-filter-btn').forEach(btn => {
            const filter = btn.getAttribute('data-filter');
            const span = btn.querySelector('.filter-count');
            if (span && counts[filter] !== undefined) span.innerText = counts[filter];
          });
        }
      }

      // 5. Services updates
      if (cms.services && cms.services.length > 0) {
        const srvGrid = document.querySelector('.services-grid');
        if (srvGrid) {
          srvGrid.innerHTML = '';
          cms.services.forEach(srv => {
            const card = document.createElement('div');
            card.className = 'service-card';
            card.setAttribute('data-lightbox', '');
            card.setAttribute('data-img-src', srv.image || 'assets/images/service_wedding.jpg');
            card.setAttribute('data-caption', `${srv.name} | SP Photography`);
            card.innerHTML = `
              <div class="service-img-wrap">
                <img src="${srv.image || 'assets/images/service_wedding.jpg'}" alt="${srv.name}" class="service-img">
              </div>
              <div class="service-card-body">
                <h3 class="service-name-en">${srv.name}</h3>
                <p style="font-size:0.75rem; color:var(--gold-primary); margin-bottom:8px; text-transform:uppercase; letter-spacing:0.1em;">${srv.subtitle || srv.tag}</p>
                <p class="service-desc">${srv.desc}</p>
              </div>
            `;
            srvGrid.appendChild(card);
          });
        }
      }

      // 6. Testimonials updates
      if (cms.testimonials && cms.testimonials.length > 0) {
        const cardsWrap = document.getElementById('testimonialCards');
        if (cardsWrap) {
          cardsWrap.innerHTML = '';
          cms.testimonials.forEach(rev => {
            const card = document.createElement('div');
            card.className = 'testimonial-card';
            card.innerHTML = `
              <img src="${rev.image || 'assets/images/hero.jpg'}" alt="${rev.name}" class="testimonial-avatar" style="object-position: center 25%;">
              <div class="testimonial-stars">★★★★★</div>
              <p class="testimonial-quote">&ldquo;${rev.quote}&rdquo;</p>
              <h4 class="testimonial-author">${rev.name}</h4>
            `;
            cardsWrap.appendChild(card);
          });
        }
      }
    } catch (e) {
      console.warn("CMS sync error:", e);
    }
  }

  // Run CMS Sync
  syncCMSContent();

  // =========================================================================
  // Portfolio Filtering Tabs
  // =========================================================================
  const filterBtns = document.querySelectorAll('.portfolio-filter-btn');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      const items = document.querySelectorAll('.portfolio-item');

      items.forEach(item => {
        const cat = item.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          item.classList.remove('hidden');
          item.style.opacity = '0';
          setTimeout(() => {
            item.style.opacity = '1';
          }, 40);
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // =========================================================================
  // 6. Image Lightbox Modal with Multi-Image Carousel / Keyboard Controls
  // =========================================================================
  const lightbox = document.getElementById('imageLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeLightboxBtn = document.getElementById('closeLightbox');
  const lightboxPrevBtn = document.getElementById('lightboxPrev');
  const lightboxNextBtn = document.getElementById('lightboxNext');

  let activeLightboxItems = [];
  let currentLightboxIndex = 0;

  function updateLightboxItems() {
    // Only cycle through currently visible items
    const visibleItems = Array.from(document.querySelectorAll('[data-lightbox]')).filter(el => {
      return el.offsetParent !== null && !el.classList.contains('hidden');
    });
    activeLightboxItems = visibleItems.length > 0 ? visibleItems : Array.from(document.querySelectorAll('[data-lightbox]'));
  }

  function showLightboxIndex(index) {
    if (!activeLightboxItems.length) return;
    currentLightboxIndex = (index + activeLightboxItems.length) % activeLightboxItems.length;
    const el = activeLightboxItems[currentLightboxIndex];
    const src = el.getAttribute('data-img-src') || el.querySelector('img')?.src;
    const caption = el.getAttribute('data-caption') || el.querySelector('img')?.alt || 'SP Photography';

    if (src && lightboxImg) {
      lightboxImg.src = src;
      if (lightboxCaption) lightboxCaption.textContent = caption;
    }
  }

  // Event delegation on document so dynamic portfolio & services items also open lightbox
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-lightbox]');
    if (!el) return;
    // Don't trigger lightbox if user clicked a button or interactive link inside the card
    if (e.target.closest('button:not([data-lightbox])') || e.target.closest('a:not([data-lightbox])')) {
      return;
    }

    updateLightboxItems();
    const idx = activeLightboxItems.indexOf(el);
    currentLightboxIndex = idx >= 0 ? idx : 0;
    showLightboxIndex(currentLightboxIndex);
    openModal(lightbox);
  });

  if (lightboxPrevBtn) {
    lightboxPrevBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      showLightboxIndex(currentLightboxIndex - 1);
    });
  }

  if (lightboxNextBtn) {
    lightboxNextBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      showLightboxIndex(currentLightboxIndex + 1);
    });
  }

  // Keyboard navigation for Lightbox (Left / Right Arrow)
  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    if (e.key === 'ArrowLeft') {
      showLightboxIndex(currentLightboxIndex - 1);
    } else if (e.key === 'ArrowRight') {
      showLightboxIndex(currentLightboxIndex + 1);
    }
  });

  if (closeLightboxBtn) {
    closeLightboxBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      closeModal(lightbox);
    });
  }

  // =========================================================================
  // 7. Testimonials Slider
  // =========================================================================
  const cards = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('.carousel-dot');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');
  let currentIdx = 0;
  const totalCards = cards.length;

  function showSlide(index) {
    if (totalCards === 0) return;

    if (window.innerWidth <= 768) {
      // Mobile: Show single card with fade
      cards.forEach((c, idx) => {
        if (idx === index) {
          c.style.display = 'flex';
          c.style.opacity = '1';
        } else {
          c.style.display = 'none';
          c.style.opacity = '0';
        }
      });
      dots.forEach((d, idx) => {
        d.classList.toggle('active', idx === index);
      });
    } else {
      // Desktop: Show all 3 cards in grid, highlight active card
      cards.forEach((c, idx) => {
        c.style.display = 'flex';
        c.style.opacity = '1';
        c.classList.toggle('active-slide', idx === index);
      });
      dots.forEach((d, idx) => {
        d.classList.toggle('active', idx === index);
      });
    }
  }

  if (prevBtn && nextBtn && totalCards > 0) {
    prevBtn.addEventListener('click', (e) => {
      e.preventDefault();
      currentIdx = (currentIdx - 1 + totalCards) % totalCards;
      showSlide(currentIdx);
    });

    nextBtn.addEventListener('click', (e) => {
      e.preventDefault();
      currentIdx = (currentIdx + 1) % totalCards;
      showSlide(currentIdx);
    });

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', (e) => {
        e.preventDefault();
        currentIdx = idx;
        showSlide(currentIdx);
      });
    });

    // Auto rotate every 6s on mobile only
    setInterval(() => {
      if (window.innerWidth <= 768) {
        currentIdx = (currentIdx + 1) % totalCards;
        showSlide(currentIdx);
      }
    }, 6000);

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => showSlide(currentIdx), 100);
    });

    showSlide(currentIdx);
  }

  // =========================================================================
  // 10. Luxury Page Loader Handler
  // =========================================================================
  const pageLoader = document.getElementById('pageLoader');
  if (pageLoader) {
    const hideLoader = () => {
      pageLoader.classList.add('loaded');
      setTimeout(() => {
        pageLoader.style.display = 'none';
      }, 700);
    };

    if (document.readyState === 'complete') {
      setTimeout(hideLoader, 350);
    } else {
      window.addEventListener('load', () => setTimeout(hideLoader, 350));
      // Reliable fallback timeout so content is never blocked
      setTimeout(hideLoader, 2000);
    }
  }

  // =========================================================================
  // 11. Scroll to Top Floating Button
  // =========================================================================
  const scrollToTopBtn = document.getElementById('scrollToTop');
  if (scrollToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        scrollToTopBtn.classList.add('visible');
      } else {
        scrollToTopBtn.classList.remove('visible');
      }
    }, { passive: true });

    scrollToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // =========================================================================
  // 12. Active Nav Link ScrollSpy
  // =========================================================================
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  const sections = document.querySelectorAll('section[id], footer[id]');

  if (navLinks.length > 0 && sections.length > 0) {
    const updateActiveNav = () => {
      let currentSectionId = '';
      const scrollPos = window.scrollY + 180;

      sections.forEach(sec => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
          currentSectionId = sec.getAttribute('id');
        }
      });

      if (currentSectionId) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${currentSectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    };

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();
  }

  // =========================================================================
  // 13. Smooth Scroll Reveal (IntersectionObserver)
  // =========================================================================
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Graceful fallback for older browsers
    revealElements.forEach(el => el.classList.add('revealed'));
  }

  console.log("SP Photography website initialized smoothly with luxury animations, responsive modals & fast scrolling.");
});
