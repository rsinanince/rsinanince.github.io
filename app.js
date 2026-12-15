(function () {
  var grid = document.getElementById("gallery-grid");
  var errorBox = document.getElementById("load-error");
  var box = document.getElementById("lightbox");
  var lbImg = document.getElementById("lb-img");
  var lbCount = document.getElementById("lb-count");
  var lbCaption = document.getElementById("lb-caption");
  var lbPlace = document.getElementById("lb-place");
  var lbStory = document.getElementById("lb-story");
  var lbInfo = document.getElementById("lb-info");
  var current = 0;
  var view = PHOTOS.slice(); // photos currently shown (after filtering)
  var infoOn = true;
  try { infoOn = localStorage.getItem("infoOn") !== "0"; } catch (e) {}

  document.getElementById("year").textContent = new Date().getFullYear();

  if (typeof PHOTOS === "undefined" || !PHOTOS.length) {
    errorBox.hidden = false;
    return;
  }

  function alt(p, i) { return p.title || "Photograph " + (i + 1); }

  // Hero image
  var hero = document.getElementById("hero-img");
  hero.src = "foto/" + HERO + ".jpg";
  var heroPhoto = PHOTOS.filter(function (p) { return p.file === HERO; })[0];
  var heroCap = document.getElementById("hero-cap");
  heroCap.textContent = heroPhoto && heroPhoto.tags ? heroPhoto.tags.join(" · ") : "";

  // Header is transparent over the hero, solid after scrolling past it
  var topBar = document.getElementById("site-top");
  function onScroll() {
    topBar.classList.toggle("solid", window.scrollY > document.querySelector(".hero").offsetHeight - 80);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  // Gallery grid (small previews)
  var buttons = [];
  PHOTOS.forEach(function (p, i) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("aria-label", "View larger: " + alt(p, i));
    var img = document.createElement("img");
    img.src = "foto/thumb/" + p.file + ".jpg";
    img.width = p.w;
    img.height = p.h;
    img.alt = alt(p, i);
    img.loading = "lazy";
    img.decoding = "async";
    btn.style.flexGrow = String(Math.round(p.w / p.h * 100));
    btn.style.flexBasis = "calc(var(--row) * " + (p.w / p.h).toFixed(4) + ")";
    btn.appendChild(img);
    btn.addEventListener("click", function () { show(view.indexOf(p)); box.showModal(); });
    grid.appendChild(btn);
    buttons.push(btn);
  });

  // Category filter (like a photographer's gallery page)
  var filterBox = document.getElementById("filters");
  var used = (typeof CATEGORIES !== "undefined" ? CATEGORIES : []).filter(function (c) {
    return PHOTOS.some(function (p) { return p.tags && p.tags.indexOf(c) !== -1; });
  });
  function applyFilter(cat) {
    view = PHOTOS.filter(function (p) { return !cat || (p.tags && p.tags.indexOf(cat) !== -1); });
    PHOTOS.forEach(function (p, i) { buttons[i].hidden = view.indexOf(p) === -1; });
    Array.prototype.forEach.call(filterBox.children, function (b) {
      b.setAttribute("aria-pressed", (b.getAttribute("data-cat") || "") === (cat || "") ? "true" : "false");
    });
  }
  if (used.length) {
    ["Show All"].concat(used).forEach(function (c, k) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = c;
      b.setAttribute("data-cat", k ? c : "");
      b.addEventListener("click", function () { applyFilter(k ? c : ""); });
      filterBox.appendChild(b);
    });
    applyFilter("");
  } else {
    filterBox.hidden = true;
  }

  // Lightbox (full-size photos)
  function preload(i) {
    var n = view.length;
    var im = new Image();
    im.src = "foto/" + view[(i + n) % n].file + ".jpg";
  }

  function setText(el, text) {
    el.textContent = text || "";
    el.hidden = !text;
  }

  function updateCaption(p) {
    lbCaption.hidden = !(infoOn && (p.place || p.story));
    lbInfo.setAttribute("aria-pressed", infoOn ? "true" : "false");
  }

  lbInfo.hidden = !PHOTOS.some(function (p) { return p.place || p.story; });

  lbInfo.addEventListener("click", function () {
    infoOn = !infoOn;
    try { localStorage.setItem("infoOn", infoOn ? "1" : "0"); } catch (e) {}
    updateCaption(view[current]);
  });

  function show(i) {
    var n = view.length;
    current = (i + n) % n;
    var p = view[current];
    lbImg.src = "foto/" + p.file + ".jpg";
    lbImg.alt = alt(p, current);
    lbCount.textContent = (current + 1) + " / " + n;
    setText(lbPlace, p.place);
    setText(lbStory, p.story);
    updateCaption(p);
    preload(current + 1);
    preload(current - 1);
  }

  document.getElementById("lb-close").addEventListener("click", function () { box.close(); });
  document.getElementById("lb-prev").addEventListener("click", function () { show(current - 1); });
  document.getElementById("lb-next").addEventListener("click", function () { show(current + 1); });

  // Click on the dark area closes; clicking the photo itself does not
  box.addEventListener("click", function (e) {
    if (e.target !== lbImg && !e.target.closest(".lb-btn, .lb-caption")) box.close();
  });

  box.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });

  // Swipe on touch screens
  var startX = null;
  box.addEventListener("touchstart", function (e) { startX = e.changedTouches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    startX = null;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();
