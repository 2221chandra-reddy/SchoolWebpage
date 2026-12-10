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
  const scrollProgress = document.getElementById("scrollProgress");
  const topBanner = document.getElementById("topBanner");
  const bannerClose = document.getElementById("bannerClose");
  const WHATSAPP_NUMBER = "918688734252";

  /* Logo loader — 2 seconds */
  const hideLoader = () => pageLoader?.classList.add("hide");
  window.addEventListener("load", () => {
    setTimeout(hideLoader, 2000);
  });
  setTimeout(hideLoader, 2500);

  /* Top admissions banner */
  if (topBanner && !sessionStorage.getItem("kflBannerClosed")) {
    document.body.classList.add("has-banner");
  } else if (topBanner) {
    topBanner.classList.add("hidden");
  }
  bannerClose?.addEventListener("click", () => {
    topBanner?.classList.add("hidden");
    document.body.classList.remove("has-banner");
    sessionStorage.setItem("kflBannerClosed", "1");
  });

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

  /* Header + back-to-top + scroll progress */
  const onScrollUI = () => {
    header.style.boxShadow =
      window.scrollY > 8 ? "0 8px 24px rgba(11, 37, 64, 0.06)" : "none";
    backTop?.classList.toggle("show", window.scrollY > 500);
    setActiveLink();
    if (scrollProgress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      scrollProgress.style.width = `${pct}%`;
    }
  };
  window.addEventListener("scroll", onScrollUI, { passive: true });
  onScrollUI();

  /* Hero image slider */
  const heroSlides = document.querySelectorAll(".hero-slider__img");
  const heroDots = document.getElementById("heroDots");
  let heroIndex = 0;
  if (heroSlides.length && heroDots) {
    const goHero = (i) => {
      heroSlides[heroIndex].classList.remove("is-active");
      heroDots.children[heroIndex]?.classList.remove("active");
      heroIndex = i;
      heroSlides[heroIndex].classList.add("is-active");
      heroDots.children[heroIndex]?.classList.add("active");
    };
    heroSlides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Show slide ${i + 1}`);
      if (i === 0) dot.classList.add("active");
      dot.addEventListener("click", () => goHero(i));
      heroDots.appendChild(dot);
    });
    setInterval(() => goHero((heroIndex + 1) % heroSlides.length), 4200);
  }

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

  const openWhatsApp = (text) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener");
  };

  enrollForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(enrollForm);
    const msg = `Hi Kidz Fun Learn,\nI want to enroll my child.\n\nParent: ${data.get("parent")}\nPhone: ${data.get("phone")}\nProgram: ${data.get("program")}\nChild Age: ${data.get("age")}`;
    enrollSuccess.hidden = false;
    openWhatsApp(msg);
    setTimeout(() => {
      closeEnroll();
      enrollSuccess.hidden = true;
      enrollForm.reset();
    }, 1200);
  });

  /* Contact form → WhatsApp */
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(contactForm);
    const msg = `Hi Kidz Fun Learn,\n\nName: ${data.get("name")}\nPhone: ${data.get("phone")}\nMessage: ${data.get("message")}`;
    formSuccess.hidden = false;
    openWhatsApp(msg);
    setTimeout(() => {
      formSuccess.hidden = true;
      contactForm.reset();
    }, 2500);
  });

  /* Escape closes overlays */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeEnroll();
    }
  });

  /* Jolly Phonics sound board */
  const phonicsBoard = document.getElementById("phonicsBoard");
  const phonicsNote = document.getElementById("phonicsNote");
  const phonicsHints = {
    s: "sssnake — /s/",
    a: "apple — /a/",
    t: "tennis — /t/",
    i: "insect — /i/",
    p: "pop — /p/",
    n: "nose — /n/",
    c: "cat — /k/",
    k: "kite — /k/",
    e: "egg — /e/",
    h: "hat — /h/",
    r: "robot — /r/",
    m: "mouse — /m/",
    d: "drum — /d/",
    g: "girl — /g/",
    o: "orange — /o/",
    u: "umbrella — /u/",
    l: "leg — /l/",
    f: "fish — /f/",
    b: "bat — /b/",
    ai: "rain — /ai/",
    j: "jelly — /j/",
    oa: "boat — /oa/",
    ie: "pie — /ie/",
    ee: "bee — /ee/",
  };

  const speakSound = (sound) => {
    if (!("speechSynthesis" in window)) {
      if (phonicsNote) phonicsNote.textContent = `Sound: /${sound}/ — ${phonicsHints[sound] || sound}`;
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(sound);
    utter.rate = 0.75;
    utter.pitch = 1.15;
    utter.lang = "en-GB";
    window.speechSynthesis.speak(utter);
  };

  phonicsBoard?.addEventListener("click", (e) => {
    const key = e.target.closest(".phonics__key");
    if (!key) return;
    phonicsBoard.querySelectorAll(".phonics__key").forEach((k) => k.classList.remove("active"));
    key.classList.add("active");
    const sound = key.dataset.sound;
    speakSound(sound);
    if (phonicsNote) {
      phonicsNote.textContent = `Now sounding: ${sound.toUpperCase()} — ${phonicsHints[sound] || `/${sound}/`}`;
    }
  });
})();
