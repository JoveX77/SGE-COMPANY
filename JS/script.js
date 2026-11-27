/* ============================================================
   SGE COMPANY — MAIN SCRIPT
   File: JS/script.js
   Handles: nav toggle, sticky shadow, smooth scroll, portfolio
            filter, lightbox, order form → WhatsApp, contact form
            → WhatsApp, scroll reveal, footer year.
   ============================================================ */

(function () {
  "use strict";

  /* -------- COMPANY CONFIG -------- */
  // WhatsApp number: country code + number, NO "+", NO spaces, NO leading 0.
  const CONFIG = {
    whatsappNumber: "2349115327889", 
    phoneNumber: "+2349115327889",
    email: "sgecompany@gmail.com"
  };

  /* -------- Utility: safe query selectors -------- */
  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ============================================================
     1. MOBILE NAVIGATION
     ============================================================ */
  const navToggle = $("#navToggle");
  const navMenu   = $("#navMenu");

  if (navToggle && navMenu) {
    const closeMenu = () => {
      navMenu.classList.remove("is-open");
      navToggle.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = ""; // restore scroll
    };

    const openMenu = () => {
      navMenu.classList.add("is-open");
      navToggle.classList.add("is-open");
      navToggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden"; // prevent bg scroll
    };

    navToggle.addEventListener("click", () => {
      navMenu.classList.contains("is-open") ? closeMenu() : openMenu();
    });

    // Close when a link inside the menu is clicked
    $$(".nav__link, .nav__cta a", navMenu).forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    // Close when clicking outside the menu (on the overlay area)
    document.addEventListener("click", (e) => {
      if (
        navMenu.classList.contains("is-open") &&
        !navMenu.contains(e.target) &&
        !navToggle.contains(e.target)
      ) {
        closeMenu();
      }
    });

    // Close with Escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ============================================================
     2. STICKY HEADER SHADOW ON SCROLL
     ============================================================ */
  const header = $(".site-header");
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 20) {
        header.style.boxShadow = "0 6px 24px rgba(0, 0, 0, 0.12)";
      } else {
        header.style.boxShadow = "";
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ============================================================
     3. FOOTER YEAR
     ============================================================ */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ============================================================
     4. SCROLL REVEAL ANIMATION
     Adds .is-visible when an element with .reveal enters viewport.
     ============================================================ */
  const revealEls = $$(".reveal");
  if (revealEls.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    // Fallback: show all immediately
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ============================================================
     5. PORTFOLIO FILTER + LIGHTBOX
     ============================================================ */
  const portfolioGrid = $("#portfolioGrid");
  const filterBar     = $(".filter-bar");

  if (portfolioGrid && filterBar) {
    const items       = $$(".portfolio-item", portfolioGrid);
    const filterBtns  = $$(".filter-btn", filterBar);

    // ---- Filter ----
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");

        const cat = btn.dataset.filter;

        items.forEach((item) => {
          const itemCat = item.dataset.category;
          const show = cat === "all" || itemCat === cat;
          item.classList.toggle("is-hidden", !show);
        });
      });
    });

    // ---- Lightbox ----
    const lightbox = $("#lightbox");
    if (lightbox) {
      const lbImg     = $(".lightbox__img", lightbox);
      const lbCaption = $(".lightbox__caption", lightbox);
      const lbClose   = $(".lightbox__close", lightbox);

      const openLightbox = (img, caption) => {
        lbImg.src = img;
        lbCaption.textContent = caption || "";
        lightbox.classList.add("is-open");
        document.body.style.overflow = "hidden";
      };

      const closeLightbox = () => {
        lightbox.classList.remove("is-open");
        lbImg.src = "";
        document.body.style.overflow = "";
      };

      items.forEach((item) => {
        item.addEventListener("click", (e) => {
          const img = $("img", item);
          const titleEl = $("h3", item);
          if (img) {
            e.preventDefault();
            openLightbox(img.src, titleEl ? titleEl.textContent : "");
          }
        });
      });

      lbClose.addEventListener("click", closeLightbox);
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeLightbox();
      });
    }
  }

  /* ============================================================
     6. ORDER FORM → WHATSAPP
     ============================================================ */
  const orderForm = $("#orderForm");
  if (orderForm) {
    // Pre-select service from ?service=Graphics%20Design
    const params  = new URLSearchParams(window.location.search);
    const service = params.get("service");
    if (service) {
      const select = $("#service", orderForm);
      if (select) {
        Array.from(select.options).forEach((opt) => {
          if (opt.value === service) select.value = service;
        });
      }
    }

    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateForm(orderForm)) return;

      const data = new FormData(orderForm);
      const name     = (data.get("name") || "").toString().trim();
      const phone    = (data.get("phone") || "").toString().trim();
      const srv      = (data.get("service") || "").toString().trim();
      const desc     = (data.get("description") || "").toString().trim();
      const qty      = (data.get("quantity") || "").toString().trim();
      const size     = (data.get("size") || "").toString().trim();
      const notes    = (data.get("notes") || "").toString().trim();

      const message =
        `*NEW ORDER — SGE COMPANY*\n\n` +
        `*Name:* ${name}\n` +
        `*Phone:* ${phone}\n` +
        `*Service:* ${srv}\n` +
        (qty  ? `*Quantity:* ${qty}\n` : "") +
        (size ? `*Size:* ${size}\n` : "") +
        `*Project Details:* ${desc}\n` +
        (notes ? `*Additional Instructions:* ${notes}\n` : "") +
        `\n_Sent from the SGE Company website_`;

      const url =
        `https://wa.me/${CONFIG.whatsappNumber}?text=` +
        encodeURIComponent(message);

      window.open(url, "_blank");

      // Show success message
      const success = $("#orderSuccess");
      if (success) {
        success.classList.add("is-visible");
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      orderForm.reset();
    });
  }

  /* ============================================================
     7. CONTACT FORM → WHATSAPP
     ============================================================ */
  const contactForm = $("#contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateForm(contactForm)) return;

      const data = new FormData(contactForm);
      const name    = (data.get("name") || "").toString().trim();
      const email   = (data.get("email") || "").toString().trim();
      const phone   = (data.get("phone") || "").toString().trim();
      const subject = (data.get("subject") || "").toString().trim();
      const message = (data.get("message") || "").toString().trim();

      const waText =
        `*NEW ENQUIRY — SGE COMPANY*\n\n` +
        `*Name:* ${name}\n` +
        (email ? `*Email:* ${email}\n` : "") +
        (phone ? `*Phone:* ${phone}\n` : "") +
        (subject ? `*Subject:* ${subject}\n` : "") +
        `*Message:* ${message}\n` +
        `\n_Sent from the SGE Company website_`;

      const url =
        `https://wa.me/${CONFIG.whatsappNumber}?text=` +
        encodeURIComponent(waText);

      window.open(url, "_blank");

      const success = $("#contactSuccess");
      if (success) {
        success.classList.add("is-visible");
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      contactForm.reset();
    });
  }

  /* ============================================================
     8. FORM VALIDATION HELPER
     ============================================================ */
  function validateForm(form) {
    let isValid = true;

    // Clear previous errors
    $$(".form-error", form).forEach((el) => (el.textContent = ""));
    $$(".is-invalid", form).forEach((el) => el.classList.remove("is-invalid"));

    // Check every [required] field
    $$("[required]", form).forEach((field) => {
      const value = (field.value || "").trim();
      const isEmail = field.type === "email";
      const isPhone = field.type === "tel";

      let error = "";

      if (!value) {
        error = "This field is required.";
      } else if (isEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        error = "Please enter a valid email address.";
      } else if (isPhone && !/^[+\d][\d\s-]{6,}$/.test(value)) {
        error = "Please enter a valid phone number.";
      }

      if (error) {
        isValid = false;
        field.classList.add("is-invalid");
        // Find the associated .form-error (next sibling or inside parent)
        const errEl =
          field.parentElement.querySelector(".form-error") ||
          field.nextElementSibling;
        if (errEl && errEl.classList.contains("form-error")) {
          errEl.textContent = error;
        }
      }
    });

    if (!isValid) {
      // Focus first invalid field
      const firstInvalid = $(".is-invalid", form);
      if (firstInvalid) firstInvalid.focus();
    }

    return isValid;
  }

  /* ============================================================
     9. SMOOTH SCROLL FOR IN-PAGE ANCHOR LINKS
     ============================================================ */
  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (id.length > 1) {
        const target = $(id);
        if (target) {
          e.preventDefault();
          const headerOffset = 90;
          const y =
            target.getBoundingClientRect().top +
            window.scrollY -
            headerOffset;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      }
    });
  });

})();