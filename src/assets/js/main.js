(() => {
  "use strict";

  /* 0. Sélecteur de photo d'ambiance du Hero + Visionneuse plein écran <dialog> (Accueil & Fiches Gîtes) */
  const BASE = (document.body.dataset.base || "/").replace(/\/?$/, "/");
  const LANG = document.body.dataset.lang === "en" ? "en" : "fr";
  const JS_I18N = {
    fr: {
      discover: "Découvrir",
      previewAlt: (name) => `Aperçu du gîte ${name}`,
      nightsEstimate: (n) => `${n} nuit${n > 1 ? "s" : ""} · Estimation indicative`,
      nightsRate: (n, p) => `${n} nuit${n > 1 ? "s" : ""} × ${p},00 €`,
      totalDueFull: "Total à régler (100 %)",
      depositDue: "Acompte estimé (30 %)",
      fullNote: "Règlement intégral sans autre prélèvement avant votre arrivée.",
      depositNote: (bal) => `Solde de ${bal} à régler avant l'arrivée selon les modalités du contrat.`,
      calTitle: (name) => `Aperçu tarifaire · ${name}`,
      bookingThanks: (guest, unit, n) => `Merci ${guest}. Votre demande de pré-réservation pour ${unit} (${n} nuits) a bien été préparée en mode pré-production (le module de paiement Stripe / bancaire sera branché lors de la mise en ligne définitive).`,
      contactDemo: "Merci pour votre message. En environnement local de pré-production, l'envoi SMTP est désactivé ; sur o2switch, votre message sera transmis directement à Stéphanie & Cyril.",
    },
    en: {
      discover: "Explore",
      previewAlt: (name) => `Preview of ${name}`,
      nightsEstimate: (n) => `${n} night${n > 1 ? "s" : ""} · Indicative estimate`,
      nightsRate: (n, p) => `${n} night${n > 1 ? "s" : ""} × €${p}.00`,
      totalDueFull: "Total due (100%)",
      depositDue: "Estimated deposit (30%)",
      fullNote: "Full payment with no further charge before arrival.",
      depositNote: (bal) => `Remaining balance of ${bal} due before arrival as per booking terms.`,
      calTitle: (name) => `Rate preview · ${name}`,
      bookingThanks: (guest, unit, n) => `Thank you ${guest}. Your pre-booking request for ${unit} (${n} nights) has been prepared in pre-production mode (online card/Stripe payment will be connected at launch).`,
      contactDemo: "Thank you for your message. In local preview mode, SMTP sending is disabled; on o2switch production, your message is sent directly to Stéphanie & Cyril.",
    },
  }[LANG];
  const heroMainImg = document.querySelector("[data-hero-main-img]");
  const heroThumbs = Array.from(document.querySelectorAll("[data-hero-thumb]"));
  let activeHeroPath = heroThumbs[0]?.dataset.imgPath || "assets/photos/hero.webp";

  if (heroMainImg && heroThumbs.length) {
    heroThumbs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const imgPath = btn.dataset.imgPath;
        if (!imgPath) return;
        activeHeroPath = imgPath;
        heroMainImg.src = `${BASE}${imgPath.replace(/^\/+/, "")}`;
        heroMainImg.alt = btn.dataset.imgAlt || heroMainImg.alt;
        heroThumbs.forEach((other) => {
          other.setAttribute("aria-pressed", String(other === btn));
        });
      });
    });
  }

  const lightbox = document.querySelector("[data-hero-lightbox]");
  const galleryDataEl = document.querySelector("#lightbox-gallery-data");
  if (lightbox && galleryDataEl && typeof lightbox.showModal === "function") {
    let allSlides = [];
    try {
      allSlides = JSON.parse(galleryDataEl.textContent || "[]");
    } catch {
      allSlides = [];
    }

    if (allSlides.length) {
      let currentFilter = "all";
      let filteredSlides = allSlides;
      let currentIndex = 0;

      const lbImg = lightbox.querySelector("[data-lightbox-img]");
      const lbGite = lightbox.querySelector("[data-lightbox-gite]");
      const lbCaption = lightbox.querySelector("[data-lightbox-caption]");
      const lbCounter = lightbox.querySelector("[data-lightbox-counter]");
      const lbCta = lightbox.querySelector("[data-lightbox-cta]");
      const closeBtn = lightbox.querySelector("[data-lightbox-close]");
      const prevBtn = lightbox.querySelector("[data-lightbox-prev]");
      const nextBtn = lightbox.querySelector("[data-lightbox-next]");
      const filterBtns = Array.from(lightbox.querySelectorAll("[data-lightbox-filter]"));

      const applyFilter = (group, initialPath = null) => {
        currentFilter = group;
        filteredSlides = group === "all" ? allSlides : allSlides.filter((s) => s.group === group);
        if (!filteredSlides.length) filteredSlides = allSlides;
        filterBtns.forEach((btn) => {
          btn.setAttribute("aria-pressed", String(btn.dataset.lightboxFilter === group));
        });
        if (initialPath) {
          const found = filteredSlides.findIndex((s) => s.src === initialPath);
          currentIndex = found >= 0 ? found : 0;
        } else {
          currentIndex = 0;
        }
        renderSlide(currentIndex);
      };

      const renderSlide = (index) => {
        currentIndex = (index + filteredSlides.length) % filteredSlides.length;
        const slide = filteredSlides[currentIndex];
        if (lbImg) {
          lbImg.src = `${BASE}${slide.src.replace(/^\/+/, "")}`;
          lbImg.alt = slide.alt || "";
        }
        if (lbGite) lbGite.textContent = slide.giteName || "";
        if (lbCaption) lbCaption.textContent = slide.caption || "";
        if (lbCounter) lbCounter.textContent = `${currentIndex + 1} / ${filteredSlides.length}`;
        if (lbCta && slide.url) {
          lbCta.href = `${BASE}${slide.url.replace(/^\/+/, "")}`;
          lbCta.textContent = `${slide.ctaLabel || JS_I18N.discover} →`;
        }
      };

      const openAtPath = (path) => {
        applyFilter("all", path);
        if (!lightbox.open) lightbox.showModal();
      };

      const openAtIndex = (idx) => {
        currentFilter = "all";
        filteredSlides = allSlides;
        renderSlide(idx);
        if (!lightbox.open) lightbox.showModal();
      };

      document.querySelector("[data-hero-open-lightbox]")?.addEventListener("click", (event) => {
        event.stopPropagation();
        openAtPath(activeHeroPath);
      });

      document.querySelector("[data-hero-media-trigger]")?.addEventListener("click", () => {
        openAtPath(activeHeroPath);
      });

      document.querySelectorAll("[data-gite-lightbox-index]").forEach((fig) => {
        fig.addEventListener("click", () => {
          openAtIndex(Number(fig.dataset.giteLightboxIndex) || 0);
        });
      });

      filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => applyFilter(btn.dataset.lightboxFilter || "all"));
      });

      closeBtn?.addEventListener("click", () => lightbox.close());
      prevBtn?.addEventListener("click", () => renderSlide(currentIndex - 1));
      nextBtn?.addEventListener("click", () => renderSlide(currentIndex + 1));

      lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) lightbox.close();
      });

      lightbox.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          renderSlide(currentIndex - 1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          renderSlide(currentIndex + 1);
        }
      });
    }
  }

  /* 1. Menu burger responsive mobile & Menu déroulant ("Nos 3 Gîtes") */
  const burgerTrigger = document.querySelector("[data-burger-trigger]");
  const burgerMenu = document.querySelector("[data-burger-menu]");

  if (burgerTrigger && burgerMenu) {
    const closeBurger = () => {
      burgerTrigger.setAttribute("aria-expanded", "false");
      burgerTrigger.setAttribute("aria-label", "Ouvrir le menu de navigation");
      burgerMenu.classList.remove("is-open");
    };

    burgerTrigger.addEventListener("click", () => {
      const expanded = burgerTrigger.getAttribute("aria-expanded") === "true";
      burgerTrigger.setAttribute("aria-expanded", String(!expanded));
      burgerTrigger.setAttribute("aria-label", expanded ? "Ouvrir le menu de navigation" : "Fermer le menu de navigation");
      burgerMenu.classList.toggle("is-open", !expanded);
    });

    burgerMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeBurger);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeBurger();
    });
  }

  const dropdownTrigger = document.querySelector("[data-dropdown-trigger]");
  const dropdownMenu = document.querySelector("[data-dropdown-menu]");

  if (dropdownTrigger && dropdownMenu) {
    const closeMenu = () => {
      dropdownTrigger.setAttribute("aria-expanded", "false");
      dropdownMenu.classList.remove("is-open");
    };

    dropdownTrigger.addEventListener("click", () => {
      const expanded = dropdownTrigger.getAttribute("aria-expanded") === "true";
      dropdownTrigger.setAttribute("aria-expanded", String(!expanded));
      dropdownMenu.classList.toggle("is-open", !expanded);
    });

    document.addEventListener("click", (event) => {
      if (!dropdownTrigger.parentElement.contains(event.target)) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }

  /* 2. Tunnel de réservation en 3 étapes (/reservation/) */
  const bookingForm = document.querySelector("[data-booking-form]");
  if (bookingForm) {
    const BASE = (document.body.dataset.base || "/").replace(/\/?$/, "/");
    const UNITS = {
      "55": {
        name: "Le Ranch (4 pers. max)",
        price: 145,
        ota: 173,
        maxGuests: 4,
        photo: `${BASE}assets/photos/le-ranch/gite-le-ranch-02.webp`,
      },
      "65": {
        name: "L'Écrin (4 pers. max)",
        price: 175,
        ota: 203,
        maxGuests: 4,
        photo: `${BASE}assets/photos/l-ecrin/clos-baron-sur-odon-11.webp`,
      },
      "140": {
        name: "Le Cottage (9 pers. max)",
        price: 215,
        ota: 240,
        maxGuests: 9,
        photo: `${BASE}assets/photos/le-cottage/gite-le-cottage-05.webp`,
      },
    };

    const panels = Array.from(bookingForm.querySelectorAll("[data-step-panel]"));
    const stepBtns = Array.from(document.querySelectorAll("[data-step-btn]"));
    const checkinInput = bookingForm.querySelector("#book-checkin");
    const checkoutInput = bookingForm.querySelector("#book-checkout");
    const platterInput = bookingForm.querySelector("#opt-platter");
    const feedbackBox = bookingForm.querySelector("[data-booking-feedback]");

    let currentStep = 1;

    // Pré-remplissage depuis les paramètres d'URL (?unit=55|65|140&checkin=...&checkout=...)
    const params = new URLSearchParams(window.location.search);
    const paramUnit = params.get("unit");
    const unitMap = { ranch: "55", ecrin: "65", cottage: "140", "55": "55", "65": "65", "140": "140" };
    if (paramUnit && unitMap[paramUnit]) {
      const radio = bookingForm.querySelector(`input[name="selected_unit"][value="${unitMap[paramUnit]}"]`);
      if (radio) radio.checked = true;
    }
    if (params.get("checkin") && checkinInput) checkinInput.value = params.get("checkin");
    if (params.get("checkout") && checkoutInput) checkoutInput.value = params.get("checkout");

    const formatEuro = (val) =>
      val.toLocaleString(LANG === "en" ? "en-GB" : "fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";

    const getNights = () => {
      if (!checkinInput || !checkoutInput || !checkinInput.value || !checkoutInput.value) return 3;
      const start = new Date(checkinInput.value);
      const end = new Date(checkoutInput.value);
      const diff = Math.round((end - start) / 86400000);
      return diff >= 1 ? diff : 1;
    };

    const updateSummary = () => {
      const checkedUnit = bookingForm.querySelector('input[name="selected_unit"]:checked');
      const unitKey = checkedUnit ? checkedUnit.value : "140";
      const unit = UNITS[unitKey] || UNITS["140"];
      const nights = getNights();
      const hasPlatter = platterInput ? platterInput.checked : false;
      const schedule = bookingForm.querySelector('input[name="payment_schedule"]:checked')?.value || "deposit";

      const stayTotal = unit.price * nights;
      const total = stayTotal + (hasPlatter ? 45 : 0);
      const dueNow = schedule === "full" ? total : Math.round(total * 30) / 100;

      const sumImg = document.querySelector("[data-summary-img]");
      const sumTitle = document.querySelector("[data-summary-title]");
      const sumDates = document.querySelector("[data-summary-dates]");
      const sumNightLabel = document.querySelector("[data-summary-nights-label]");
      const sumNightVal = document.querySelector("[data-summary-nights-val]");
      const sumPlatterRow = document.querySelector("[data-summary-platter-row]");
      const sumDueLabel = document.querySelector("[data-summary-due-label]");
      const sumDueVal = document.querySelector("[data-summary-due-val]");
      const sumDueNote = document.querySelector("[data-summary-due-note]");

      if (sumImg) {
        sumImg.src = unit.photo;
        sumImg.alt = JS_I18N.previewAlt(unit.name);
      }
      if (sumTitle) sumTitle.textContent = unit.name;
      if (sumDates) {
        sumDates.textContent = JS_I18N.nightsEstimate(nights);
      }
      if (sumNightLabel) sumNightLabel.textContent = JS_I18N.nightsRate(nights, unit.price);
      if (sumNightVal) sumNightVal.textContent = formatEuro(stayTotal);
      if (sumPlatterRow) sumPlatterRow.hidden = !hasPlatter;
      if (sumDueLabel) {
        sumDueLabel.textContent = schedule === "full" ? JS_I18N.totalDueFull : JS_I18N.depositDue;
      }
      if (sumDueVal) sumDueVal.textContent = formatEuro(dueNow);
      if (sumDueNote) {
        sumDueNote.textContent =
          schedule === "full"
            ? JS_I18N.fullNote
            : JS_I18N.depositNote(formatEuro(total - dueNow));
      }

      // Mise à jour des prix affichés dans l'aperçu calendrier
      document.querySelectorAll("[data-cal-price]").forEach((el) => {
        el.textContent = `${unit.price} €`;
      });
      const calTitle = document.querySelector("[data-cal-title]");
      if (calTitle) calTitle.textContent = JS_I18N.calTitle(unit.name);
    };

    const showStep = (step) => {
      currentStep = step;
      panels.forEach((panel) => {
        const s = Number(panel.dataset.stepPanel);
        panel.hidden = s !== currentStep;
      });
      stepBtns.forEach((btn) => {
        const s = Number(btn.dataset.stepBtn);
        if (s === currentStep) {
          btn.setAttribute("aria-current", "step");
          btn.classList.remove("is-done");
        } else {
          btn.removeAttribute("aria-current");
          btn.classList.toggle("is-done", s < currentStep);
        }
      });
    };

    const validateCurrentStep = () => {
      const panel = panels.find((p) => Number(p.dataset.stepPanel) === currentStep);
      if (!panel) return true;
      const fields = panel.querySelectorAll("input[required], select[required], textarea[required]");
      for (const field of fields) {
        if (!field.checkValidity()) {
          field.reportValidity();
          return false;
        }
      }
      return true;
    };

    stepBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = Number(btn.dataset.stepBtn);
        if (target <= currentStep || validateCurrentStep()) {
          showStep(target);
        }
      });
    });

    bookingForm.querySelectorAll("[data-next-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (validateCurrentStep()) {
          showStep(Number(btn.dataset.nextStep));
          bookingForm.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    bookingForm.querySelectorAll("[data-prev-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        showStep(Number(btn.dataset.prevStep));
        bookingForm.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    bookingForm.addEventListener("change", updateSummary);

    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!validateCurrentStep()) return;
      if (feedbackBox) {
        const unitKey = bookingForm.querySelector('input[name="selected_unit"]:checked')?.value || "140";
        const unit = UNITS[unitKey];
        const guestName = bookingForm.querySelector("#guest-name")?.value || "";
        feedbackBox.hidden = false;
        feedbackBox.classList.remove("is-error");
        feedbackBox.textContent = JS_I18N.bookingThanks(guestName, unit.name, getNights());
        feedbackBox.focus();
      }
    });

    showStep(1);
    updateSummary();
  }

  /* 3. Feedback léger formulaire de contact (/contact/) */
  const contactForm = document.querySelector("[data-contact-form]");
  if (contactForm) {
    const feedback = contactForm.querySelector("[data-contact-feedback]");
    contactForm.addEventListener("submit", (event) => {
      if (contactForm.dataset.demoMode === "true") {
        event.preventDefault();
        if (!contactForm.checkValidity()) {
          contactForm.reportValidity();
          return;
        }
        if (feedback) {
          feedback.hidden = false;
          feedback.textContent = JS_I18N.contactDemo;
        }
      }
    });
  }
})();
