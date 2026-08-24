/* =========================================================
   Birthday gift for Phương — frontend only
   Thay ảnh / nhạc / ngày sinh trong CONFIG bên dưới.
   ========================================================= */

const CONFIG = {
  birthDate: {
    day: 26,
    month: 8,
    year: 2004,
  },
  name: "Phương",
  cakeMessage: "Chúc mừng sinh nhật<br>em Phương iuuu ♡",
  songTitle: "Một bài hát dành cho em ♡",
  imagePath: "public/images/us.jpg",
  musicPath: "public/music/birthday.mp3",
  imageCandidates: [
    "public/images/us.jpg",
    "public/images/anhkiniem.jpg",
    "public/images/anhkiniem1.jpg",
    "public/images/anhkiniem2.jpg",
    "public/images/anhkiniem3.jpg",
    "public/images/anhkiniem4.jpg",
    "public/images/us-01.jpg",
    "public/images/us-02.jpg",
    "public/images/us-03.jpg",
    "public/images/us-04.jpg",
    "public/images/us-05.jpg",
    "public/images/us-06.jpg",
    "public/images/us-07.jpg",
    "public/images/us-08.jpg",
  ],
  cakeQuotes: [
    "Bánh này dành riêng cho em đó ♡",
    "Sinh nhật vui vẻ cô gái của anh.",
    "Em thích bánh này khum hí hí ♡",
  ],
  heartWhispers: [
    "Anh thương em nhiều lắm ♡",
    "Em Phương đáng yêu nhất hôm nay.",
    "Cảm ơn em vì đã xuất hiện.",
    "Cho anh ở cạnh em thật lâu nhé?",
    "Sinh nhật vui vẻ nhé cô gái của anh.",
    "Nhớ cười thật nhiều nhé.",
    "Yêu em ♡",
  ],
  memoryCaptions: [
    "Một ngày rất đặc biệt...",
    "Anh sẽ nhớ rất lâu.",
    "Tốt nghiệp của em, kỷ niệm này anh giữ sẽ rất cẩn thận.",
    "Một trong những khoảnh khắc anh thích nhất.",
    "Chỉ cần em cười là đủ.",
    "Hai đứa mình, một khung hình. Mong là sau này sẽ có nhiều ảnh hơn với em Phương ♡",
    "Mãi là hôm nay của chúng mình.",
  ],
  letterLines: [
    "Anh không biết những năm sau này chúng mình sẽ thay đổi như thế nào, nhưng anh biết rằng ở hiện tại, anh rất vui vì người bên cạnh anh là em.",
    "Anh mong tuổi mới của em sẽ có thật nhiều niềm vui, thật nhiều may mắn và thật nhiều những ngày mà em cười thật vui.",
    "Và anh mong mình sẽ còn được chúc em thêm thật nhiều sinh nhật nữa.",
  ],
  cinematicLines: [
    { text: "Anh không biết 8 năm nữa anh sẽ như thế nào...", finale: false },
    { text: "Nhưng ngay bây giờ...", finale: false },
    { text: "Anh chắc chắn một điều...", finale: false },
    { text: "Những năm tiếp theo...", finale: false },
    { text: "Anh vẫn muốn có em Phương trong đời. ♡", finale: true },
    { text: "Love you, em Phương iuu.", finale: true },
  ],
};

const lockScreen = document.getElementById("lockScreen");
const birthdayScreen = document.getElementById("birthdayScreen");
const unlockForm = document.getElementById("unlockForm");
const dateFields = document.getElementById("dateFields");
const unlockBtn = document.getElementById("unlockBtn");
const formMessage = document.getElementById("formMessage");
const inputDay = document.getElementById("inputDay");
const inputMonth = document.getElementById("inputMonth");
const inputYear = document.getElementById("inputYear");
const candleBtn = document.getElementById("candleBtn");
const musicBtn = document.getElementById("musicBtn");
const playerHint = document.getElementById("playerHint");
const progressBar = document.getElementById("progressBar");
const audio = document.getElementById("birthdayAudio");
const heartsLayer = document.getElementById("heartsLayer");
const sparkleLayer = document.getElementById("sparkleLayer");
const fxLayer = document.querySelector(".fx-layer");
const cakeScene = document.getElementById("cakeScene");
const cakeQuote = document.getElementById("cakeQuote");
const nextHintBtn = document.getElementById("nextHintBtn");
const memoriesBtn = document.getElementById("memoriesBtn");
const letterBtn = document.getElementById("letterBtn");
const giftBtn = document.getElementById("giftBtn");
const secretHeart = document.getElementById("secretHeart");
const whisper = document.getElementById("whisper");
const themeBtn = document.getElementById("themeBtn");
const memoriesOverlay = document.getElementById("memoriesOverlay");
const letterOverlay = document.getElementById("letterOverlay");
const giftOverlay = document.getElementById("giftOverlay");
const cinematic = document.getElementById("cinematic");
const scrapbook = document.getElementById("scrapbook");
const letterBody = document.getElementById("letterBody");
const giftBox = document.getElementById("giftBox");
const giftCopy = document.getElementById("giftCopy");
const cineLine = document.getElementById("cineLine");
const cineBackBtn = document.getElementById("cineBackBtn");
const cinePhoto = document.getElementById("cinePhoto");
const slideA = document.getElementById("slideA");
const progressTrack = document.getElementById("progressTrack");
const volumeSlider = document.getElementById("volumeSlider");
const timeCurrent = document.getElementById("timeCurrent");
const timeDuration = document.getElementById("timeDuration");

