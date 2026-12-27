/* ==========================================================================
   CASA DA BEMPOSTA — JavaScript Principal
   Funcionalidades: menu móvel, scroll header, animações, lightbox,
   modal de pedido de reserva e filtros na página de Experiências.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. Cabeçalho fixo com mudança de cor ao fazer scroll + botão topo
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const backToTop = document.getElementById('backToTop');

  const handleScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 40);
    if (backToTop) backToTop.classList.toggle('visible', y > 500);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     2. Menu móvel
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const navMobile = document.getElementById('navMobile');

  const setMenuState = (open) => {
    if (!menuToggle || !navMobile) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    navMobile.classList.toggle('open', open);
    navMobile.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('no-scroll', open);
  };

  if (menuToggle && navMobile) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuState(!isOpen);
    });

    navMobile.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => setMenuState(false));
    });
  }

  /* ------------------------------------------------------------------------
     3. Animação suave ao aparecer no ecrã
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     4. Lightbox da Galeria
     ------------------------------------------------------------------------ */
  const galleryButtons = Array.from(document.querySelectorAll('[data-lightbox]'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let currentIndex = 0;

  const showLightboxImage = (index) => {
    if (!galleryButtons.length || !lightboxImg) return;
    currentIndex = (index + galleryButtons.length) % galleryButtons.length;
    const btn = galleryButtons[currentIndex];
    const img = btn.querySelector('img');
    lightboxImg.src = img ? img.src : btn.dataset.lightbox;
    lightboxImg.alt = img ? img.alt : '';
    if (lightboxCaption) {
      lightboxCaption.textContent = img ? img.alt : '';
    }
  };

  const openLightbox = (index) => {
    if (!lightbox) return;
    showLightboxImage(index);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  };

  if (galleryButtons.length && lightbox) {
    galleryButtons.forEach((btn, idx) => {
      btn.addEventListener('click', () => openLightbox(idx));
    });

    lightboxClose?.addEventListener('click', closeLightbox);
    lightboxPrev?.addEventListener('click', () => showLightboxImage(currentIndex - 1));
    lightboxNext?.addEventListener('click', () => showLightboxImage(currentIndex + 1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showLightboxImage(currentIndex - 1);
      if (e.key === 'ArrowRight') showLightboxImage(currentIndex + 1);
    });
  }

  /* ------------------------------------------------------------------------
     5. Modal de Pedido de Reserva (abre e prepara e-mail para reservas@)
     ------------------------------------------------------------------------ */
  const reserveModal = document.getElementById('reserveModal');
  const reserveTriggers = document.querySelectorAll('[data-open-reserve]');
  const reserveClose = document.getElementById('reserveClose');
  const reserveForm = document.getElementById('reserveForm');

  const openReserve = () => {
    if (!reserveModal) return;
    reserveModal.classList.add('open');
    reserveModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  };

  const closeReserve = () => {
    if (!reserveModal) return;
    reserveModal.classList.remove('open');
    reserveModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  };

  reserveTriggers.forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openReserve();
    });
  });

  reserveClose?.addEventListener('click', closeReserve);

  reserveModal?.addEventListener('click', (e) => {
    if (e.target === reserveModal) closeReserve();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && reserveModal?.classList.contains('open')) {
      closeReserve();
    }
  });

  if (reserveForm) {
    // Impede escolher datas passadas
    const today = new Date().toISOString().split('T')[0];
    const checkinInput = document.getElementById('resCheckin');
    const checkoutInput = document.getElementById('resCheckout');

    if (checkinInput) {
      checkinInput.min = today;
      checkinInput.addEventListener('change', () => {
        if (checkoutInput && checkinInput.value) {
          checkoutInput.min = checkinInput.value;
          if (checkoutInput.value && checkoutInput.value <= checkinInput.value) {
            checkoutInput.value = '';
          }
        }
      });
    }

    reserveForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = document.getElementById('resNome')?.value.trim() || '';
      const email = document.getElementById('resEmail')?.value.trim() || '';
      const checkin = checkinInput?.value || '';
      const checkout = checkoutInput?.value || '';
      const hospedes = document.getElementById('resHospedes')?.value || '2';
      const mensagem = document.getElementById('resMensagem')?.value.trim() || '';

      const subject = encodeURIComponent(
        `Pedido de Reserva — Casa da Bemposta (${checkin} a ${checkout})`
      );
      const body = encodeURIComponent(
        [
          `Olá, Casa da Bemposta!`,
          ``,
          `Gostaria de saber disponibilidade e valor para a seguinte estadia:`,
          `• Nome: ${nome}`,
          `• E-mail: ${email}`,
          `• Check-in: ${checkin}`,
          `• Check-out: ${checkout}`,
          `• Hóspedes: ${hospedes}`,
          mensagem ? `• Mensagem: ${mensagem}` : '',
          ``,
          `Obrigado(a)!`
        ]
          .filter(Boolean)
          .join('\n')
      );

      window.location.href = `mailto:reservas@casadabemposta.pt?subject=${subject}&body=${body}`;
      closeReserve();
    });
  }

  /* ------------------------------------------------------------------------
     6. Pesquisa e filtros na página Experiências e Utilidades
     ------------------------------------------------------------------------ */
  const filterBars = document.querySelectorAll('[data-filter-section]');

  filterBars.forEach((bar) => {
    const sectionKey = bar.dataset.filterSection;
    const grid = document.querySelector(`[data-filter-grid="${sectionKey}"]`);
    if (!grid) return;

    const searchInput = bar.querySelector('.filter-search');
    const chips = Array.from(bar.querySelectorAll('.chip'));
    const cards = Array.from(grid.querySelectorAll('.place-card'));
    const emptyState = grid.querySelector('.empty-state');
    let activeLoc = 'todos';

    const applyFilters = () => {
      const query = (searchInput?.value || '').trim().toLowerCase();
      let visibleCount = 0;

      cards.forEach((card) => {
        const text = card.textContent.toLowerCase();
        const loc = (card.dataset.loc || '').toLowerCase();
        const matchesLoc = activeLoc === 'todos' || loc.includes(activeLoc);
        const matchesQuery = !query || text.includes(query);
        const visible = matchesLoc && matchesQuery;
        card.classList.toggle('hidden', !visible);
        if (visible) visibleCount++;
      });

      if (emptyState) {
        emptyState.classList.toggle('visible', visibleCount === 0);
      }
    };

    searchInput?.addEventListener('input', applyFilters);

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        chips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        activeLoc = chip.dataset.loc || 'todos';
        applyFilters();
      });
    });
  });
});
