/**
 * =====================================================================
 *  LOVELY GIFT — MAIN APPLICATION LOGIC
 * =====================================================================
 */

(function () {
  const cfg = window.LOVE_CONFIG;
  const audio = new window.LovelyAudioEngine();

  const UI_STRINGS = {
    ar: {
      navMemories: "ذكرياتنا",
      navQuestions: "أسئلة لينا",
      navMusic: "أغانينا",
      navJar: "ليه بحبك",
      navLetters: "رسائل ليكِ",
      unitYears: "سنين",
      unitMonths: "شهور",
      unitDays: "أيام",
      unitHours: "ساعات",
      unitMinutes: "دقايق",
      unitSeconds: "ثواني",
      heroBtnGallery: "شوفي ذكرياتنا 📸",
      heroBtnSong: "شغّلي أغنيتنا 🎵",
      galleryKicker: "ألبوم الصور",
      galleryTitle: "لحظاتنا اللي مبتتنسيش",
      gallerySub: "كل صورة هنا ليها حكاية وضحكة وذكرى دافية في قلبي",
      videosTitle: "فيديوهاتنا 🎬",
      videosSub: "لحظات بالصوت والصورة هتفضل عايشة معانا",
      filterAll: "الكل",
      quizKicker: "لعب وأسئلة",
      quizTitle: "اختبار حبنا & كروت الأسئلة",
      quizSub: "تعالي نشوف فاكرة تفاصيلنا قد إيه، وبعدها اسحبي كارت وجاوبيني",
      tabQuiz: "اختبار الذكريات 💘",
      tabCards: "كروت أسئلة لينا 🃏",
      tabGame: "لعبة تطابق الصور 🧩",
      gameMoves: "الحركات:",
      gameMatches: "المطابقات:",
      gameRestart: "لعبة جديدة ↺",
      gameHint: "اقلبي الكروت وطلّعي كل صورتين شبه بعض عشان تفتحي الهدية 🎁",
      gameWinTitle: "برافو يا سموكة! 🏆",
      gameWinStatsPrefix: "خلصتيها في",
      gameWinMovesUnit: "حركة 💕",
      gameWinReward: "كسبتي خروجة في المنتزه + كوباية شاي + وردة حمراء من محمد 🌹☕",
      gamePlayAgain: "العب تاني ↺",
      quizNext: "السؤال اللي بعده ←",
      quizRetry: "العب تاني ↺",
      quizQuestionPrefix: "سؤال",
      quizOf: "من",
      quizScore: "النتيجة:",
      quizFinishTitleHigh: "توأم روحي رسمياً! 💕",
      quizFinishTitleMid: "شاطرة جداً يا قمر ✨",
      quizFinishMsg: "الأهم من أي إجابة إننا بنكتب ذكريات أحلى كل يوم مع بعض.",
      prevCard: "السابق",
      randomCard: "كارت عشوائي 🎲",
      nextCard: "الكارت الجاي",
      copyAnswer: "نسخ الإجابة 📋",
      sendWhatsapp: "ابعتيها على واتساب 💬",
      cardPlaceholder: "اكتبي إجابتك هنا من قلبك...",
      musicKicker: "مزيكتنا",
      musicTitle: "الأغاني اللي بتفكرني بيكِ",
      musicSub: "كل أغنية هنا ليها إحساس وذكرى خاصة بينا",
      playlistHeading: "قائمة أغانينا 🎶",
      spotifyTitle: "اسمعي الأغنية دي مني ليكِ 💚",
      openExternal: "اسمعيها كاملة ↗",
      jarKicker: "برطمان السعادة",
      jarTitle: "ليه بحبك؟",
      jarSub: "اضغطي على البرطمان واسحبي ورقة كل ما تحبي تبتسمي",
      jarLabel: "اسحبي ورقة",
      jarButton: "اسحبي سبب تاني 💌",
      reasonPrefix: "ورقة #",
      lettersKicker: "رسائل صغيرة",
      lettersTitle: "افتحيها لما...",
      lettersSub: "كلام شايلاهولك لأوقات معينة عشان أكون جنبك دايماً",
      passcodeOpen: "فتح"
    },
    en: {
      navMemories: "Memories",
      navQuestions: "Questions",
      navMusic: "Our Songs",
      navJar: "Love Jar",
      navLetters: "Letters",
      unitYears: "Years",
      unitMonths: "Months",
      unitDays: "Days",
      unitHours: "Hours",
      unitMinutes: "Minutes",
      unitSeconds: "Seconds",
      heroBtnGallery: "See Our Memories 📸",
      heroBtnSong: "Play Our Song 🎵",
      galleryKicker: "Photo Scrapbook",
      galleryTitle: "Unforgettable Moments",
      gallerySub: "Every snapshot holds a laugh, a feeling, and a warm memory",
      videosTitle: "Our Videos 🎬",
      videosSub: "Moving moments we'll cherish forever",
      filterAll: "All",
      quizKicker: "Play & Share",
      quizTitle: "Love Quiz & Question Cards",
      quizSub: "See how well you remember our moments, then draw a question card",
      tabQuiz: "Memory Quiz 💘",
      tabCards: "Question Cards 🃏",
      tabGame: "Photo Match Game 🧩",
      gameMoves: "Moves:",
      gameMatches: "Matches:",
      gameRestart: "New Game ↺",
      gameHint: "Flip the cards and match every photo pair to unlock your prize 🎁",
      gameWinTitle: "Awesome Job, Samoka! 🏆",
      gameWinStatsPrefix: "Finished in",
      gameWinMovesUnit: "moves 💕",
      gameWinReward: "You won a Montazah date + hot tea + a red rose from Mohamed 🌹☕",
      gamePlayAgain: "Play Again ↺",
      quizNext: "Next Question →",
      quizRetry: "Play Again ↺",
      quizQuestionPrefix: "Question",
      quizOf: "of",
      quizScore: "Score:",
      quizFinishTitleHigh: "Certified Soulmates! 💕",
      quizFinishTitleMid: "You Know Us So Well ✨",
      quizFinishMsg: "The best part isn't the score—it's that we keep making sweeter memories every day.",
      prevCard: "Previous",
      randomCard: "Random Card 🎲",
      nextCard: "Next Card",
      copyAnswer: "Copy Answer 📋",
      sendWhatsapp: "Send on WhatsApp 💬",
      cardPlaceholder: "Write your answer straight from the heart...",
      musicKicker: "Our Soundtrack",
      musicTitle: "Songs That Remind Me of You",
      musicSub: "Every track here carries a piece of our story",
      playlistHeading: "Our Playlist 🎶",
      spotifyTitle: "Listen To This Song From Me 💚",
      openExternal: "Listen Full Track ↗",
      jarKicker: "Jar of Love",
      jarTitle: "Why I Love You",
      jarSub: "Tap the jar anytime you need a reason to smile",
      jarLabel: "Pick a note",
      jarButton: "Draw Another Reason 💌",
      reasonPrefix: "Note #",
      lettersKicker: "Little Envelopes",
      lettersTitle: "Open When...",
      lettersSub: "Words saved for special moments so I'm always beside you",
      passcodeOpen: "Unlock"
    }
  };

  let state = {
    lang: "ar",
    activeFilter: "all",
    activePhotoIndex: 0,
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false,
    promptIndex: 0,
    trackIndex: 0,
    reasonQueue: [],
    currentReasonIndex: 0,
    reasonDrawCount: 0,
    gameCards: [],
    gameFlipped: [],
    gameLocked: false,
    gameMoves: 0,
    gameMatches: 0,
    gameTotalPairs: 6,
    likes: JSON.parse(localStorage.getItem("lovely_likes") || "{}"),
    savedAnswers: JSON.parse(localStorage.getItem("lovely_answers") || "{}")
  };

  function t(obj) {
    if (typeof obj === "string") return obj;
    return (obj && (obj[state.lang] || obj.ar || obj.en)) || "";
  }

  function ui(key) {
    return UI_STRINGS[state.lang][key] || key;
  }

  // =========================================================
  // AMBIENT PARTICLES & BURST CONFETTI
  // =========================================================
  function initAmbientHearts() {
    const container = document.getElementById("ambient-particles");
    const symbols = ["❤", "💕", "✨", "🌸", "💖"];
    for (let i = 0; i < 18; i += 1) {
      const span = document.createElement("span");
      span.className = "ambient-heart";
      span.textContent = symbols[i % symbols.length];
      span.style.left = `${Math.random() * 100}%`;
      span.style.fontSize = `${12 + Math.random() * 14}px`;
      span.style.animationDuration = `${12 + Math.random() * 14}s`;
      span.style.animationDelay = `${Math.random() * -18}s`;
      span.style.setProperty("--drift", `${(Math.random() - 0.5) * 90}px`);
      container.appendChild(span);
    }
  }

  function burstHearts(x, y, count = 14) {
    const layer = document.getElementById("confetti-layer");
    const icons = ["❤", "💖", "✨", "💕", "🌸"];
    for (let i = 0; i < count; i += 1) {
      const el = document.createElement("span");
      el.className = "burst-particle";
      el.textContent = icons[i % icons.length];
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 60 + Math.random() * 110;
      el.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      el.style.setProperty("--ty", `${Math.sin(angle) * dist - 30}px`);
      el.style.setProperty("--rot", `${(Math.random() - 0.5) * 140}deg`);
      layer.appendChild(el);
      setTimeout(() => el.remove(), 1150);
    }
  }

  // =========================================================
  // INTRO ENVELOPE
  // =========================================================
  function initIntro() {
    const overlay = document.getElementById("intro-overlay");
    const envelopeBtn = document.getElementById("envelope-btn");
    const openBtn = document.getElementById("intro-open-btn");
    const passBox = document.getElementById("passcode-box");
    const passInput = document.getElementById("passcode-input");
    const passSubmit = document.getElementById("passcode-submit");
    const passError = document.getElementById("passcode-error");

    const passCfg = cfg.intro.passcode;
    if (passCfg && passCfg.enabled) {
      passBox.classList.remove("hidden");
      openBtn.classList.add("hidden");
    }

    function openGift(event) {
      const rect = envelopeBtn.getBoundingClientRect();
      const cx = event && event.clientX ? event.clientX : rect.left + rect.width / 2;
      const cy = event && event.clientY ? event.clientY : rect.top + rect.height / 2;

      envelopeBtn.classList.add("is-open");
      burstHearts(cx, cy, 20);

      setTimeout(() => {
        overlay.classList.add("is-closing");
        setTimeout(() => overlay.classList.add("hidden"), 650);
      }, 650);
    }

    function checkPasscode(event) {
      if (!passCfg || !passCfg.enabled) {
        openGift(event);
        return;
      }
      if (passInput.value.trim() === passCfg.code) {
        passError.classList.add("hidden");
        openGift(event);
      } else {
        passError.textContent = t(passCfg.wrongMessage);
        passError.classList.remove("hidden");
      }
    }

    envelopeBtn.addEventListener("click", (e) => {
      if (passCfg && passCfg.enabled) {
        envelopeBtn.classList.add("is-open");
        passInput.focus();
      } else {
        openGift(e);
      }
    });
    openBtn.addEventListener("click", openGift);
    passSubmit.addEventListener("click", checkPasscode);
    passInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") checkPasscode(e);
    });
  }

  // =========================================================
  // LIVE RELATIONSHIP COUNTER
  // =========================================================
  function updateCounter() {
    const start = new Date(cfg.startDate);
    const now = new Date();
    if (Number.isNaN(start.getTime()) || now < start) return;

    let years = now.getFullYear() - start.getFullYear();
    let months = now.getMonth() - start.getMonth();
    let days = now.getDate() - start.getDate();
    let hours = now.getHours() - start.getHours();
    let minutes = now.getMinutes() - start.getMinutes();
    let seconds = now.getSeconds() - start.getSeconds();

    if (seconds < 0) { seconds += 60; minutes -= 1; }
    if (minutes < 0) { minutes += 60; hours -= 1; }
    if (hours < 0) { hours += 24; days -= 1; }
    if (days < 0) {
      const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
      days += prevMonthDays;
      months -= 1;
    }
    if (months < 0) { months += 12; years -= 1; }

    document.getElementById("cnt-years").textContent = years;
    document.getElementById("cnt-months").textContent = months;
    document.getElementById("cnt-days").textContent = days;
    document.getElementById("cnt-hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("cnt-minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("cnt-seconds").textContent = String(seconds).padStart(2, "0");
  }

  // =========================================================
  // POLAROID GALLERY & LIGHTBOX
  // =========================================================
  function renderGalleryFilters() {
    const wrap = document.getElementById("gallery-filters");
    const categories = new Map();
    categories.set("all", ui("filterAll"));
    cfg.photos.forEach((p) => {
      if (!categories.has(p.category)) {
        categories.set(p.category, t(p.categoryLabel));
      }
    });

    wrap.innerHTML = "";
    categories.forEach((label, key) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-pill${state.activeFilter === key ? " active" : ""}`;
      btn.textContent = label;
      btn.addEventListener("click", () => {
        state.activeFilter = key;
        renderGalleryFilters();
        renderGallery();
      });
      wrap.appendChild(btn);
    });
  }

  function renderGallery() {
    const grid = document.getElementById("polaroid-grid");
    const tilts = [-2.2, 1.8, -1.4, 2.3, -1.9, 1.2];
    const items = state.activeFilter === "all"
      ? cfg.photos
      : cfg.photos.filter((p) => p.category === state.activeFilter);

    grid.innerHTML = "";
    items.forEach((photo, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      const titleText = t(photo.title);
      const captionText = t(photo.caption);
      const dateText = photo.date || "";
      const hasText = Boolean(titleText || captionText);
      card.className = `polaroid-card${hasText ? "" : " polaroid-card--clean"}`;
      card.style.setProperty("--tilt", `${tilts[idx % tilts.length]}deg`);

      card.innerHTML = `
        <div class="polaroid-img-wrap">
          <img src="${photo.src}" alt="${titleText || "Esraa"}" loading="lazy" />
          ${dateText ? `<span class="polaroid-date">${dateText}</span>` : ""}
        </div>
        ${titleText ? `<h3 class="polaroid-title">${titleText}</h3>` : ""}
        ${captionText ? `<p class="polaroid-caption">${captionText}</p>` : ""}
      `;

      card.addEventListener("click", () => {
        const realIdx = cfg.photos.findIndex((p) => p.id === photo.id);
        openPhotoModal(realIdx >= 0 ? realIdx : 0);
      });
      grid.appendChild(card);
    });
  }

  function renderVideos() {
    const section = document.getElementById("videos-subsection");
    const grid = document.getElementById("videos-grid");
    const videos = cfg.videos || [];
    if (!videos.length) {
      section.classList.add("hidden");
      return;
    }
    section.classList.remove("hidden");
    grid.innerHTML = "";
    videos.forEach((vid) => {
      const card = document.createElement("article");
      const titleText = t(vid.title);
      const captionText = t(vid.caption);
      const hasText = Boolean(titleText || captionText);
      card.className = `video-card${hasText ? "" : " video-card--clean"}`;
      card.innerHTML = `
        <div class="video-frame">
          <video controls playsinline preload="metadata" ${vid.poster ? `poster="${vid.poster}"` : ""}>
            <source src="${vid.src}" type="video/mp4" />
          </video>
        </div>
        ${titleText ? `<h4 class="polaroid-title">${titleText}</h4>` : ""}
        ${captionText ? `<p class="polaroid-caption">${captionText}</p>` : ""}
      `;
      grid.appendChild(card);
    });
  }

  function openPhotoModal(index) {
    state.activePhotoIndex = (index + cfg.photos.length) % cfg.photos.length;
    const photo = cfg.photos[state.activePhotoIndex];
    const dateEl = document.getElementById("modal-photo-date");
    const titleEl = document.getElementById("modal-photo-title");
    const storyEl = document.getElementById("modal-photo-story");
    const dateText = photo.date || "";
    const titleText = t(photo.title);
    const storyText = t(photo.story);

    document.getElementById("modal-photo-img").src = photo.src;
    document.getElementById("modal-photo-img").alt = titleText || "Esraa";
    dateEl.textContent = dateText;
    dateEl.classList.toggle("hidden", !dateText);
    titleEl.textContent = titleText;
    titleEl.classList.toggle("hidden", !titleText);
    storyEl.textContent = storyText;
    storyEl.classList.toggle("hidden", !storyText);
    document.getElementById("modal-like-count").textContent = state.likes[photo.id] || 0;
    document.getElementById("photo-modal").classList.remove("hidden");
  }

  function initModals() {
    document.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", () => {
        document.getElementById(el.getAttribute("data-close-modal")).classList.add("hidden");
      });
    });

    document.getElementById("modal-prev-photo").addEventListener("click", () => {
      openPhotoModal(state.activePhotoIndex - 1);
    });
    document.getElementById("modal-next-photo").addEventListener("click", () => {
      openPhotoModal(state.activePhotoIndex + 1);
    });

    document.getElementById("modal-like-btn").addEventListener("click", (e) => {
      const photo = cfg.photos[state.activePhotoIndex];
      state.likes[photo.id] = (state.likes[photo.id] || 0) + 1;
      localStorage.setItem("lovely_likes", JSON.stringify(state.likes));
      document.getElementById("modal-like-count").textContent = state.likes[photo.id];
      const rect = e.currentTarget.getBoundingClientRect();
      burstHearts(rect.left + rect.width / 2, rect.top, 8);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.getElementById("photo-modal").classList.add("hidden");
        document.getElementById("letter-modal").classList.add("hidden");
      }
    });
  }

  // =========================================================
  // QUESTIONS: QUIZ & PROMPT CARDS
  // =========================================================
  function initQuestionTabs() {
    const tabs = document.querySelectorAll(".mode-tab");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((tEl) => tEl.classList.remove("active"));
        tab.classList.add("active");
        const targetId = tab.getAttribute("data-tab");
        document.querySelectorAll(".tab-panel").forEach((panel) => {
          panel.classList.toggle("hidden", panel.id !== targetId);
        });
      });
    });
  }

  function renderQuiz() {
    const total = cfg.quiz.length;
    const questionArea = document.getElementById("quiz-question-area");
    const resultArea = document.getElementById("quiz-result-area");
    const progressBar = document.getElementById("quiz-progress-bar");
    const stepLabel = document.getElementById("quiz-step-label");
    const scoreBadge = document.getElementById("quiz-score-badge");

    scoreBadge.textContent = `${ui("quizScore")} ${state.quizScore} ❤`;

    if (state.quizIndex >= total) {
      questionArea.classList.add("hidden");
      resultArea.classList.remove("hidden");
      progressBar.style.width = "100%";
      stepLabel.textContent = `${total} / ${total}`;

      const ratio = state.quizScore / total;
      document.getElementById("quiz-result-emoji").textContent = ratio >= 0.75 ? "🥰" : "💕";
      document.getElementById("quiz-result-title").textContent =
        ratio >= 0.75 ? ui("quizFinishTitleHigh") : ui("quizFinishTitleMid");
      document.getElementById("quiz-result-score").textContent = `${state.quizScore} / ${total}`;
      document.getElementById("quiz-result-message").textContent = ui("quizFinishMsg");
      return;
    }

    questionArea.classList.remove("hidden");
    resultArea.classList.add("hidden");

    const item = cfg.quiz[state.quizIndex];
    state.quizAnswered = false;

    stepLabel.textContent = `${ui("quizQuestionPrefix")} ${state.quizIndex + 1} ${ui("quizOf")} ${total}`;
    progressBar.style.width = `${(state.quizIndex / total) * 100}%`;

    document.getElementById("quiz-question-text").textContent = t(item.question);
    const optionsWrap = document.getElementById("quiz-options");
    const feedbackEl = document.getElementById("quiz-feedback");
    const nextBtn = document.getElementById("quiz-next-btn");

    feedbackEl.classList.add("hidden");
    nextBtn.classList.add("hidden");
    optionsWrap.innerHTML = "";

    item.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.textContent = t(opt);
      btn.addEventListener("click", (e) => {
        if (state.quizAnswered) return;
        state.quizAnswered = true;
        const allBtns = optionsWrap.querySelectorAll(".quiz-option");
        allBtns.forEach((b) => (b.disabled = true));

        if (idx === item.correctIndex) {
          btn.classList.add("is-correct");
          state.quizScore += 1;
          scoreBadge.textContent = `${ui("quizScore")} ${state.quizScore} ❤`;
          feedbackEl.textContent = t(item.feedbackCorrect);
          const rect = e.currentTarget.getBoundingClientRect();
          burstHearts(rect.left + rect.width / 2, rect.top, 12);
        } else {
          btn.classList.add("is-wrong");
          allBtns[item.correctIndex].classList.add("is-correct");
          feedbackEl.textContent = t(item.feedbackWrong);
        }
        feedbackEl.classList.remove("hidden");
        nextBtn.classList.remove("hidden");
      });
      optionsWrap.appendChild(btn);
    });
  }

  function initQuizEvents() {
    document.getElementById("quiz-next-btn").addEventListener("click", () => {
      state.quizIndex += 1;
      renderQuiz();
    });
    document.getElementById("quiz-restart-btn").addEventListener("click", () => {
      state.quizIndex = 0;
      state.quizScore = 0;
      renderQuiz();
    });
  }

  // Prompt Cards
  function renderPromptCard() {
    const cards = cfg.promptCards;
    state.promptIndex = (state.promptIndex + cards.length) % cards.length;
    const card = cards[state.promptIndex];

    document.getElementById("prompt-category").textContent = t(card.category);
    document.getElementById("prompt-counter").textContent = `${state.promptIndex + 1} / ${cards.length}`;
    document.getElementById("prompt-question").textContent = t(card.question);
    document.getElementById("prompt-note").textContent = t(card.note);

    const textarea = document.getElementById("prompt-answer-input");
    textarea.placeholder = ui("cardPlaceholder");
    textarea.value = state.savedAnswers[state.promptIndex] || "";
  }

  function initPromptCards() {
    const textarea = document.getElementById("prompt-answer-input");
    textarea.addEventListener("input", () => {
      state.savedAnswers[state.promptIndex] = textarea.value;
      localStorage.setItem("lovely_answers", JSON.stringify(state.savedAnswers));
    });

    document.getElementById("prompt-prev-btn").addEventListener("click", () => {
      state.promptIndex -= 1;
      renderPromptCard();
    });

    document.getElementById("prompt-next-btn").addEventListener("click", () => {
      state.promptIndex += 1;
      renderPromptCard();
    });

    document.getElementById("prompt-random-btn").addEventListener("click", () => {
      if (cfg.promptCards.length <= 1) return;
      let nextIdx = state.promptIndex;
      while (nextIdx === state.promptIndex) {
        nextIdx = Math.floor(Math.random() * cfg.promptCards.length);
      }
      state.promptIndex = nextIdx;
      renderPromptCard();
    });

    function buildAnswerShareText() {
      const q = t(cfg.promptCards[state.promptIndex].question);
      const ans = textarea.value.trim() || "...";
      return `💌 ${q}\n💬 ${ans}`;
    }

    document.getElementById("copy-answer-btn").addEventListener("click", async () => {
      const text = buildAnswerShareText();
      try {
        await navigator.clipboard.writeText(text);
        const toast = document.getElementById("copy-toast");
        toast.classList.remove("hidden");
        setTimeout(() => toast.classList.add("hidden"), 2000);
      } catch (_) {
        // Fallback selection
        textarea.select();
      }
    });

    document.getElementById("whatsapp-answer-btn").addEventListener("click", () => {
      const text = encodeURIComponent(buildAnswerShareText());
      const phone = (cfg.whatsappNumber || "").replace(/[^0-9]/g, "");
      const url = phone ? `https://wa.me/${phone}?text=${text}` : `https://wa.me/?text=${text}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  // =========================================================
  // PHOTO MEMORY MATCH MINI-GAME
  // =========================================================
  function updateMemoryStats() {
    document.getElementById("game-moves-label").textContent = `${ui("gameMoves")} ${state.gameMoves}`;
    document.getElementById("game-matches-label").textContent =
      `${ui("gameMatches")} ${state.gameMatches} / ${state.gameTotalPairs}`;
    if (state.gameMatches >= state.gameTotalPairs) {
      document.getElementById("game-win-stats").textContent =
        `${ui("gameWinStatsPrefix")} ${state.gameMoves} ${ui("gameWinMovesUnit")}`;
    }
  }

  function startMemoryGame() {
    const pool = [...cfg.photos].sort(() => Math.random() - 0.5).slice(0, 6);
    state.gameTotalPairs = pool.length;
    state.gameFlipped = [];
    state.gameLocked = false;
    state.gameMoves = 0;
    state.gameMatches = 0;

    const deck = [...pool, ...pool]
      .map((p) => ({ id: p.id, src: p.src }))
      .sort(() => Math.random() - 0.5);
    state.gameCards = deck;

    const grid = document.getElementById("memory-grid");
    const winBanner = document.getElementById("game-win-banner");
    winBanner.classList.add("hidden");
    grid.innerHTML = "";

    deck.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "memory-card";
      btn.dataset.index = String(idx);
      btn.innerHTML = `
        <div class="memory-card-inner">
          <div class="memory-face memory-front">❤</div>
          <div class="memory-face memory-back">
            <img src="${item.src}" alt="Memory" loading="lazy" />
          </div>
        </div>
      `;
      btn.addEventListener("click", (e) => handleMemoryCardClick(btn, idx, e));
      grid.appendChild(btn);
    });

    updateMemoryStats();
  }

  function handleMemoryCardClick(cardEl, idx, event) {
    if (state.gameLocked) return;
    if (cardEl.classList.contains("is-flipped") || cardEl.classList.contains("is-matched")) return;

    cardEl.classList.add("is-flipped");
    state.gameFlipped.push({ el: cardEl, idx, id: state.gameCards[idx].id });

    if (state.gameFlipped.length < 2) return;

    state.gameMoves += 1;
    const [first, second] = state.gameFlipped;

    if (first.id === second.id) {
      first.el.classList.add("is-matched");
      second.el.classList.add("is-matched");
      state.gameFlipped = [];
      state.gameMatches += 1;
      updateMemoryStats();

      const rect = event.currentTarget.getBoundingClientRect();
      burstHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);

      if (state.gameMatches >= state.gameTotalPairs) {
        setTimeout(() => {
          document.getElementById("game-win-banner").classList.remove("hidden");
          burstHearts(window.innerWidth / 2, window.innerHeight / 2, 22);
        }, 350);
      }
    } else {
      state.gameLocked = true;
      updateMemoryStats();
      setTimeout(() => {
        first.el.classList.remove("is-flipped");
        second.el.classList.remove("is-flipped");
        state.gameFlipped = [];
        state.gameLocked = false;
      }, 720);
    }
  }

  function initMemoryGame() {
    document.getElementById("game-restart-btn").addEventListener("click", startMemoryGame);
    document.getElementById("game-play-again-btn").addEventListener("click", startMemoryGame);
    startMemoryGame();
  }

  // =========================================================
  // VINYL MUSIC PLAYER & PLAYLIST
  // =========================================================
  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function renderPlaylist() {
    const list = document.getElementById("playlist-list");
    list.innerHTML = "";
    cfg.songs.forEach((song, idx) => {
      const li = document.createElement("li");
      li.className = `playlist-item${idx === state.trackIndex ? " active" : ""}`;
      li.innerHTML = `
        <img class="playlist-thumb" src="${song.cover}" alt="${t(song.title)}" />
        <div class="playlist-info">
          <div class="playlist-title">${t(song.title)}</div>
          <div class="playlist-sub">${t(song.artist)}</div>
        </div>
        <span class="playlist-badge">${idx === state.trackIndex && audio.isPlaying ? "♪" : "▶"}</span>
      `;
      li.addEventListener("click", () => {
        selectTrack(idx, true);
      });
      list.appendChild(li);
    });
  }

  function updateTrackUI() {
    const song = cfg.songs[state.trackIndex];
    document.getElementById("vinyl-cover").src = song.cover;
    document.getElementById("mini-cover").src = song.cover;

    document.getElementById("player-title").textContent = t(song.title);
    document.getElementById("player-artist").textContent = t(song.artist);
    document.getElementById("player-dedication").textContent = t(song.dedication);
    document.getElementById("mini-title").textContent = t(song.title);
    document.getElementById("mini-artist").textContent = t(song.artist);

    const extLink = document.getElementById("external-song-link");
    if (song.externalUrl) {
      extLink.href = song.externalUrl;
      extLink.classList.remove("hidden");
    } else {
      extLink.classList.add("hidden");
    }
    renderPlaylist();
  }

  function syncPlayStateUI(playing) {
    document.getElementById("vinyl-disc").classList.toggle("is-playing", playing);
    document.getElementById("tonearm").classList.toggle("is-playing", playing);
    document.getElementById("btn-play-pause").textContent = playing ? "⏸" : "▶";
    document.getElementById("mini-play").textContent = playing ? "⏸" : "▶";
    if (playing) {
      document.getElementById("mini-player").classList.remove("hidden");
    }
    renderPlaylist();
  }

  function selectTrack(index, autoPlay = false) {
    state.trackIndex = (index + cfg.songs.length) % cfg.songs.length;
    audio.loadTrack(cfg.songs[state.trackIndex], autoPlay);
    updateTrackUI();
  }

  function initPlayer() {
    const seekSlider = document.getElementById("seek-slider");
    const volSlider = document.getElementById("volume-slider");

    audio.onTimeUpdate = (cur, dur) => {
      document.getElementById("time-current").textContent = formatTime(cur);
      document.getElementById("time-total").textContent = formatTime(dur);
      seekSlider.value = dur > 0 ? Math.round((cur / dur) * 100) : 0;
    };

    audio.onStateChange = syncPlayStateUI;
    audio.onEnded = () => selectTrack(state.trackIndex + 1, true);

    document.getElementById("btn-play-pause").addEventListener("click", () => audio.toggle());
    document.getElementById("mini-play").addEventListener("click", () => audio.toggle());
    document.getElementById("btn-prev-track").addEventListener("click", () => selectTrack(state.trackIndex - 1, true));
    document.getElementById("mini-prev").addEventListener("click", () => selectTrack(state.trackIndex - 1, true));
    document.getElementById("btn-next-track").addEventListener("click", () => selectTrack(state.trackIndex + 1, true));
    document.getElementById("mini-next").addEventListener("click", () => selectTrack(state.trackIndex + 1, true));

    document.getElementById("hero-play-song").addEventListener("click", () => {
      if (!audio.isPlaying) audio.play();
      document.getElementById("music").scrollIntoView({ behavior: "smooth" });
    });

    seekSlider.addEventListener("input", (e) => audio.seekPercent(Number(e.target.value)));
    volSlider.addEventListener("input", (e) => audio.setVolume(Number(e.target.value)));

    selectTrack(0, false);

    const spotifyCard = document.getElementById("spotify-embed-card");
    const spotifyIframe = document.getElementById("spotify-iframe");
    if (cfg.spotifyEmbedUrl) {
      spotifyIframe.src = cfg.spotifyEmbedUrl;
      spotifyCard.classList.remove("hidden");
    }

    // Show mini player nicely after scrolling past hero
    window.addEventListener("scroll", () => {
      const mini = document.getElementById("mini-player");
      if (window.scrollY > 420 || audio.isPlaying) {
        mini.classList.remove("hidden");
      } else {
        mini.classList.add("hidden");
      }
    }, { passive: true });
  }

  // =========================================================
  // LOVE JAR & OPEN WHEN LETTERS
  // =========================================================
  function drawReason(event) {
    if (state.reasonQueue.length === 0) {
      state.reasonQueue = cfg.reasons.map((_, i) => i).sort(() => Math.random() - 0.5);
    }
    const idx = state.reasonQueue.pop();
    state.currentReasonIndex = idx;
    state.reasonDrawCount += 1;

    document.getElementById("reason-counter").textContent = `${ui("reasonPrefix")}${state.reasonDrawCount}`;
    document.getElementById("reason-text").textContent = t(cfg.reasons[idx]);

    if (event && event.currentTarget) {
      const rect = event.currentTarget.getBoundingClientRect();
      burstHearts(rect.left + rect.width / 2, rect.top + 30, 8);
    }
  }

  function renderLetters() {
    const grid = document.getElementById("letters-grid");
    grid.innerHTML = "";
    cfg.openWhen.forEach((letter) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "open-when-card";
      btn.innerHTML = `
        <span class="open-when-emoji">${letter.emoji}</span>
        <h3 class="open-when-title">${t(letter.title)}</h3>
        <p class="open-when-hint">${t(letter.hint)}</p>
      `;
      btn.addEventListener("click", () => {
        document.getElementById("modal-letter-emoji").textContent = letter.emoji;
        document.getElementById("modal-letter-title").textContent = t(letter.title);
        document.getElementById("modal-letter-body").textContent = t(letter.body);
        document.getElementById("modal-letter-sign").textContent = t(cfg.footer.signature);
        document.getElementById("letter-modal").classList.remove("hidden");
      });
      grid.appendChild(btn);
    });
  }

  // =========================================================
  // LANGUAGE & FULL RENDER SYNC
  // =========================================================
  function applyLanguage() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.getElementById("lang-toggle").textContent = state.lang === "ar" ? "EN" : "عربي";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = ui(el.getAttribute("data-i18n"));
    });

    // Config-driven texts
    document.getElementById("nav-couple-names").textContent = t(cfg.coupleNames);
    document.getElementById("intro-badge").textContent = t(cfg.intro.badge);
    document.getElementById("intro-title").textContent = t(cfg.intro.title);
    document.getElementById("intro-subtitle").textContent = t(cfg.intro.subtitle);
    document.getElementById("envelope-preview-text").textContent = t(cfg.intro.envelopePreview);
    document.getElementById("intro-open-label").textContent = t(cfg.intro.openButton);
    document.getElementById("passcode-hint").textContent = t(cfg.intro.passcode.hint);
    document.getElementById("passcode-submit").textContent = ui("passcodeOpen");

    document.getElementById("hero-pill").textContent = t(cfg.hero.pill);
    document.getElementById("hero-title").textContent = t(cfg.hero.title);
    document.getElementById("hero-message").textContent = t(cfg.hero.message);
    document.getElementById("counter-label").textContent = t(cfg.hero.counterLabel);

    const startDateObj = new Date(cfg.startDate);
    const formattedSince = startDateObj.toLocaleDateString(state.lang === "ar" ? "ar-EG" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
    document.getElementById("counter-since").textContent = `${t(cfg.hero.sincePrefix)} ${formattedSince}`;

    document.getElementById("jar-label").textContent = ui("jarLabel");
    document.getElementById("footer-text").textContent = t(cfg.footer.text);
    document.getElementById("footer-signature").textContent = t(cfg.footer.signature);

    renderGalleryFilters();
    renderGallery();
    renderVideos();
    renderQuiz();
    renderPromptCard();
    updateMemoryStats();
    updateTrackUI();
    renderLetters();

    if (state.reasonDrawCount === 0) {
      drawReason();
    } else {
      document.getElementById("reason-counter").textContent = `${ui("reasonPrefix")}${state.reasonDrawCount}`;
      document.getElementById("reason-text").textContent = t(cfg.reasons[state.currentReasonIndex]);
    }
  }

  // =========================================================
  // BOOTSTRAP
  // =========================================================
  document.addEventListener("DOMContentLoaded", () => {
    initAmbientHearts();
    initIntro();
    initModals();
    initQuestionTabs();
    initQuizEvents();
    initPromptCards();
    initMemoryGame();
    initPlayer();

    document.getElementById("jar-trigger").addEventListener("click", drawReason);
    document.getElementById("reason-next-btn").addEventListener("click", drawReason);
    document.getElementById("lang-toggle").addEventListener("click", () => {
      state.lang = state.lang === "ar" ? "en" : "ar";
      applyLanguage();
    });

    applyLanguage();
    updateCounter();
    setInterval(updateCounter, 1000);
  });
})();
