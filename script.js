// Mobile navigation toggle
const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (navToggle && primaryNav) {
  const toggleIcon = navToggle.querySelector("i");

  const setMenuOpen = (isOpen) => {
    primaryNav.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    if (toggleIcon) {
      toggleIcon.className = isOpen ? "bi bi-x-lg" : "bi bi-list";
    }
  };

  navToggle.addEventListener("click", () => {
    const isOpen = !primaryNav.classList.contains("is-open");
    setMenuOpen(isOpen);
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
      setMenuOpen(false);
      navToggle.focus();
    }
  });
}

// Front-page photo sliding window + interactive lightbox
const sliderTrack = document.querySelector("#photo-slider-track");
const prevBtn = document.querySelector("#slider-prev");
const nextBtn = document.querySelector("#slider-next");
const dotsContainer = document.querySelector("#slider-dots");
const counterEl = document.querySelector("#slider-counter");
const sliderCard = document.querySelector(".slider-card");
const progressBar = document.querySelector("#slider-progress-bar");
const toggleBtn = document.querySelector("#slider-toggle");
const expandBtn = document.querySelector("#slider-expand");

const lightbox = document.querySelector("#photo-lightbox");
const lightboxImg = document.querySelector("#lightbox-img");
const lightboxCaption = document.querySelector("#lightbox-caption");
const lightboxClose = document.querySelector("#lightbox-close");
const lightboxPrev = document.querySelector("#lightbox-prev");
const lightboxNext = document.querySelector("#lightbox-next");

if (sliderTrack && dotsContainer) {
  const slides = Array.from(sliderTrack.querySelectorAll(".slide"));
  let currentIndex = 0;
  let autoSlideTimer = null;
  let isPaused = false;
  let touchStartX = 0;

  // Build indicator dots
  slides.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "slider-dot";
    dot.setAttribute("aria-label", `Show photo ${idx + 1}`);
    dot.addEventListener("click", () => {
      goToSlide(idx);
      restartAutoSlide();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = Array.from(dotsContainer.querySelectorAll(".slider-dot"));

  function restartProgressAnimation() {
    if (!progressBar) return;
    progressBar.classList.remove("is-animating");
    if (isPaused) return;
    // Force reflow so the CSS progress bar restarts smoothly from 0%
    void progressBar.offsetWidth;
    progressBar.classList.add("is-animating");
  }

  function updateLightboxContent() {
    if (!lightbox || lightbox.hidden) return;
    const activeSlide = slides[currentIndex];
    const img = activeSlide.querySelector("img");
    const titleEl = activeSlide.querySelector("figcaption strong");
    if (lightboxImg && img) {
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt;
    }
    if (lightboxCaption && titleEl) {
      lightboxCaption.textContent = titleEl.textContent;
    }
  }

  function goToSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    sliderTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === currentIndex));
    if (counterEl) {
      counterEl.textContent = `${currentIndex + 1} / ${slides.length}`;
    }
    updateLightboxContent();
  }

  function startAutoSlide() {
    stopAutoSlide();
    if (isPaused) return;
    restartProgressAnimation();
    autoSlideTimer = setInterval(() => {
      goToSlide(currentIndex + 1);
      restartProgressAnimation();
    }, 4500);
  }

  function stopAutoSlide() {
    if (autoSlideTimer) {
      clearInterval(autoSlideTimer);
      autoSlideTimer = null;
    }
    if (progressBar) {
      progressBar.classList.remove("is-animating");
    }
  }

  function restartAutoSlide() {
    if (!isPaused) {
      startAutoSlide();
    }
  }

  function updateToggleButton() {
    if (!toggleBtn) return;
    const icon = toggleBtn.querySelector("i");
    toggleBtn.setAttribute("aria-label", isPaused ? "Play slideshow" : "Pause slideshow");
    if (icon) {
      icon.className = isPaused ? "bi bi-play-fill" : "bi bi-pause-fill";
    }
  }

  function openLightbox() {
    if (!lightbox || slides[currentIndex].classList.contains("is-fallback")) return;
    lightbox.hidden = false;
    updateLightboxContent();
    stopAutoSlide();
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    restartAutoSlide();
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      goToSlide(currentIndex - 1);
      restartAutoSlide();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      goToSlide(currentIndex + 1);
      restartAutoSlide();
    });
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      isPaused = !isPaused;
      updateToggleButton();
      if (isPaused) {
        stopAutoSlide();
      } else {
        startAutoSlide();
      }
    });
  }

  if (expandBtn) {
    expandBtn.addEventListener("click", openLightbox);
  }

  if (sliderCard) {
    sliderCard.addEventListener("mouseenter", stopAutoSlide);
    sliderCard.addEventListener("mouseleave", () => {
      if (!lightbox || lightbox.hidden) {
        restartAutoSlide();
      }
    });

    sliderCard.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        goToSlide(currentIndex - 1);
        restartAutoSlide();
      } else if (event.key === "ArrowRight") {
        goToSlide(currentIndex + 1);
        restartAutoSlide();
      }
    });

    sliderCard.addEventListener(
      "touchstart",
      (event) => {
        touchStartX = event.changedTouches[0].clientX;
      },
      { passive: true }
    );

    sliderCard.addEventListener(
      "touchend",
      (event) => {
        const diff = event.changedTouches[0].clientX - touchStartX;
        if (Math.abs(diff) > 40) {
          goToSlide(diff > 0 ? currentIndex - 1 : currentIndex + 1);
          restartAutoSlide();
        }
      },
      { passive: true }
    );
  }

  // Click any slide photo to view in lightbox
  slides.forEach((slide, idx) => {
    slide.addEventListener("click", () => {
      goToSlide(idx);
      openLightbox();
    });

    const img = slide.querySelector("img");
    if (img) {
      img.addEventListener("error", () => {
        slide.classList.add("is-fallback");
      });
    }
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () => goToSlide(currentIndex - 1));
  }

  if (lightboxNext) {
    lightboxNext.addEventListener("click", () => goToSlide(currentIndex + 1));
  }

  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (!lightbox || lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") goToSlide(currentIndex - 1);
    if (event.key === "ArrowRight") goToSlide(currentIndex + 1);
  });

  goToSlide(0);
  startAutoSlide();
}

// Graceful initials fallback for Panchayat Body photos
document.querySelectorAll(".profile-photo-wrap").forEach((wrap) => {
  const img = wrap.querySelector("img");
  const initials = wrap.getAttribute("data-initials") || "GP";
  if (!img) {
    wrap.textContent = initials;
    return;
  }
  img.addEventListener("error", () => {
    wrap.textContent = initials;
  });
});

// Citizen inquiry form handler (ready to connect to Supabase/API later)
const inquiryForm = document.querySelector("#inquiry-form");
const formFeedback = document.querySelector("#form-feedback");

if (inquiryForm && formFeedback) {
  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = inquiryForm.querySelector("#name").value.trim();
    const ward = inquiryForm.querySelector("#ward").value.trim();
    const message = inquiryForm.querySelector("#message").value.trim();

    if (!name || !ward || !message) {
      return;
    }

    formFeedback.textContent = `Thank you, ${name} (${ward}). Your inquiry has been recorded locally. Connect a backend or Supabase later to save submissions online.`;
    formFeedback.hidden = false;
    inquiryForm.reset();
  });
}

// Keep footer copyright year current
const yearElement = document.querySelector("#current-year");
if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}