let candlesLit = true;
let musicPlaying = false;
let autoplayBlocked = false;
let unlocked = false;
let nightMode = true;
let photoPaths = [];
let lastQuote = "";
let lastWhisper = "";
let celebrateLock = false;
let cineTimer = 0;

const progress = {
  unlock: false,
  candles: false,
  cake: false,
  memories: false,
  letter: false,
  gift: false,
  finale: false,
};

function onlyDigits(event) {
  event.target.value = event.target.value.replace(/\D/g, "");
}

function pickRandom(list, previous) {
  const options = list.filter((item) => item !== previous);
  return (options.length ? options : list)[Math.floor(Math.random() * (options.length || list.length))];
}

function showButton(button) {
  if (!button.hidden) return;
  button.hidden = false;
}

function openOverlay(el) {
  el.hidden = false;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => el.classList.add("is-open"));
  });
}

function closeOverlay(el) {
  el.classList.remove("is-open");
  window.setTimeout(() => {
    el.hidden = true;
  }, 400);
}

function imageUrl(path) {
  return `url("${path}")`;
}

function probeImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(src);
    img.onerror = () => resolve("");
    img.src = src;
  });
}

async function discoverImages() {
  const results = await Promise.all(CONFIG.imageCandidates.map(probeImage));
  const found = CONFIG.imageCandidates.filter((src, index) => results[index]);
  return found.length ? found : [CONFIG.imagePath];
}

function applyLockPhoto(path) {
  document.documentElement.style.setProperty("--photo", imageUrl(path));
  document.body.classList.add("has-photo");
}

function setBackgroundPhoto() {
  const path = CONFIG.imagePath;
  applyLockPhoto(path);
  slideA.style.backgroundImage = imageUrl(path);
  slideA.classList.add("is-on");
}

function markTrail(step) {
  progress[step] = true;
  document.querySelectorAll("#trail [data-step]").forEach((dot) => {
    dot.classList.toggle("is-done", Boolean(progress[dot.dataset.step]));
  });
}

function spawnAmbient() {
  const hearts = 14;
  const sparkles = 18;

  for (let i = 0; i < hearts; i += 1) {
    const heart = document.createElement("span");
    heart.className = "float-heart";
    heart.textContent = i % 4 === 0 ? "♡" : "♥";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.setProperty("--size", `${12 + Math.random() * 16}px`);
    heart.style.setProperty("--dur", `${10 + Math.random() * 10}s`);
    heart.style.setProperty("--delay", `${Math.random() * 8}s`);
    heart.style.setProperty("--drift", `${-40 + Math.random() * 80}px`);
    heartsLayer.appendChild(heart);
  }

  for (let i = 0; i < sparkles; i += 1) {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${Math.random() * 100}%`;
    sparkle.style.setProperty("--dur", `${2.4 + Math.random() * 2.8}s`);
    sparkle.style.setProperty("--delay", `${Math.random() * 4}s`);
    sparkleLayer.appendChild(sparkle);
  }
}

function spawnStars() {
  const layer = document.getElementById("starsLayer");
  for (let i = 0; i < 36; i += 1) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 3}s`;
    layer.appendChild(star);
  }
}

