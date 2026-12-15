(function () {
  var grid = document.getElementById("gallery-grid");
  var errorBox = document.getElementById("load-error");
  var box = document.getElementById("lightbox");
  var lbImg = document.getElementById("lb-img");
  var lbCount = document.getElementById("lb-count");
  var lbCaption = document.getElementById("lb-caption");
  var lbPlace = document.getElementById("lb-place");
  var lbStory = document.getElementById("lb-story");
  var lbExif = document.getElementById("lb-exif");
  var lbInfo = document.getElementById("lb-info");
  var current = 0;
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

  // Gallery grid (small previews)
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
    btn.appendChild(img);
    btn.addEventListener("click", function () { show(i); box.showModal(); });
    grid.appendChild(btn);
  });

  // Lightbox (full-size photos)
  function preload(i) {
    var n = PHOTOS.length;
    var im = new Image();
    im.src = "foto/" + PHOTOS[(i + n) % n].file + ".jpg";
  }

  function setText(el, text) {
    el.textContent = text || "";
    el.hidden = !text;
  }

  function updateCaption(p) {
    lbCaption.hidden = !(infoOn && (p.place || p.story || p.exif));
    lbInfo.setAttribute("aria-pressed", infoOn ? "true" : "false");
  }

  lbInfo.addEventListener("click", function () {
    infoOn = !infoOn;
    try { localStorage.setItem("infoOn", infoOn ? "1" : "0"); } catch (e) {}
    updateCaption(PHOTOS[current]);
  });

  function show(i) {
    var n = PHOTOS.length;
    current = (i + n) % n;
    var p = PHOTOS[current];
    lbImg.src = "foto/" + p.file + ".jpg";
    lbImg.alt = alt(p, current);
    lbCount.textContent = (current + 1) + " / " + n;
    setText(lbPlace, p.place);
    setText(lbStory, p.story);
    setText(lbExif, p.exif);
    updateCaption(p);
    preload(current + 1);
    preload(current - 1);
  }

  document.getElementById("lb-close").addEventListener("click", function () { box.close(); });
  document.getElementById("lb-prev").addEventListener("click", function () { show(current - 1); });
  document.getElementById("lb-next").addEventListener("click", function () { show(current + 1); });

  // Click on the dark area closes; clicking the photo itself does not
  box.addEventListener("click", function (e) {
    if (e.target === box || e.target.classList.contains("stage")) box.close();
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
