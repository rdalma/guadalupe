/* ==========================================================================
   Our Lady of Guadalupe — Interactive Presentation Logic
   Pure Vanilla JS (No external dependencies; works offline via file://)
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. TILMA SYMBOLS DATA (All 14 symbols from symbols.md + PDF insights)
     Coordinates (x, y) are exact % positions on assets/virgen_de_guadalupe.jpg (788x1226)
     ------------------------------------------------------------------------ */
  const IMG_ASPECT = 1226 / 788;

  const TILMA_SYMBOLS = [
    {
      id: 1,
      title: "Her Hair",
      category: "Virginity & Purity",
      x: 34.5,
      y: 4.5,
      loupeX: 38.0,
      loupeY: 5.0,
      zoom: 3.8,
      body:
        "Our Lady's hair is <strong>parted in the middle and hanging loosely</strong>, a detail that carries deep meaning. " +
        "In the culture of the Mexica (Aztec) people, only <strong>virgin maidens</strong> wore their hair this way. " +
        "This detail immediately communicated to the indigenous people that she was a <strong>pure and holy young woman</strong> &mdash; a virgin &mdash; before a single word was spoken.",
      note: null,
    },
    {
      id: 2,
      title: "Her Eyes",
      category: "Scientific Mystery",
      x: 42.5,
      y: 8.2,
      loupeX: 39.2,
      loupeY: 7.9,
      zoom: 5.0,
      body:
        "Scientific analysis has revealed <strong>reflections of people</strong> in the Virgin's eyes, just as any human eye would naturally reflect what it sees. " +
        "Remarkably, there are <strong>13 total figures</strong> &mdash; including Juan Diego and Bishop Zum&aacute;rraga &mdash; that form <strong>two distinct scenes</strong> in both eyes. " +
        "This phenomenon, discovered by Dr. Jos&eacute; Aste Tonsmann, suggests the image captured the very moment Juan Diego unfolded his tilma before the bishop.",
      note:
        "<strong>Microscopic Detail:</strong> Each iris measures only 7&ndash;8 mm across, yet displays natural 3D corneal curvature reflections that would be nearly impossible to paint even with modern technology.",
    },
    {
      id: 3,
      title: "Stars on Her Mantle",
      category: "Queen of Heaven",
      x: 65.0,
      y: 26.5,
      loupeX: 64.0,
      loupeY: 27.0,
      zoom: 3.1,
      body:
        "The stars scattered across her blue-green mantle are not random. Astronomers have confirmed they are in the <strong>exact position of the constellations</strong> as they appeared in the sky over Mexico City <strong>before dawn on December 12, 1531</strong> &mdash; the morning of the apparition. " +
        "This detail signifies that she is the <strong>Queen of Heaven</strong>, clothed with the stars, and that she truly <strong>comes from heaven</strong>.",
      note:
        "<strong>Astronomical Alignment:</strong> Tuesday, December 12, 1531 fell on the winter solstice (Julian calendar)&mdash;an auspicious date in the Mexica sacred calendar marking cosmic renewal.",
    },
    {
      id: 4,
      title: "Hands Joined in Prayer",
      category: "Intercessor & Mother",
      x: 42.5,
      y: 24.5,
      loupeX: 42.5,
      loupeY: 24.5,
      zoom: 3.8,
      body:
        "Our Lady's <strong>hands are joined in prayer</strong>, a posture that communicates a profound truth: she is <em>not</em> God. " +
        "She is praying &mdash; pointing us toward One who is <strong>greater than herself</strong>. " +
        "Her finger points to the cross on her brooch, directing all attention to her Son, Jesus Christ. She comes as an <strong>intercessor and mother</strong>, not as a deity.",
      note: null,
    },
    {
      id: 5,
      title: "Cross on Her Medallion",
      category: "Consecration to Christ",
      x: 44.5,
      y: 17.2,
      loupeX: 44.5,
      loupeY: 17.4,
      zoom: 4.8,
      body:
        "In the center of the small medallion on the upper part of her dress, one can see <strong>a cross</strong>. " +
        "This manifests her <strong>consecration to her Son Jesus</strong>, whose cross reminds us of His total sacrifice of love and of the moment when He gave us Mary as our Mother. " +
        "Significantly, the symbol of the Cross was also seen on the <strong>sails of the Spanish ships</strong> &mdash; connecting the two worlds meeting at this moment in history.",
      note: null,
    },
    {
      id: 6,
      title: "The Dark Ribbon",
      category: "Mother of God",
      x: 41.5,
      y: 36.5,
      loupeX: 41.8,
      loupeY: 36.0,
      zoom: 3.7,
      body:
        "The image depicts a <strong>dark ribbon tied above her womb</strong>. In the culture of the Mexica, this was the sign worn by a woman who was <strong>expecting a child</strong>. " +
        "The Spanish expression is <em>encinta</em>, meaning <strong>&ldquo;adorned with ribbon.&rdquo;</strong> " +
        "This detail announced to the indigenous people that she was carrying within her the <strong>Son of God</strong> &mdash; the Divine Child who would bring new life to their world.",
      note:
        "<strong>Maternity Sign:</strong> Positioned high directly above her womb, the black belt indicates a late stage of pregnancy&mdash;just days before Christmas.",
    },
    {
      id: 7,
      title: "Jasmine Flower on Her Tunic",
      category: "Nahui Ollin • Divine Presence",
      x: 52.2,
      y: 60.0,
      loupeX: 52.2,
      loupeY: 60.0,
      zoom: 4.5,
      body:
        "In the very <strong>center of her tunic, directly over her womb</strong>, is a four-petal jasmine flower. " +
        "To the Mexica people, this flower was the sacred symbol of <strong>Nahui Ollin</strong> &mdash; the Divine, the center of cosmic order, the source of all movement and life. " +
        "Its placement over her womb declares that the child she carries, Jesus, is <strong>Divine</strong> and the <strong>true center of the universe</strong>.",
      note:
        "<strong>Sacred Glyph:</strong> Nahui Ollin (&ldquo;Four Movement&rdquo;) was the highest Aztec glyph for the presence of the True God.",
    },
    {
      id: 8,
      title: "Her Garments & Colors",
      category: "Heaven & Earth United",
      x: 29.5,
      y: 52.0,
      loupeX: 33.0,
      loupeY: 52.0,
      zoom: 2.7,
      body:
        "Every color of her garments carries meaning. Her <strong>reddish-rose tunic</strong> is the color of earth &mdash; she is one of us, rooted in the human world. " +
        "Her <strong>star-speckled blue-green mantle</strong> symbolizes the heavens. The mantle's color was reserved exclusively for <strong>Mexica emperors</strong>, declaring her royalty as Queen of Heaven and Earth. " +
        "Together, her garments proclaim that <strong>God is love</strong>, and that mankind is the beloved recipient of that love.",
      note: null,
    },
    {
      id: 9,
      title: "4-Petaled Flowers",
      category: "The Age of Peace",
      x: 56.0,
      y: 73.5,
      loupeX: 55.5,
      loupeY: 73.5,
      zoom: 3.8,
      body:
        "The <strong>four-petaled flowers with leaves</strong> scattered across her tunic held a specific meaning for the Mexica people. " +
        "They symbolized the arrival of the <strong>fifth age &mdash; the Age of Peace</strong>. " +
        "The Mexica believed history moved in great ages or &ldquo;suns.&rdquo; These flowers announced that a new era had begun: an age of peace, reconciliation, and divine love, inaugurated by the coming of the Mother of God to their land.",
      note: null,
    },
    {
      id: 10,
      title: "8-Petaled Flowers",
      category: "New Creation & Life",
      x: 53.5,
      y: 48.0,
      loupeX: 53.0,
      loupeY: 48.5,
      zoom: 3.6,
      body:
        "The <strong>eight-petaled flowers</strong> on her tunic symbolize the <strong>day of new creation</strong>. " +
        "The &ldquo;blossom&rdquo; is in the form of a hill, and the stem is presented as a river &mdash; together representing the concept of civilization (the Mexica word for civilization combined &ldquo;hill&rdquo; and &ldquo;water&rdquo;). " +
        "The &ldquo;hill&rdquo; is the highest point of encounter between God and man. Viewed upside down, the flower and stem take the form of a <strong>heart</strong> &mdash; the source of life, which belongs to and originates in God.",
      note: null,
    },
    {
      id: 11,
      title: "Among the Clouds",
      category: "Heavenly Origin",
      x: 11.5,
      y: 26.0,
      loupeX: 11.5,
      loupeY: 26.0,
      zoom: 2.9,
      body:
        "Our Lady of Guadalupe is shown <strong>standing among the clouds</strong>. " +
        "In both Mexica and Christian tradition, clouds were the dwelling place of the divine &mdash; the realm between heaven and earth. " +
        "Her presence among the clouds was an unmistakable declaration of her <strong>divine origin</strong> and her role as a heavenly messenger. She does not come from the earth; she descends from above.",
      note: null,
    },
    {
      id: 12,
      title: "She Stands Before the Sun",
      category: "Greater Than the Sun God",
      x: 82.0,
      y: 47.0,
      loupeX: 82.0,
      loupeY: 47.0,
      zoom: 2.9,
      body:
        "Our Lady <strong>stands in front of the sun</strong>, her body eclipsing its rays. " +
        "The sun was the supreme symbol of <strong>Huitzilopochtli</strong>, the greatest god of the Mexica &mdash; the god for whom thousands were sacrificed each year to &ldquo;keep the sun moving.&rdquo; " +
        "By standing before and obscuring the sun, Our Lady announces that the God she carries within her is <strong>infinitely greater than their sun god</strong>. The age of human sacrifice is over.",
      note:
        "<strong>Radiant Light:</strong> The golden rays emanate from behind her entire figure, echoing the woman &ldquo;clothed with the sun&rdquo; (Revelation 12:1).",
    },
    {
      id: 13,
      title: "She Stands on the Moon",
      category: "Victory & New Life",
      x: 73.5,
      y: 82.5,
      loupeX: 73.5,
      loupeY: 82.0,
      zoom: 3.1,
      body:
        "Our Lady stands with her feet upon a <strong>crescent moon</strong>. " +
        "The moon was the symbol of <strong>Quetzalcoatl</strong>, the feathered serpent moon god &mdash; one of the most powerful deities of the Mexica. " +
        "By standing upon it, she has clearly <strong>conquered and defeated him</strong>. Remarkably, the Virgin's shoe, which appears over the moon, has <strong>no color</strong> &mdash; it is simply the raw, uncolored tilma fabric. This detail remains scientifically inexplicable.",
      note:
        "<strong>Meaning of Mexico:</strong> The name &ldquo;Mexico&rdquo; comes from the Nahuatl <em>Metz-xic-co</em>, meaning &ldquo;in the center of the moon&rdquo;&mdash;a symbol of fecundity and life.",
    },
    {
      id: 14,
      title: "Angel with Eagle's Wings",
      category: "Heaven & Earth Messenger",
      x: 48.0,
      y: 94.5,
      loupeX: 48.0,
      loupeY: 94.5,
      zoom: 3.2,
      body:
        "At the base of the image, an <strong>angel with eagle's wings</strong> supports the Mother of God. " +
        "The eagle was known to the Mexica as the <strong>&ldquo;bird of the sun&rdquo;</strong> &mdash; a sacred creature of the highest order. " +
        "The angel is the messenger of the Virgin. He wears a tunic and brooch similar to hers and holds both her mantle and her robe in his hands, signifying that the Son she bears is <strong>from both heaven and earth</strong> &mdash; fully divine and fully human.",
      note:
        "<strong>National Emblem:</strong> The eagle holds deep symbolic weight in Mexican heritage; here, the angel carries Our Lady above the eagle's outstretched wings.",
    },
  ];

  /* ------------------------------------------------------------------------
     2. DECK NAVIGATION STATE
     ------------------------------------------------------------------------ */
  const slides = Array.from(document.querySelectorAll(".slide"));
  const totalSlides = slides.length;
  let currentSlide = 0;

  const progressFill = document.getElementById("progressFill");
  const hudSlideTitle = document.getElementById("hudSlideTitle");
  const hudDots = document.getElementById("hudDots");
  const hudCounter = document.getElementById("hudCounter");
  const prevSlideBtn = document.getElementById("prevSlideBtn");
  const nextSlideBtn = document.getElementById("nextSlideBtn");
  const fullscreenBtn = document.getElementById("fullscreenBtn");
  const overviewBtn = document.getElementById("overviewBtn");
  const overviewModal = document.getElementById("overviewModal");
  const overviewGrid = document.getElementById("overviewGrid");
  const closeOverviewBtn = document.getElementById("closeOverviewBtn");

  function buildHudAndOverview() {
    hudDots.innerHTML = "";
    overviewGrid.innerHTML = "";

    slides.forEach((slide, idx) => {
      const title = slide.dataset.title || `Slide ${idx + 1}`;

      // Bottom HUD dot
      const dot = document.createElement("button");
      dot.className = "hud-dot";
      dot.title = `${idx + 1}. ${title}`;
      dot.setAttribute("aria-label", `Go to slide ${idx + 1}: ${title}`);
      dot.addEventListener("click", () => goToSlide(idx));
      hudDots.appendChild(dot);

      // Overview card
      const card = document.createElement("button");
      card.className = "overview-card";
      card.innerHTML = `
        <span class="overview-card-num">Slide ${idx + 1}</span>
        <span class="overview-card-title">${escapeHtml(title)}</span>
      `;
      card.addEventListener("click", () => {
        goToSlide(idx);
        closeOverview();
      });
      overviewGrid.appendChild(card);
    });
  }

  function goToSlide(index) {
    const clamped = Math.max(0, Math.min(totalSlides - 1, index));
    currentSlide = clamped;

    slides.forEach((s, i) => {
      s.classList.toggle("active", i === currentSlide);
    });

    const activeTitle = slides[currentSlide].dataset.title || `Slide ${currentSlide + 1}`;
    hudSlideTitle.textContent = activeTitle;
    hudCounter.textContent = `${currentSlide + 1} / ${totalSlides}`;
    progressFill.style.width = `${((currentSlide + 1) / totalSlides) * 100}%`;

    prevSlideBtn.disabled = currentSlide === 0;
    nextSlideBtn.disabled = currentSlide === totalSlides - 1;

    Array.from(hudDots.children).forEach((dot, i) => {
      dot.classList.toggle("active", i === currentSlide);
    });
    Array.from(overviewGrid.children).forEach((card, i) => {
      card.classList.toggle("active", i === currentSlide);
    });

    // Keep URL hash in sync without jumping scroll
    if (history.replaceState) {
      history.replaceState(null, "", `#slide-${currentSlide + 1}`);
    }
  }

  function openOverview() {
    overviewModal.hidden = false;
  }

  function closeOverview() {
    overviewModal.hidden = true;
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  prevSlideBtn.addEventListener("click", () => goToSlide(currentSlide - 1));
  nextSlideBtn.addEventListener("click", () => goToSlide(currentSlide + 1));
  fullscreenBtn.addEventListener("click", toggleFullscreen);
  overviewBtn.addEventListener("click", () => {
    if (overviewModal.hidden) openOverview();
    else closeOverview();
  });
  closeOverviewBtn.addEventListener("click", closeOverview);
  overviewModal.addEventListener("click", (e) => {
    if (e.target === overviewModal) closeOverview();
  });

  // In-slide jump buttons (e.g., Title slide buttons)
  document.querySelectorAll("[data-goto]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = parseInt(btn.dataset.goto, 10);
      if (!Number.isNaN(target)) goToSlide(target);
    });
  });

  /* ------------------------------------------------------------------------
     3. INTERACTIVE TILMA EXPLORER (SLIDE 5)
     ------------------------------------------------------------------------ */
  const hotspotsLayer = document.getElementById("hotspotsLayer");
  const symbolPills = document.getElementById("symbolPills");
  const inspectorCard = document.getElementById("inspectorCard");
  const visitedCounter = document.getElementById("visitedCounter");
  const togglePinsBtn = document.getElementById("togglePinsBtn");
  const overviewSymbolBtn = document.getElementById("overviewSymbolBtn");

  let activeSymbolId = null;
  const visitedSymbols = new Set();
  let pinsHidden = false;

  function initTilmaExplorer() {
    hotspotsLayer.innerHTML = "";
    symbolPills.innerHTML = "";

    TILMA_SYMBOLS.forEach((sym) => {
      // Hotspot pin directly over the Tilma image
      const pin = document.createElement("button");
      pin.className = sym.y < 14 ? "hotspot-pin tooltip-bottom" : "hotspot-pin";
      pin.style.left = `${sym.x}%`;
      pin.style.top = `${sym.y}%`;
      pin.textContent = sym.id;
      pin.dataset.id = sym.id;
      pin.dataset.label = `${sym.id}. ${sym.title}`;
      pin.setAttribute("aria-label", `Symbol ${sym.id}: ${sym.title}`);
      pin.addEventListener("click", (e) => {
        e.stopPropagation();
        selectSymbol(sym.id);
      });
      hotspotsLayer.appendChild(pin);

      // Quick-jump pill 1..14
      const pill = document.createElement("button");
      pill.className = "symbol-pill";
      pill.textContent = sym.id;
      pill.title = `${sym.id}. ${sym.title}`;
      pill.dataset.id = sym.id;
      pill.setAttribute("role", "tab");
      pill.setAttribute("aria-selected", "false");
      pill.addEventListener("click", () => selectSymbol(sym.id));
      symbolPills.appendChild(pill);
    });

    togglePinsBtn.addEventListener("click", () => {
      pinsHidden = !pinsHidden;
      hotspotsLayer.classList.toggle("pins-hidden", pinsHidden);
      togglePinsBtn.textContent = pinsHidden ? "Show Pins" : "Hide Pins";
    });

    overviewSymbolBtn.addEventListener("click", () => {
      activeSymbolId = null;
      syncExplorerUI();
      renderSymbolOverview();
    });

    renderSymbolOverview();
  }

  function selectSymbol(id) {
    const sym = TILMA_SYMBOLS.find((s) => s.id === id);
    if (!sym) return;

    activeSymbolId = sym.id;
    visitedSymbols.add(sym.id);

    // Ensure pins are visible if user clicks a pill while hidden? Keep user's pin preference,
    // just update active states cleanly.
    syncExplorerUI();
    renderSymbolDetail(sym);
  }

  function syncExplorerUI() {
    visitedCounter.textContent = `Explored: ${visitedSymbols.size} / ${TILMA_SYMBOLS.length}`;

    Array.from(hotspotsLayer.children).forEach((pin) => {
      const id = Number(pin.dataset.id);
      pin.classList.toggle("active", id === activeSymbolId);
      pin.classList.toggle("visited", visitedSymbols.has(id) && id !== activeSymbolId);
    });

    Array.from(symbolPills.children).forEach((pill) => {
      const id = Number(pill.dataset.id);
      const isActive = id === activeSymbolId;
      pill.classList.toggle("active", isActive);
      pill.classList.toggle("visited", visitedSymbols.has(id) && !isActive);
      pill.setAttribute("aria-selected", String(isActive));
    });
  }

  function renderSymbolOverview() {
    const itemsHtml = TILMA_SYMBOLS.map((sym) => {
      const visitedClass = visitedSymbols.has(sym.id) ? "visited" : "";
      return `
        <button class="symbol-index-btn ${visitedClass}" data-sym-id="${sym.id}">
          <span class="symbol-index-num">${sym.id}</span>
          <span>${escapeHtml(sym.title)}</span>
        </button>
      `;
    }).join("");

    inspectorCard.innerHTML = `
      <div class="inspector-overview">
        <p class="inspector-overview-intro">
          To the Mexica people, the Tilma was a living visual message&mdash;a <strong>codex</strong> whose every
          color, flower, star, and gesture spoke directly to their heart. Click any numbered marker on the image
          or choose a symbol below to inspect its meaning up close.
        </p>
        <div class="symbol-index-grid">${itemsHtml}</div>
        <div class="inspector-overview-footer">
          <button class="btn btn-primary btn-sm" id="startTourBtn">Start Guided Walkthrough (Symbol 1) &rarr;</button>
        </div>
      </div>
    `;

    inspectorCard.querySelectorAll("[data-sym-id]").forEach((btn) => {
      btn.addEventListener("click", () => selectSymbol(Number(btn.dataset.symId)));
    });
    const startTourBtn = document.getElementById("startTourBtn");
    if (startTourBtn) {
      startTourBtn.addEventListener("click", () => selectSymbol(1));
    }
  }

  function computeLoupeStyle(sym) {
    const box = 132;
    const bgW = box * sym.zoom;
    const bgH = bgW * IMG_ASPECT;
    const targetX = (sym.loupeX / 100) * bgW;
    const targetY = (sym.loupeY / 100) * bgH;
    const posX = Math.max(box - bgW, Math.min(0, box / 2 - targetX));
    const posY = Math.max(box - bgH, Math.min(0, box / 2 - targetY));
    return `background-size: ${bgW.toFixed(1)}px ${bgH.toFixed(1)}px; background-position: ${posX.toFixed(1)}px ${posY.toFixed(1)}px;`;
  }

  function renderSymbolDetail(sym) {
    const idx = TILMA_SYMBOLS.findIndex((s) => s.id === sym.id);
    const prevSym = idx > 0 ? TILMA_SYMBOLS[idx - 1] : null;
    const nextSym = idx < TILMA_SYMBOLS.length - 1 ? TILMA_SYMBOLS[idx + 1] : null;

    const noteHtml = sym.note
      ? `<div class="symbol-extra-note">${sym.note}</div>`
      : "";

    inspectorCard.innerHTML = `
      <div class="symbol-detail">
        <div class="symbol-top-row">
          <div class="symbol-loupe" style="${computeLoupeStyle(sym)}" aria-label="Magnified detail of ${escapeHtml(sym.title)}"></div>
          <div class="symbol-meta">
            <div class="symbol-kicker">
              <span class="symbol-num-badge">Symbol ${sym.id} of ${TILMA_SYMBOLS.length}</span>
              <span class="symbol-cat-badge">${escapeHtml(sym.category)}</span>
            </div>
            <h3>${escapeHtml(sym.title)}</h3>
          </div>
        </div>

        <p class="symbol-body">${sym.body}</p>
        ${noteHtml}

        <div class="symbol-nav-footer">
          <button class="btn btn-ghost btn-sm" id="prevSymBtn" ${prevSym ? "" : "disabled"}>
            &larr; ${prevSym ? `${prevSym.id}. ${escapeHtml(prevSym.title)}` : "Previous"}
          </button>
          <span class="symbol-key-hint">&uarr;/&darr; step symbols</span>
          <button class="btn btn-primary btn-sm" id="nextSymBtn" ${nextSym ? "" : "disabled"}>
            ${nextSym ? `${nextSym.id}. ${escapeHtml(nextSym.title)}` : "All Done"} &rarr;
          </button>
        </div>
      </div>
    `;

    const prevBtn = document.getElementById("prevSymBtn");
    const nextBtn = document.getElementById("nextSymBtn");
    if (prevBtn && prevSym) prevBtn.addEventListener("click", () => selectSymbol(prevSym.id));
    if (nextBtn && nextSym) nextBtn.addEventListener("click", () => selectSymbol(nextSym.id));
  }

  /* ------------------------------------------------------------------------
     4. PHOTO GALLERY & LIGHTBOX (SLIDE 6)
     Loads from images/photos.js + supports Folder Picker + File Picker + Drag & Drop
     ------------------------------------------------------------------------ */
  const galleryDropZone = document.getElementById("galleryDropZone");
  const galleryEmpty = document.getElementById("galleryEmpty");
  const galleryGrid = document.getElementById("galleryGrid");
  const photoCountBadge = document.getElementById("photoCountBadge");
  const folderPicker = document.getElementById("folderPicker");
  const filePicker = document.getElementById("filePicker");
  const startSlideshowBtn = document.getElementById("startSlideshowBtn");

  // Lightbox elements
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCaption = document.getElementById("lbCaption");
  const lbCounter = document.getElementById("lbCounter");
  const lbThumbs = document.getElementById("lbThumbs");
  const lbClose = document.getElementById("lbClose");
  const lbPrev = document.getElementById("lbPrev");
  const lbNext = document.getElementById("lbNext");

  let galleryPhotos = [];
  let lightboxIndex = -1;
  const createdObjectUrls = [];

  const IMAGE_EXT_RE = /\.(jpe?g|png|webp|gif|avif|bmp)$/i;

  function formatCaptionFromFilename(name) {
    const base = name.replace(/^.*[\\/]/, "").replace(/\.[^.]+$/, "");
    const cleaned = base.replace(/^[\d_\-\s]+/, "").replace(/[_\-]+/g, " ").trim();
    const text = cleaned || base;
    return text.replace(/\b\w/g, (ch) => ch.toUpperCase());
  }

  function loadPhotosFromManifest() {
    const list = Array.isArray(window.GALLERY_PHOTOS) ? window.GALLERY_PHOTOS : [];
    const normalized = [];

    list.forEach((entry) => {
      if (typeof entry === "string" && entry.trim()) {
        const clean = entry.trim();
        const src = /^(https?:|data:|blob:|images\/)/i.test(clean) ? clean : `images/${clean}`;
        normalized.push({ src, caption: formatCaptionFromFilename(clean) });
      } else if (entry && typeof entry === "object" && typeof entry.file === "string" && entry.file.trim()) {
        const clean = entry.file.trim();
        const src = /^(https?:|data:|blob:|images\/)/i.test(clean) ? clean : `images/${clean}`;
        normalized.push({
          src,
          caption: entry.caption ? String(entry.caption) : formatCaptionFromFilename(clean),
        });
      }
    });

    if (normalized.length > 0) {
      galleryPhotos = normalized;
      renderGallery();
    } else {
      renderGallery();
    }
  }

  function ingestFileList(fileList, replaceExisting) {
    const files = Array.from(fileList || [])
      .filter((f) => f.type.startsWith("image/") || IMAGE_EXT_RE.test(f.name))
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: "base" }));

    if (files.length === 0) return;

    if (replaceExisting) {
      createdObjectUrls.forEach((u) => URL.revokeObjectURL(u));
      createdObjectUrls.length = 0;
      galleryPhotos = [];
    }

    files.forEach((file) => {
      const url = URL.createObjectURL(file);
      createdObjectUrls.push(url);
      galleryPhotos.push({
        src: url,
        caption: formatCaptionFromFilename(file.name),
      });
    });

    renderGallery();
  }

  function renderGallery() {
    const count = galleryPhotos.length;
    photoCountBadge.textContent = `${count} ${count === 1 ? "photo" : "photos"}`;
    startSlideshowBtn.disabled = count === 0;

    if (count === 0) {
      galleryEmpty.hidden = false;
      galleryGrid.hidden = true;
      galleryGrid.innerHTML = "";
      return;
    }

    galleryEmpty.hidden = true;
    galleryGrid.hidden = false;
    galleryGrid.innerHTML = "";

    galleryPhotos.forEach((photo, idx) => {
      const tile = document.createElement("figure");
      tile.className = "gallery-item";
      tile.tabIndex = 0;
      tile.setAttribute("role", "button");
      tile.setAttribute("aria-label", `View photo ${idx + 1}: ${photo.caption}`);

      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.caption;
      img.loading = "lazy";

      const cap = document.createElement("figcaption");
      cap.className = "gallery-caption";
      cap.textContent = photo.caption;

      tile.appendChild(img);
      tile.appendChild(cap);

      tile.addEventListener("click", () => openLightbox(idx));
      tile.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(idx);
        }
      });

      galleryGrid.appendChild(tile);
    });
  }

  function openLightbox(index) {
    if (galleryPhotos.length === 0) return;
    lightboxIndex = (index + galleryPhotos.length) % galleryPhotos.length;
    lightbox.hidden = false;
    renderLightboxThumbs();
    updateLightboxView();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxIndex = -1;
  }

  function renderLightboxThumbs() {
    lbThumbs.innerHTML = "";
    galleryPhotos.forEach((photo, idx) => {
      const btn = document.createElement("button");
      btn.className = "lb-thumb";
      btn.title = photo.caption;
      btn.innerHTML = `<img src="${escapeAttr(photo.src)}" alt="" />`;
      btn.addEventListener("click", () => {
        lightboxIndex = idx;
        updateLightboxView();
      });
      lbThumbs.appendChild(btn);
    });
  }

  function updateLightboxView() {
    const photo = galleryPhotos[lightboxIndex];
    if (!photo) return;
    lbImg.src = photo.src;
    lbImg.alt = photo.caption;
    lbCaption.textContent = photo.caption;
    lbCounter.textContent = `${lightboxIndex + 1} / ${galleryPhotos.length}`;

    Array.from(lbThumbs.children).forEach((thumb, i) => {
      const active = i === lightboxIndex;
      thumb.classList.toggle("active", active);
      if (active) thumb.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    });
  }

  function stepLightbox(delta) {
    if (lightbox.hidden || galleryPhotos.length === 0) return;
    lightboxIndex = (lightboxIndex + delta + galleryPhotos.length) % galleryPhotos.length;
    updateLightboxView();
  }

  folderPicker.addEventListener("change", (e) => {
    ingestFileList(e.target.files, true);
    e.target.value = "";
  });

  filePicker.addEventListener("change", (e) => {
    ingestFileList(e.target.files, false);
    e.target.value = "";
  });

  startSlideshowBtn.addEventListener("click", () => openLightbox(0));
  lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", () => stepLightbox(-1));
  lbNext.addEventListener("click", () => stepLightbox(1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Drag & Drop support on the Gallery slide
  ["dragenter", "dragover"].forEach((evt) => {
    galleryDropZone.addEventListener(evt, (e) => {
      e.preventDefault();
      galleryDropZone.classList.add("drag-over");
    });
  });

  ["dragleave", "drop"].forEach((evt) => {
    galleryDropZone.addEventListener(evt, (e) => {
      e.preventDefault();
      galleryDropZone.classList.remove("drag-over");
    });
  });

  galleryDropZone.addEventListener("drop", (e) => {
    if (e.dataTransfer && e.dataTransfer.files) {
      ingestFileList(e.dataTransfer.files, false);
    }
  });

  /* ------------------------------------------------------------------------
     5. KEYBOARD & TOUCH SHORTCUTS
     ------------------------------------------------------------------------ */
  document.addEventListener("keydown", (e) => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) {
      return;
    }

    // Priority 1: Lightbox controls
    if (!lightbox.hidden) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        stepLightbox(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepLightbox(-1);
      }
      return;
    }

    // Priority 2: Overview modal
    if (!overviewModal.hidden) {
      if (e.key === "Escape" || e.key.toLowerCase() === "o") {
        e.preventDefault();
        closeOverview();
      }
      return;
    }

    // Slide 5 symbol stepping via Up / Down arrows
    if (currentSlide === 4 && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault();
      if (activeSymbolId === null) {
        selectSymbol(e.key === "ArrowDown" ? 1 : TILMA_SYMBOLS.length);
      } else {
        const nextId = e.key === "ArrowDown"
          ? Math.min(TILMA_SYMBOLS.length, activeSymbolId + 1)
          : Math.max(1, activeSymbolId - 1);
        selectSymbol(nextId);
      }
      return;
    }

    if (e.key === "Escape" && currentSlide === 4 && activeSymbolId !== null) {
      activeSymbolId = null;
      syncExplorerUI();
      renderSymbolOverview();
      return;
    }

    // Global slide navigation
    if (e.key === "ArrowRight" || e.key === "PageDown") {
      e.preventDefault();
      goToSlide(currentSlide + 1);
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      goToSlide(currentSlide - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      goToSlide(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goToSlide(totalSlides - 1);
    } else if (e.key.toLowerCase() === "f") {
      e.preventDefault();
      toggleFullscreen();
    } else if (e.key.toLowerCase() === "o") {
      e.preventDefault();
      openOverview();
    } else if (/^[1-9]$/.test(e.key)) {
      const target = Number(e.key) - 1;
      if (target < totalSlides) goToSlide(target);
    }
  });

  // Basic horizontal swipe support for tablets / touchscreens
  let touchStartX = null;
  let touchStartY = null;
  document.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  document.addEventListener("touchend", (e) => {
    if (touchStartX === null || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    touchStartX = null;
    touchStartY = null;

    if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    if (!lightbox.hidden) {
      stepLightbox(dx < 0 ? 1 : -1);
    } else if (overviewModal.hidden) {
      goToSlide(currentSlide + (dx < 0 ? 1 : -1));
    }
  }, { passive: true });

  /* ------------------------------------------------------------------------
     6. AMBIENT STARFIELD (Subtle echo of the Dec 12, 1531 pre-dawn sky)
     ------------------------------------------------------------------------ */
  function initStarfield() {
    const canvas = document.getElementById("starfield");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stars = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.min(85, Math.floor((canvas.width * canvas.height) / 19000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.35 + 0.35,
        baseAlpha: Math.random() * 0.45 + 0.15,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.012 + 0.004,
        warm: Math.random() > 0.35,
      }));
    }

    function drawFrame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        if (!reducedMotion) s.phase += s.speed;
        const alpha = s.baseAlpha + (reducedMotion ? 0 : Math.sin(s.phase) * 0.18);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.warm
          ? `rgba(242, 207, 130, ${Math.max(0.05, alpha).toFixed(3)})`
          : `rgba(235, 244, 244, ${Math.max(0.05, alpha).toFixed(3)})`;
        ctx.fill();
      }
      if (!reducedMotion) {
        requestAnimationFrame(drawFrame);
      }
    }

    resize();
    window.addEventListener("resize", resize);
    drawFrame();
  }

  /* ------------------------------------------------------------------------
     7. UTILITIES & BOOTSTRAP
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }

  function boot() {
    buildHudAndOverview();
    initTilmaExplorer();
    loadPhotosFromManifest();
    initStarfield();

    // Respect initial URL hash (#slide-N) if present
    const match = /^#slide-(\d+)$/.exec(window.location.hash);
    const startIdx = match ? Number(match[1]) - 1 : 0;
    goToSlide(startIdx);
  }

  boot();
})();
