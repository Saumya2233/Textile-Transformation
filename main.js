(function () {
  var header = document.querySelector("[data-header]");
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 768px)").matches) {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  /* Mobile dropdown */
  var ddBtn = document.querySelector("[data-dropdown-btn]");
  var ddRoot = ddBtn && ddBtn.closest(".nav-item--dropdown");
  if (ddBtn && ddRoot) {
    ddBtn.addEventListener("click", function (e) {
      if (!window.matchMedia("(max-width: 768px)").matches) return;
      e.preventDefault();
      var open = ddRoot.classList.toggle("is-open");
      ddBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var yearEl = document.querySelector("[data-year]");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* Product gallery */
  var galleryRoot = document.querySelector("[data-product-gallery]");
  if (galleryRoot) {
    var mainImg = galleryRoot.querySelector("[data-gallery-main]");
    var thumbs = galleryRoot.querySelectorAll(".thumb");
    var prev = galleryRoot.querySelector("[data-gallery-prev]");
    var next = galleryRoot.querySelector("[data-gallery-next]");
    var urls = [];
    thumbs.forEach(function (t) {
      var im = t.querySelector("img");
      if (im && im.src) {
        urls.push(im.src.replace(/[?&]w=\d+/i, "?w=900&h=1100&fit=crop"));
      }
    });
    if (urls.length === 0 && mainImg) urls = [mainImg.src];

    var idx = 0;

    function setActive(i) {
      idx = (i + urls.length) % urls.length;
      if (mainImg) mainImg.src = urls[idx];
      thumbs.forEach(function (t, j) {
        var on = j === idx;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", on ? "true" : "false");
      });
    }

    thumbs.forEach(function (t) {
      t.addEventListener("click", function () {
        var i = parseInt(t.getAttribute("data-gallery-index"), 10);
        if (!isNaN(i)) setActive(i);
      });
    });

    if (prev)
      prev.addEventListener("click", function () {
        setActive(idx - 1);
      });
    if (next)
      next.addEventListener("click", function () {
        setActive(idx + 1);
      });
  }

  /* Process tabs */
  var processRoot = document.querySelector("[data-process]");
  if (processRoot) {
    var tabs = processRoot.querySelectorAll(".process-tab");
    var panels = processRoot.querySelectorAll(".process-panel-block");
    var imgs = [
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=520&fit=crop",
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=520&fit=crop",
      "https://images.unsplash.com/photo-1504917595217-df1695a0f8a0?w=800&h=520&fit=crop",
    ];
    var procImg = processRoot.querySelector("[data-process-img]");
    var imgIdx = 0;

    function showStep(step) {
      tabs.forEach(function (tab) {
        var s = tab.getAttribute("data-step");
        var on = s === String(step);
        tab.classList.toggle("is-active", on);
        tab.setAttribute("aria-selected", on ? "true" : "false");
      });
      panels.forEach(function (p) {
        var s = p.getAttribute("data-panel");
        var on = s === String(step);
        p.hidden = !on;
        p.classList.toggle("is-active", on);
      });
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var step = tab.getAttribute("data-step");
        if (step !== null) showStep(step);
      });
    });

    var pPrev = processRoot.querySelector("[data-process-prev]");
    var pNext = processRoot.querySelector("[data-process-next]");
    function bumpProcImg(delta) {
      imgIdx = (imgIdx + delta + imgs.length) % imgs.length;
      if (procImg) procImg.src = imgs[imgIdx];
    }
    if (pPrev)
      pPrev.addEventListener("click", function () {
        bumpProcImg(-1);
      });
    if (pNext)
      pNext.addEventListener("click", function () {
        bumpProcImg(1);
      });
  }

  /* FAQ accordion */
  var accRoot = document.querySelector("[data-accordion]");
  if (accRoot) {
    accRoot.querySelectorAll("[data-accordion-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.closest(".faq-item");
        var panel = item && item.querySelector(".faq-panel");
        var open = item.classList.contains("is-open");
        accRoot.querySelectorAll(".faq-item").forEach(function (other) {
          other.classList.remove("is-open");
          var b = other.querySelector("[data-accordion-btn]");
          var p = other.querySelector(".faq-panel");
          if (b) b.setAttribute("aria-expanded", "false");
          if (p) p.hidden = true;
        });
        if (!open && item && panel) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
          panel.hidden = false;
        }
      });
    });
  }

  /* Apps horizontal scroll */
  var apps = document.querySelector("[data-apps-scroller]");
  var appsPrev = document.querySelector("[data-apps-prev]");
  var appsNext = document.querySelector("[data-apps-next]");
  if (apps && appsPrev && appsNext) {
    function scrollByCard(dir) {
      var card = apps.querySelector(".apps-card");
      var w = card ? card.offsetWidth + 16 : 320;
      apps.scrollBy({ left: dir * w, behavior: "smooth" });
    }
    appsPrev.addEventListener("click", function () {
      scrollByCard(-1);
    });
    appsNext.addEventListener("click", function () {
      scrollByCard(1);
    });
  }

  /* Forms */
  var catalogForm = document.querySelector("[data-catalog-form]");
  if (catalogForm) {
    catalogForm.addEventListener("submit", function (e) {
      e.preventDefault();
      catalogForm.reset();
      alert("Thanks — we’ll send the catalogue. (Demo: no email was sent.)");
    });
  }

  var contactForm = document.querySelector("[data-contact-form]");
  var formMsg = document.querySelector("[data-form-msg]");
  if (contactForm && formMsg) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      formMsg.hidden = false;
      formMsg.textContent =
        "Thanks — we’ll be in touch shortly. (Demo: form not submitted.)";
      contactForm.reset();
    });
  }
})();
const qs = (sel, el = document) => el.querySelector(sel);
const qsa = (sel, el = document) => [...el.querySelectorAll(sel)];

