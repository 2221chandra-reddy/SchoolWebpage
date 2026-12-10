/* Little Buds Preschool — next-level interactions */
(() => {
  const header = document.getElementById("header");
  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.querySelectorAll(".nav__link");
  const sections = document.querySelectorAll("main section[id]");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery__item");
  const contactForm = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");
  const enrollModal = document.getElementById("enrollModal");
  const enrollForm = document.getElementById("enrollForm");
  const enrollClose = document.getElementById("enrollClose");
  const enrollSuccess = document.getElementById("enrollSuccess");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const backTop = document.getElementById("backTop");
  const pageLoader = document.getElementById("pageLoader");
  const openEnrollBtns = document.querySelectorAll("[data-open-enroll]");

  /* Logo loader — 2 seconds */
  const hideLoader = () => pageLoader?.classList.add("hide");
  window.addEventListener("load", () => {
    setTimeout(hideLoader, 2000);
  });
  setTimeout(hideLoader, 2500);

  /* Mobile nav */
  navToggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });

  /* Active nav on scroll */
  const setActiveLink = () => {
    const y = window.scrollY + 120;
    let current = "home";
    sections.forEach((section) => {
      if (section.offsetTop <= y) current = section.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  };

  /* Header + back-to-top */
  const onScrollUI = () => {
    header.style.boxShadow =
      window.scrollY > 8 ? "0 8px 24px rgba(11, 37, 64, 0.06)" : "none";
    backTop?.classList.toggle("show", window.scrollY > 500);
    setActiveLink();
  };
  window.addEventListener("scroll", onScrollUI, { passive: true });
  onScrollUI();

  backTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* Scroll reveal */
  const revealEls = document.querySelectorAll(".reveal");
  const markInView = (el) => el.classList.add("in");

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            markInView(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -10% 0px" }
    );
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
        markInView(el);
      } else {
        io.observe(el);
      }
    });
  } else {
    revealEls.forEach(markInView);
  }

  /* Ensure first-screen content never stays hidden */
  document.querySelectorAll(".hero .reveal").forEach(markInView);

  /* Stats counters */
  const counters = document.querySelectorAll("[data-count]");
  const animateCount = (el) => {
    const target = Number(el.dataset.count) || 0;
    const duration = 1400;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if (counters.length && "IntersectionObserver" in window) {
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            cio.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => cio.observe(c));
  }

  /* Gallery filters */
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      galleryItems.forEach((item) => {
        const show = filter === "all" || item.dataset.cat === filter;
        item.classList.toggle("hide", !show);
      });
    });
  });

  /* Lightbox */
  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      const caption = item.querySelector("figcaption");
      if (!img || !lightbox) return;
      lightboxImg.src = img.src.replace("w=600", "w=1200");
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = caption?.textContent || "";
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.style.overflow = "";
  };
  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  /* Enrollment modal */
  const openEnroll = () => {
    enrollSuccess.hidden = true;
    enrollForm?.reset();
    if (typeof enrollModal.showModal === "function") enrollModal.showModal();
  };
  const closeEnroll = () => {
    if (enrollModal?.open) enrollModal.close();
  };

  openEnrollBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      nav.classList.remove("open");
      navToggle?.setAttribute("aria-expanded", "false");
      openEnroll();
    })
  );
  enrollClose?.addEventListener("click", closeEnroll);

  enrollForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    enrollSuccess.hidden = false;
    setTimeout(() => {
      closeEnroll();
      enrollSuccess.hidden = true;
      enrollForm.reset();
    }, 1600);
  });

  /* Contact form */
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    formSuccess.hidden = false;
    contactForm.reset();
    setTimeout(() => {
      formSuccess.hidden = true;
    }, 4000);
  });

  /* Escape closes overlays */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeEnroll();
    }
  });
})();