function burstHearts() {
  for (let i = 0; i < 14; i += 1) {
    const heart = document.createElement("span");
    heart.className = "burst-heart";
    heart.textContent = i % 2 === 0 ? "♡" : "♥";
    heart.style.setProperty("--x", `${-140 + Math.random() * 280}px`);
    heart.style.setProperty("--y", `${-90 - Math.random() * 220}px`);
    heart.style.fontSize = `${14 + Math.random() * 16}px`;
    heart.style.animationDelay = `${Math.random() * 0.25}s`;
    heartsLayer.appendChild(heart);
    window.setTimeout(() => heart.remove(), 2000);
  }
}

function celebrate(count = 16) {
  if (celebrateLock) return;
  celebrateLock = true;
  window.setTimeout(() => {
    celebrateLock = false;
  }, 450);

  const colors = ["#e98aa6", "#f3d39a", "#fff", "#d97a94", "#f0c0b8"];
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement("span");
    const isHeart = i % 3 === 0;
    piece.className = isHeart ? "fx-pop-heart" : "fx-confetti";
    piece.textContent = isHeart ? "♡" : "";
    piece.style.background = isHeart ? "transparent" : colors[i % colors.length];
    piece.style.setProperty("--x", `${-160 + Math.random() * 320}px`);
    piece.style.setProperty("--y", `${80 + Math.random() * 180}px`);
    piece.style.animationDelay = `${Math.random() * 0.2}s`;
    fxLayer.appendChild(piece);
    window.setTimeout(() => piece.remove(), 1700);
  }
}

function setMessage(html, isSuccess) {
  formMessage.innerHTML = html;
  formMessage.classList.toggle("is-success", Boolean(isSuccess));
}

function isCorrectBirthday() {
  const day = Number.parseInt(inputDay.value, 10);
  const month = Number.parseInt(inputMonth.value, 10);
  const year = Number.parseInt(inputYear.value, 10);

  return (
    day === CONFIG.birthDate.day &&
    month === CONFIG.birthDate.month &&
    year === CONFIG.birthDate.year
  );
}

function showWrong() {
  dateFields.classList.remove("is-right");
  dateFields.classList.add("is-wrong");
  setMessage(
    `<span class="msg-line">Hmm... hình như em nhập sai rồi ♡</span><span class="msg-line">Thử lại nhé...</span>`
  );
  window.setTimeout(() => dateFields.classList.remove("is-wrong"), 450);
}