function initHeroCarousel() {
  const activeImage = qs("#activeImage");
  const thumbs = qs("#thumbs");
  const prevBtn = qs("#prevBtn");
  const nextBtn = qs("#nextBtn");
  const zoom = qs("#zoomPreview");

  if (!activeImage || !thumbs || !prevBtn || !nextBtn || !zoom) return;

const images = [
  "https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1400&q=80",
];
  let index = 0;

  function renderThumbs() {
    thumbs.innerHTML = "";

    images.forEach((src, i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "thumb";
      button.setAttribute("aria-label", `View image ${i + 1}`);

      const img = document.createElement("img");
      img.src = src;
      img.alt = "";
      img.loading = "lazy";

      button.appendChild(img);
      button.addEventListener("click", () => setIndex(i));
      thumbs.appendChild(button);
    });
  }

  function setIndex(i) {
    index = (i + images.length) % images.length;
    activeImage.src = images[index];

    qsa(".thumb", thumbs).forEach((thumb, thumbIndex) => {
      thumb.classList.toggle("is-active", thumbIndex === index);
    });

    zoom.style.backgroundImage = `url("${images[index]}")`;
    zoom.style.backgroundSize = "220% 220%";
  }

  prevBtn.addEventListener("click", () => setIndex(index - 1));
  nextBtn.addEventListener("click", () => setIndex(index + 1));

  const gallery = qs(".gallery");
  gallery?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") setIndex(index - 1);
    if (e.key === "ArrowRight") setIndex(index + 1);
  });

  const wrap = activeImage.closest(".gallery__imageWrap");

  function showZoom() {
    zoom.classList.add("is-visible");
  }

  function hideZoom() {
    zoom.classList.remove("is-visible");
  }

  function onMove(e) {
    const rect = wrap.getBoundingClientRect();
    const x = Math.min(Math.max(0, e.clientX - rect.left), rect.width);
    const y = Math.min(Math.max(0, e.clientY - rect.top), rect.height);

    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;

    zoom.style.backgroundPosition = `${px}% ${py}%`;
  }

  wrap?.addEventListener("mouseenter", showZoom);
  wrap?.addEventListener("mouseleave", hideZoom);
  wrap?.addEventListener("mousemove", onMove);
  wrap?.addEventListener("focusin", showZoom);
  wrap?.addEventListener("focusout", hideZoom);

  renderThumbs();
  setIndex(0);
}

initHeroCarousel();
