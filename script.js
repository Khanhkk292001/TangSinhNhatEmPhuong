/* =========================================================
   Birthday gift for Phương — frontend only
   Thay ảnh / nhạc / ngày sinh trong CONFIG bên dưới.
   EmailJS: điền public ID trong emailjs-config.js (không dùng private key).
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
  midnightSongPath: "public/music/12h.mp3",
  midnightSongTitle: "12h ♡",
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
  birthdayMoment: new Date(2026, 7, 26, 0, 0, 0).getTime(),
  previewMidnightGift: false,
  herQuestions: [
    {
      key: "firstThought",
      ask: "Điều đầu tiên em nghĩ đến khi nhìn thấy món quà này là gì?",
      label: "Điều đầu tiên em nghĩ đến",
      mailLabel: "Điều đầu tiên em nghĩ đến khi nhìn thấy món quà",
    },
    {
      key: "favoriteMemory",
      ask: "Trong những khoảng thời gian chúng mình ở bên nhau, khoảnh khắc nào làm em vui nhất?",
      label: "Khoảnh khắc em thích nhất",
      mailLabel: "Khoảnh khắc em thích nhất",
    },
    {
      key: "likesAboutMe",
      ask: "Có điều gì anh làm mà em đặc biệt thích không?",
      label: "Điều em thích ở anh",
      mailLabel: "Điều em thích ở anh",
    },
    {
      key: "dreamPlace",
      ask: "Nếu được chọn một nơi để hai đứa cùng đi trong thời gian tới, em muốn đi đâu?",
      label: "Nơi em muốn hai đứa đi",
      mailLabel: "Nơi em muốn hai đứa cùng đi",
    },
    {
      key: "wantsMeToImprove",
      ask: "Có điều gì em muốn anh thay đổi hoặc cố gắng hơn không?",
      label: "Điều em muốn anh cố gắng",
      mailLabel: "Điều em muốn anh thay đổi hoặc cố gắng hơn",
    },
    {
      key: "nextBirthday",
      ask: "Nếu 1 năm nữa chúng mình vẫn ở bên nhau, em muốn sinh nhật năm sau sẽ như thế nào?",
      label: "Sinh nhật năm sau em muốn",
      mailLabel: "Sinh nhật năm sau em muốn như thế nào",
    },
    {
      key: "recentHappiness",
      ask: "Điều gì khiến em cảm thấy hạnh phúc gần đây?",
      label: "Điều khiến em hạnh phúc gần đây",
      mailLabel: "Điều khiến em hạnh phúc gần đây",
    },
    {
      key: "whenTired",
      ask: "Khi mệt mỏi nhất, em muốn được đối xử như thế nào?",
      label: "Khi mệt em muốn được đối xử",
      mailLabel: "Khi mệt mỏi nhất, em muốn được đối xử",
    },
    {
      key: "feelLoved",
      ask: "Điều gì khiến em cảm thấy được yêu thương?",
      label: "Điều khiến em cảm thấy được yêu thương",
      mailLabel: "Điều khiến em cảm thấy được yêu thương",
    },
    {
      key: "relationshipFear",
      ask: "Em sợ điều gì nhất trong một mối quan hệ?",
      label: "Điều em sợ nhất trong mối quan hệ",
      mailLabel: "Điều em sợ nhất trong một mối quan hệ",
    },
    {
      key: "wantToTry",
      ask: "Có điều gì em muốn làm nhưng chưa dám thử không?",
      label: "Điều em muốn làm nhưng chưa dám thử",
      mailLabel: "Điều em muốn làm nhưng chưa dám thử",
    },
    {
      key: "reasonToStay",
      ask: "Điều gì khiến em quyết định ở lại với một người?",
      label: "Điều khiến em quyết định ở lại",
      mailLabel: "Điều khiến em quyết định ở lại với một người",
    },
    {
      key: "extraShare",
      ask: "Những điều em muốn chia sẻ với anh thêm",
      label: "Những điều em muốn chia sẻ thêm",
      mailLabel: "Những điều em muốn chia sẻ với anh thêm",
    },
  ],
  secretLines: [
    { text: "Anh có một điều muốn nói với em...", finale: false },
    { text: "là rất nhiều năm nữa vẫn muốn được làm cho em", finale: true },
    { text: "Yêu em iuu nhiều lớm. Cảm ơn vì đã gặp được em iuu", finale: true },
  ],
  midnightGift: {
    button: "🌙 Anh để dành điều này đến đúng 0 giờ…",
    kicker: "0 giờ 00",
    title: "Đúng phút này",
    caption: "Anh với em, một khung hình. Một tương lai nhaa",
    lines: [
      "Anh không muốn món quà này bị lẫn.",
      "Anh để dành đến đúng 0 giờ — khi em chính thức thêm một tuổi.",
      "Chúc em iuu một tuổi mới thật dịu dàng. ♡",
    ],
  },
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
const herTurnBtn = document.getElementById("herTurnBtn");
const herOverlay = document.getElementById("herOverlay");
const momentTitle = document.getElementById("momentTitle");
const momentSub = document.getElementById("momentSub");
const countdownEl = document.getElementById("countdown");
const cdH = document.getElementById("cdH");
const cdM = document.getElementById("cdM");
const cdS = document.getElementById("cdS");
const midnightBtn = document.getElementById("midnightBtn");
const midnightOverlay = document.getElementById("midnightOverlay");

const STORAGE_KEY = "phuong-her-letter-2026";
const LETTER_DIVIDER = "────────────────";
const emptyHerState = () => ({
  answers: CONFIG.herQuestions.map(() => ""),
  finalChoice: "",
  sent: false,
});

let herState = emptyHerState();
let herIndex = 0;
let countdownTimer = 0;
let momentCelebrated = false;
let previewMoment = 0;
let letterSending = false;
let emailjsReady = false;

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

async function switchToMidnightSong() {
  audio.pause();
  audio.loop = false;
  audio.src = CONFIG.midnightSongPath;
  audio.currentTime = 0;
  document.getElementById("songTitle").textContent = CONFIG.midnightSongTitle;
  const playing = await tryPlayMusic();
  if (!playing) return;
  const stopWhenDone = () => {
    audio.pause();
    audio.currentTime = 0;
    musicPlaying = false;
    updateMusicUi();
    audio.removeEventListener("ended", stopWhenDone);
  };
  audio.addEventListener("ended", stopWhenDone);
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
    startCountdown();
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

function startCinematic(lines = CONFIG.cinematicLines) {
  closeOverlay(giftOverlay);
  const sequence = lines;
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
  maybeUnlockHerTurn();

  let step = 0;
  const playStep = () => {
    if (step >= sequence.length) {
      cineBackBtn.hidden = false;
      markTrail("finale");
      maybeUnlockHerTurn();
      celebrate(22);
      return;
    }
    const line = sequence[step];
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
    maybeUnlockHerTurn();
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

function pad2(value) {
  return String(value).padStart(2, "0");
}

function loadHerState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.answers)) {
      herState = {
        answers: [...emptyHerState().answers].map((blank, i) => saved.answers[i] || blank),
        finalChoice: saved.finalChoice || "",
        sent: Boolean(saved.sent || saved.copied),
      };
    }
  } catch (error) {
    herState = emptyHerState();
  }
}

function saveHerState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(herState));
}

function maybeUnlockHerTurn() {
  if (progress.gift || progress.finale) {
    showButton(herTurnBtn);
  }
}

function setCountdown(diff) {
  const hours = Math.floor(diff / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  cdH.textContent = pad2(hours);
  cdM.textContent = pad2(mins);
  cdS.textContent = pad2(secs);
}

function celebrateBirthdayMoment() {
  if (momentCelebrated) return;
  momentCelebrated = true;
  countdownEl.hidden = true;
  candlesLit = true;
  updateCandleUi();
  cakeScene.classList.add("is-birthday");
  birthdayScreen.classList.add("is-lights-out");

  window.setTimeout(() => {
    switchToMidnightSong();
    momentTitle.textContent = "🎉 HAPPY BIRTHDAY EM PHƯƠNG IU ♡";
    momentSub.hidden = false;
    momentSub.textContent = "Hôm nay là ngày của em rồi.";
  }, 1100);

  window.setTimeout(() => {
    birthdayScreen.classList.remove("is-lights-out");
    celebrate(24);
    burstHearts();
  }, 3400);

  window.setTimeout(() => unlockMidnightGift(), 4600);
}

function showBirthdayDay() {
  countdownEl.hidden = true;
  cakeScene.classList.add("is-birthday");
  momentTitle.textContent = "Hôm nay là ngày của em rồi ♡";
  momentSub.hidden = true;
  unlockMidnightGift();
}

function birthdayTarget() {
  if (!CONFIG.previewMidnightGift) return CONFIG.birthdayMoment;
  if (!previewMoment) previewMoment = Date.now() + 8000;
  return previewMoment;
}

function tickCountdown() {
  const diff = birthdayTarget() - Date.now();
  if (diff <= 0) {
    window.clearInterval(countdownTimer);
    celebrateBirthdayMoment();
    return;
  }
  countdownEl.hidden = false;
  momentTitle.textContent = "Còn một chút nữa thôi... ♡";
  setCountdown(diff);
}

function startCountdown() {
  window.clearInterval(countdownTimer);
  const diff = birthdayTarget() - Date.now();
  if (diff <= 0) {
    showBirthdayDay();
    return;
  }
  tickCountdown();
  countdownTimer = window.setInterval(tickCountdown, 1000);
}

function unlockMidnightGift() {
  const gift = CONFIG.midnightGift;
  midnightBtn.textContent = gift.button;
  showButton(midnightBtn);
}

function openMidnightGift() {
  const gift = CONFIG.midnightGift;
  document.getElementById("midnightKicker").textContent = gift.kicker;
  document.getElementById("midnightTitle").textContent = gift.title;
  document.getElementById("midnightCaption").textContent = gift.caption;
  document.getElementById("midnightPhoto").src = CONFIG.imagePath;
  const copy = document.getElementById("midnightCopy");
  copy.innerHTML = "";
  gift.lines.forEach((line, index) => {
    const p = document.createElement("p");
    p.textContent = line;
    copy.appendChild(p);
    window.setTimeout(() => p.classList.add("is-in"), 180 + index * 280);
  });
  openOverlay(midnightOverlay);
  celebrate(10);
}

function closeMidnightGift() {
  closeOverlay(midnightOverlay);
}

function showHerStage(id) {
  document.querySelectorAll(".her-stage").forEach((stage) => {
    stage.hidden = stage.id !== id;
    if (stage.id === id) {
      stage.classList.remove("is-swap");
      void stage.offsetWidth;
      stage.classList.add("is-swap");
    }
  });
  const closeBtn = document.getElementById("closeHerBtn");
  if (closeBtn) closeBtn.hidden = id === "herFinal";
}

function renderQuestion() {
  const total = CONFIG.herQuestions.length;
  const current = CONFIG.herQuestions[herIndex];
  document.getElementById("herProgressLabel").textContent = `Câu ${herIndex + 1} / ${total}`;
  document.getElementById("herProgressBar").style.width = `${((herIndex + 1) / total) * 100}%`;
  document.getElementById("herAsk").textContent = current.ask;
  document.getElementById("herAnswer").value = herState.answers[herIndex] || "";
  showHerStage("herQuestion");
  window.setTimeout(() => document.getElementById("herAnswer").focus(), 250);
}

function commitAnswer(skipped) {
  const value = skipped ? "" : document.getElementById("herAnswer").value.trim();
  if (!skipped) herState.answers[herIndex] = value;
  else if (!herState.answers[herIndex]) herState.answers[herIndex] = "";
  saveHerState();
  herIndex += 1;
  if (herIndex >= CONFIG.herQuestions.length) {
    openFinalQuestion();
    return;
  }
  renderQuestion();
}

function openFinalQuestion() {
  showHerStage("herFinal");
  const ask = document.getElementById("herFinalAsk");
  const choices = document.getElementById("herChoices");
  const promise = document.getElementById("herPromise");
  ask.hidden = true;
  choices.hidden = true;
  promise.hidden = true;
  window.setTimeout(() => {
    ask.hidden = false;
    choices.hidden = false;
    celebrate(10);
  }, 1000);
}

function onFinalChoice(choice) {
  herState.finalChoice = choice;
  saveHerState();
  celebrate(16);
  burstHearts();
  document.getElementById("herChoices").hidden = true;
  document.getElementById("herPromise").hidden = false;
  window.setTimeout(showPhuongLetter, 1600);
}

function answerOrBlank(index) {
  return (herState.answers[index] || "").trim() || "(em chưa viết)";
}

function formatSentAt() {
  return new Date().toLocaleString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    weekday: "long",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function letterParams() {
  const { toEmail } = emailJsKeys();
  const params = {
    from_name: "Phương",
    to_name: "Anh",
    subject: "💌 Phương đã gửi cho anh một lá thư",
    finalAnswer: herState.finalChoice || "(em chưa viết)",
    sentAt: formatSentAt(),
  };
  if (toEmail) {
    params.to_email = toEmail;
    params.user_email = toEmail;
    params.email = toEmail;
  }
  CONFIG.herQuestions.forEach((question, index) => {
    params[question.key] = answerOrBlank(index);
  });
  params.message = letterText(params);
  return params;
}

function letterText(params = letterParams()) {
  const sections = CONFIG.herQuestions.map((question) => (
    `${question.mailLabel}:\n\n${params[question.key]}`
  ));
  return [
    "💌 LÁ THƯ CỦA PHƯƠNG",
    "",
    sections.join(`\n\n${LETTER_DIVIDER}\n\n`),
    "",
    LETTER_DIVIDER,
    "",
    `Câu trả lời cuối cùng:\n\n${params.finalAnswer}`,
    "",
    LETTER_DIVIDER,
    "",
    `Ngày gửi:\n${params.sentAt}`,
    "",
    "— Phương ♡",
  ].join("\n");
}

function emailJsKeys() {
  const env = (typeof window !== "undefined" && window.EMAILJS_CONFIG) || {};
  return {
    serviceId: String(env.serviceId || "").trim(),
    templateId: String(env.templateId || "").trim(),
    publicKey: String(env.publicKey || "").trim(),
    toEmail: String(env.toEmail || "").trim(),
  };
}

function initEmailJs() {
  const { publicKey } = emailJsKeys();
  if (!publicKey || emailjsReady || typeof emailjs === "undefined") return;
  emailjs.init({ publicKey });
  emailjsReady = true;
}

function setSendButtonState(state) {
  const button = document.getElementById("sendLetterBtn");
  const label = document.getElementById("sendLetterLabel");
  button.classList.remove("is-loading", "is-sent");
  button.disabled = state === "loading" || state === "sent";
  if (state === "loading") {
    button.classList.add("is-loading");
    label.textContent = "Đang gửi thư cho anh...";
  } else if (state === "sent") {
    button.classList.add("is-sent");
    label.textContent = "Đã gửi 💌";
  } else {
    label.textContent = "💌 Gửi thư cho anh ♡";
  }
}

function hideSendFeedback() {
  document.getElementById("sendStatus").hidden = true;
  document.getElementById("sendWait").hidden = true;
  document.getElementById("retrySendBtn").hidden = true;
  document.getElementById("resendBtn").hidden = true;
  document.getElementById("sendFx").hidden = true;
  document.getElementById("sendFx").classList.remove("is-on");
}

function showSendSuccessCopy() {
  const status = document.getElementById("sendStatus");
  status.hidden = false;
  status.classList.remove("is-error");
  status.classList.add("is-ok");
  document.getElementById("sendTitle").textContent = "Anh nhận được thư rồi nhé ♡";
  document.getElementById("sendSub").textContent = "Em gửi thành công rồi đó.";
  document.getElementById("sendWait").hidden = false;
  document.getElementById("retrySendBtn").hidden = true;
  document.getElementById("resendBtn").hidden = false;
  document.getElementById("psstBtn").hidden = false;
}

function describeSendError(error) {
  const text = String(error && (error.text || error.message) || "").toLowerCase();
  const status = Number(error && error.status) || 0;
  if (text.includes("recipient")) {
    return "Anh mở EmailJS → template → ô To Email, điền Gmail của anh (hoặc {{to_email}}) rồi Save.";
  }
  if (text.includes("service not found") || text.includes("service id")) {
    return "Service ID chưa đúng, hoặc Gmail trong EmailJS chưa Connect Account.";
  }
  if (text.includes("template")) {
    return "Template ID chưa đúng, hoặc template chưa được Save.";
  }
  if (text.includes("public key") || text.includes("user_id") || status === 401) {
    return "Public Key chưa đúng.";
  }
  if (status === 412 || text.includes("gmail")) {
    return "Gmail trong EmailJS cần Connect Account lại.";
  }
  if (status === 403) {
    return "EmailJS đang chặn domain này. Vào Account → Security, thêm localhost và github.io.";
  }
  return "Đừng lo, câu trả lời của em vẫn còn ở đây.";
}

function showSendErrorCopy(error) {
  const status = document.getElementById("sendStatus");
  status.hidden = false;
  status.classList.remove("is-ok");
  status.classList.add("is-error");
  document.getElementById("sendTitle").textContent = "Ôi... hình như lá thư chưa gửi được 🥺";
  document.getElementById("sendSub").textContent = describeSendError(error);
  document.getElementById("sendWait").hidden = true;
  document.getElementById("retrySendBtn").hidden = false;
  document.getElementById("resendBtn").hidden = true;
}

function sleep(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

async function playSendSuccessFx() {
  const fx = document.getElementById("sendFx");
  const icon = document.getElementById("sendFxIcon");
  fx.hidden = false;
  fx.classList.add("is-on");
  celebrate(14);
  burstHearts();
  for (const frame of ["💌", "✨", "❤️"]) {
    icon.textContent = frame;
    await sleep(420);
  }
}

function renderLetterStage() {
  const params = letterParams();
  document.getElementById("phuongLetter").textContent = letterText(params);
  hideSendFeedback();
  document.getElementById("psstBtn").hidden = !herState.sent;
  if (herState.sent) {
    setSendButtonState("sent");
    showSendSuccessCopy();
  } else {
    setSendButtonState("idle");
  }
  showHerStage("herLetterStage");
}

function showPhuongLetter() {
  renderLetterStage();
}

async function sendPhuongLetter() {
  if (letterSending) return;
  const { serviceId, templateId, publicKey } = emailJsKeys();
  hideSendFeedback();
  setSendButtonState("loading");
  letterSending = true;

  if (!serviceId || !templateId || !publicKey || typeof emailjs === "undefined") {
    letterSending = false;
    setSendButtonState("idle");
    showSendErrorCopy();
    return;
  }

  try {
    initEmailJs();
    await emailjs.send(serviceId, templateId, letterParams(), { publicKey });
    herState.sent = true;
    saveHerState();
    await playSendSuccessFx();
    setSendButtonState("sent");
    showSendSuccessCopy();
  } catch (error) {
    console.error("EmailJS send failed", error);
    setSendButtonState("idle");
    showSendErrorCopy(error);
  } finally {
    letterSending = false;
  }
}

function resetHerChapterUi() {
  herIndex = 0;
  herState = emptyHerState();
  saveHerState();
  letterSending = false;
  const answer = document.getElementById("herAnswer");
  if (answer) answer.value = "";
  document.getElementById("herFinalAsk").hidden = true;
  document.getElementById("herChoices").hidden = true;
  document.getElementById("herPromise").hidden = true;
  hideSendFeedback();
  setSendButtonState("idle");
  document.getElementById("psstBtn").hidden = true;
}

function openHerChapter() {
  resetHerChapterUi();
  openOverlay(herOverlay);
  showHerStage("herIntro");
}

function startHerCinematic() {
  closeOverlay(herOverlay);
  startCinematic(CONFIG.secretLines);
}

function setupHerChapter() {
  herTurnBtn.addEventListener("click", openHerChapter);
  document.getElementById("closeHerBtn").addEventListener("click", () => closeOverlay(herOverlay));
  document.getElementById("herStartBtn").addEventListener("click", () => {
    herIndex = 0;
    renderQuestion();
  });
  document.getElementById("herSkipBtn").addEventListener("click", () => commitAnswer(true));
  document.getElementById("herNextBtn").addEventListener("click", () => commitAnswer(false));
  document.getElementById("herChoices").addEventListener("click", (event) => {
    const button = event.target.closest("[data-choice]");
    if (button) onFinalChoice(button.dataset.choice);
  });
  document.getElementById("sendLetterBtn").addEventListener("click", sendPhuongLetter);
  document.getElementById("retrySendBtn").addEventListener("click", sendPhuongLetter);
  document.getElementById("resendBtn").addEventListener("click", sendPhuongLetter);
  document.getElementById("psstBtn").addEventListener("click", startHerCinematic);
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
  setupHerChapter();
  midnightBtn.textContent = CONFIG.midnightGift.button;
  midnightBtn.addEventListener("click", openMidnightGift);
  document.getElementById("closeMidnightBtn").addEventListener("click", closeMidnightGift);
  midnightOverlay.addEventListener("click", (event) => {
    if (event.target === midnightOverlay) closeMidnightGift();
  });

  memoriesOverlay.addEventListener("click", (event) => {
    if (event.target === memoriesOverlay) closeMemories();
  });
  letterOverlay.addEventListener("click", (event) => {
    if (event.target === letterOverlay) closeLetter();
  });
}

async function init() {
  document.getElementById("cakeMessage").innerHTML = CONFIG.cakeMessage;
  loadHerState();
  initEmailJs();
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