function formatTime(seconds) {
  if (!seconds || Number.isNaN(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function updateMusicUi() {
  musicBtn.textContent = musicPlaying ? "Tạm dừng ♪" : "Bật nhạc ♫";
  musicBtn.setAttribute("aria-pressed", String(musicPlaying));
  musicBtn.classList.toggle("needs-tap", autoplayBlocked && !musicPlaying);
  playerHint.textContent = "";
  document.body.classList.toggle("music-on", musicPlaying);
}

function updateProgress() {
  if (!audio.duration || Number.isNaN(audio.duration)) {
    progressBar.style.width = "0%";
    timeCurrent.textContent = "0:00";
    timeDuration.textContent = "0:00";
    return;
  }
  progressBar.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
  timeCurrent.textContent = formatTime(audio.currentTime);
  timeDuration.textContent = formatTime(audio.duration);
}

async function tryPlayMusic() {
  try {
    await audio.play();
    musicPlaying = true;
    autoplayBlocked = false;
    updateMusicUi();
    return true;
  } catch (error) {
    musicPlaying = false;
    autoplayBlocked = true;
    updateMusicUi();
    return false;
  }
}

function updateCandleUi() {
  candleBtn.textContent = candlesLit ? "🕯️ Thổi nến" : "🕯️ Bật nến";
  candleBtn.setAttribute("aria-pressed", String(candlesLit));
  document.body.classList.toggle("candles-out", !candlesLit);
}

function goToBirthday() {
  lockScreen.classList.add("is-leaving");
  burstHearts();
  celebrate(18);

  window.setTimeout(() => {
    lockScreen.classList.add("is-gone");
    lockScreen.hidden = true;
    birthdayScreen.hidden = false;
    applyNightMode();
    requestAnimationFrame(() => {
      requestAnimationFrame(() => birthdayScreen.classList.add("is-on"));
    });
  }, 850);
}

function onUnlockSuccess() {
  if (unlocked) return;
  unlocked = true;
  markTrail("unlock");

  dateFields.classList.remove("is-wrong");
  dateFields.classList.add("is-right");
  unlockBtn.classList.add("is-success");
  unlockBtn.textContent = "Đúng rồi... ♡";
  setMessage(`<span class="msg-line">Đúng rồi... ♡</span>`, true);

  tryPlayMusic();

  window.setTimeout(() => {
    setMessage(
      `<span class="msg-line">Đúng rồi... ♡</span><span class="msg-line">Chào mừng em đến với món quà của anh.</span>`,
      true
    );
  }, 1000);

  window.setTimeout(goToBirthday, 2300);
}

function onSubmit(event) {
  event.preventDefault();
  if (unlocked) return;

  if (isCorrectBirthday()) {
    onUnlockSuccess();
    return;
  }

  showWrong();
}

function autoAdvance(from, to, maxLength) {
  from.addEventListener("input", () => {
    if (from.value.length >= maxLength) to.focus();
  });
}

function restartSmoke() {
  document.querySelectorAll(".smoke").forEach((el) => {
    el.style.animation = "none";
    void el.offsetWidth;
    el.style.animation = "";
  });
}

function unlockAfterPlay() {
  if (progress.cake || progress.candles) {
    showButton(memoriesBtn);
  }
}

function toggleCandles() {
  candlesLit = !candlesLit;
  if (!candlesLit) {
    restartSmoke();
    celebrate(20);
    burstHearts();
    if (!progress.candles) {
      progress.candles = true;
      markTrail("candles");
      showButton(nextHintBtn);
      unlockAfterPlay();
    }
  }
  updateCandleUi();
}

function onCakeClick() {
  lastQuote = pickRandom(CONFIG.cakeQuotes, lastQuote);
  cakeQuote.hidden = false;
  cakeQuote.textContent = lastQuote;
  cakeScene.classList.remove("is-wiggle");
  void cakeScene.offsetWidth;
  cakeScene.classList.add("is-wiggle");
  celebrate(8);
  if (!progress.cake) {
    progress.cake = true;
    unlockAfterPlay();
  }
}

function onNextHint() {
  showButton(memoriesBtn);
  nextHintBtn.hidden = true;
}

function buildScrapbook() {
  if (scrapbook.childElementCount) return;
  const tilts = [-6, 4, -3, 5, -2, 3, -5, 2];
  const photos = photoPaths.length ? photoPaths : [CONFIG.imagePath];
  photos.forEach((src, index) => {
    const figure = document.createElement("figure");
    figure.className = "polaroid";
    figure.style.setProperty("--tilt", `${tilts[index % tilts.length]}deg`);
    const img = document.createElement("img");
    img.src = src;
    img.alt = "Kỷ niệm của chúng mình";
    img.loading = "lazy";
    const caption = document.createElement("figcaption");
    caption.textContent = CONFIG.memoryCaptions[index % CONFIG.memoryCaptions.length];
    figure.append(img, caption);
    scrapbook.appendChild(figure);
  });
}

function openMemories() {
  buildScrapbook();
  openOverlay(memoriesOverlay);
}

function closeMemories() {
  closeOverlay(memoriesOverlay);
  if (!progress.memories) {
    markTrail("memories");
    showButton(letterBtn);
  }
}

function openLetter() {
  letterBody.innerHTML = CONFIG.letterLines.map((line) => `<p>${line}</p>`).join("");
  openOverlay(letterOverlay);
  [...letterBody.querySelectorAll("p")].forEach((p, index) => {
    window.setTimeout(() => p.classList.add("is-in"), 180 + index * 420);
  });
}

function closeLetter() {
  closeOverlay(letterOverlay);
  if (!progress.letter) {
    markTrail("letter");
    showButton(giftBtn);
  }
}

function openGift() {
  giftBox.classList.remove("is-open");
  giftCopy.hidden = true;
  openOverlay(giftOverlay);
  window.setTimeout(() => {
    giftBox.classList.add("is-open");
    celebrate(18);
  }, 280);
  window.setTimeout(() => {
    giftCopy.hidden = false;
  }, 900);
}

function startCinematic() {
  closeOverlay(giftOverlay);
  const hero = CONFIG.imagePath;
  cinePhoto.style.backgroundImage = imageUrl(hero);
  cinePhoto.style.animation = "none";
  void cinePhoto.offsetWidth;
  cinePhoto.style.animation = "";
  cineLine.textContent = "";
  cineLine.className = "cine-line";
  cineBackBtn.hidden = true;
  cinematic.hidden = false;
  requestAnimationFrame(() => cinematic.classList.add("is-open"));
  markTrail("gift");

  let step = 0;
  const playStep = () => {
    if (step >= CONFIG.cinematicLines.length) {
      cineBackBtn.hidden = false;
      markTrail("finale");
      celebrate(22);
      return;
    }
    const line = CONFIG.cinematicLines[step];
    cineLine.classList.remove("is-in", "is-finale");
    window.setTimeout(() => {
      cineLine.textContent = line.text;
      cineLine.classList.toggle("is-finale", line.finale);
      cineLine.classList.add("is-in");
    }, 280);
    step += 1;
    const hold = line.finale ? 4200 : 3200;
    cineTimer = window.setTimeout(() => {
      cineLine.classList.remove("is-in");
      cineTimer = window.setTimeout(playStep, 900);
    }, hold);
  };

  playStep();
}

function closeCinematic() {
  window.clearTimeout(cineTimer);
  cinematic.classList.remove("is-open");
  window.setTimeout(() => {
    cinematic.hidden = true;
  }, 500);
}

function onSecretHeart() {
  lastWhisper = pickRandom(CONFIG.heartWhispers, lastWhisper);
  whisper.textContent = lastWhisper;
  whisper.classList.add("is-on");
  celebrate(10);
  window.setTimeout(() => whisper.classList.remove("is-on"), 2600);
}

function applyNightMode() {
  document.body.classList.toggle("night", nightMode);
  themeBtn.textContent = nightMode ? "☀️" : "🌙";
  themeBtn.setAttribute("aria-label", nightMode ? "Chế độ ngày" : "Chế độ đêm");
}

function toggleNight() {
  nightMode = !nightMode;
  applyNightMode();
}

async function toggleMusic() {
  if (musicPlaying) {
    audio.pause();
    musicPlaying = false;
    autoplayBlocked = false;
    updateMusicUi();
    return;
  }
  await tryPlayMusic();
}

function seekMusic(event) {
  if (!audio.duration) return;
  const rect = progressTrack.getBoundingClientRect();
  const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
  audio.currentTime = ratio * audio.duration;
}

function setupDateInputs() {
  [inputDay, inputMonth, inputYear].forEach((input) => {
    input.addEventListener("input", onlyDigits);
  });
  autoAdvance(inputDay, inputMonth, 2);
  autoAdvance(inputMonth, inputYear, 2);
}

function setupMusic() {
  audio.src = CONFIG.musicPath;
  audio.volume = Number(volumeSlider.value);
  document.getElementById("songTitle").textContent = CONFIG.songTitle;

  audio.addEventListener("timeupdate", updateProgress);
  audio.addEventListener("loadedmetadata", updateProgress);
  audio.addEventListener("ended", () => {
    musicPlaying = false;
    updateMusicUi();
  });
  audio.addEventListener("error", () => {
    musicPlaying = false;
    autoplayBlocked = true;
    updateMusicUi();
  });

  progressTrack.addEventListener("click", seekMusic);
  volumeSlider.addEventListener("input", () => {
    audio.volume = Number(volumeSlider.value);
  });
}

function setupDiscovery() {
  cakeScene.addEventListener("click", onCakeClick);
  cakeScene.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onCakeClick();
    }
  });
  nextHintBtn.addEventListener("click", onNextHint);
  memoriesBtn.addEventListener("click", openMemories);
  document.getElementById("closeMemoriesBtn").addEventListener("click", closeMemories);
  letterBtn.addEventListener("click", openLetter);
  document.getElementById("closeLetterBtn").addEventListener("click", closeLetter);
  giftBtn.addEventListener("click", openGift);
  document.getElementById("finaleBtn").addEventListener("click", startCinematic);
  cineBackBtn.addEventListener("click", closeCinematic);
  secretHeart.addEventListener("click", onSecretHeart);
  themeBtn.addEventListener("click", toggleNight);

  memoriesOverlay.addEventListener("click", (event) => {
    if (event.target === memoriesOverlay) closeMemories();
  });
  letterOverlay.addEventListener("click", (event) => {
    if (event.target === letterOverlay) closeLetter();
  });
}

async function init() {
  document.getElementById("cakeMessage").innerHTML = CONFIG.cakeMessage;
  setupDateInputs();
  setupMusic();
  setupDiscovery();
  updateCandleUi();
  updateMusicUi();
  spawnAmbient();
  spawnStars();

  unlockForm.addEventListener("submit", onSubmit);
  candleBtn.addEventListener("click", toggleCandles);
  musicBtn.addEventListener("click", toggleMusic);

  photoPaths = await discoverImages();
  setBackgroundPhoto();
}

init();
