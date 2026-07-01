const series = [
  ["القراءة والتعليق على التفسير المحرر", "القرآن والتفسير", "quran", "قراءة متتابعة تربط الطالب بمعاني الآيات."],
  ["قراءة وتعليق على تفسير الطبري", "القرآن والتفسير", "quran", "مدخل طويل النفس إلى تفسير الإمام ابن جرير."],
  ["الحياة مع القرآن", "القرآن والتفسير", "quran faith", "معان إيمانية وعملية من القرآن."],
  ["الماهر بالقرآن", "القرآن والتفسير", "quran", "عناية بالقراءة والارتباط بالكتاب."],
  ["معهد دراسة السنن والآثار", "السنة والحديث", "hadith", "مسار لدراسة علوم السنة والكتب الجامعة."],
  ["شرح منظومة لغة المحدث", "السنة والحديث", "hadith", "مداخل اصطلاحية ومنهجية لطالب الحديث."],
  ["شرح مقدمة صحيح مسلم", "السنة والحديث", "hadith", "تعليق على أصول نافعة في الرواية والمنهج."],
  ["دراسة تراث الأئمة المحققين", "طالب العلم", "student", "تدريب على قراءة كلام الأئمة وفهم طرائقهم."],
  ["بناء طالب العلم", "طالب العلم", "student", "منهجية الطلب، الدراسة الذاتية، ورفع الكفاءة."],
  ["مفاتيح النجاح من هدي رسول الله ﷺ", "الإيمان والتزكية", "faith", "معان عملية من الهدي النبوي."],
  ["المؤمن القوي", "الإيمان والتزكية", "faith youth", "إصلاح النفس وبناء القوة الإيمانية."],
  ["الإسلام علم وعمل", "الإيمان والتزكية", "faith student", "ربط المعرفة بالعمل والعبادة."],
  ["بناء الأسرة المسلمة", "الأسرة والأبناء", "family", "أصول تربوية للأسرة والبيت."],
  ["بيت أبناء الإسلام", "الأسرة والأبناء", "family", "مشروع تربوي للأبناء والآباء."],
  ["صبغة الله", "الأسرة والأبناء", "family youth", "مسار تعليمي وتربوي للناشئة."],
  ["تأهيل المصلحات", "الأسرة والأبناء", "family", "برنامج علمي تربوي للدعوة والإصلاح."]
];

const youtubeChannel = "https://www.youtube.com/@Husseinmekky1981";

const cursor = document.querySelector(".cursor-glow");
const progress = document.querySelector(".scroll-progress");
const pathLine = document.querySelector(".path-line span");
const seriesGrid = document.querySelector(".series-grid");
const filterButtons = document.querySelectorAll(".filters button");
const railLinks = document.querySelectorAll(".icon-rail a");
const sections = [...document.querySelectorAll("main section[id]")];
const mediaCarousel = document.querySelector(".media-carousel");
let mediaSlides = [...document.querySelectorAll(".media-slide")];
const telegramPostsEl = document.querySelector(".telegram-posts");
const themeToggle = document.querySelector(".theme-toggle");
const videoModal = document.querySelector(".video-modal");
const videoModalFrame = document.querySelector(".video-modal iframe");

function renderSeries(filter = "all") {
  const visible = filter === "all" ? series : series.filter((item) => item[2].split(" ").includes(filter));
  seriesGrid.innerHTML = visible.map(([title, category, , benefit]) => `
    <article class="series-card reveal visible scroll-fx fx-zoom">
      <p class="eyebrow">${category}</p>
      <h3>${title}</h3>
      <p>${benefit}</p>
      <div class="series-actions">
        <a href="${youtubeChannel}/search?query=${encodeURIComponent(title)}" target="_blank" rel="noopener">يوتيوب</a>
        <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(`حسين عبد الرازق ${title}`)}" target="_blank" rel="noopener">بحث عام</a>
        <a href="https://archive.org/search?query=${encodeURIComponent(`حسين عبد الرازق ${title}`)}" target="_blank" rel="noopener">ملفات</a>
        <span>يضاف لاحقًا</span>
      </div>
    </article>
  `).join("");
}

renderSeries();

function attachThumbnailFallbacks(scope = document) {
  scope.querySelectorAll(".media-slide img[data-fallback]").forEach((img) => {
    img.addEventListener("error", () => {
      if (img.src !== img.dataset.fallback) img.src = img.dataset.fallback;
    });
    img.addEventListener("load", () => {
      if (img.naturalWidth && img.naturalWidth < 400 && img.src !== img.dataset.fallback) {
        img.src = img.dataset.fallback;
      }
    });
  });
}

attachThumbnailFallbacks();

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderSeries(button.dataset.filter);
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll(".reveal").forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index % 6, 5) * 65}ms`;
  revealObserver.observe(item);
});

function registerNewReveals(scope = document) {
  scope.querySelectorAll(".reveal:not(.visible)").forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index % 6, 5) * 65}ms`;
    revealObserver.observe(item);
  });
}

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.count);
    const decimal = el.dataset.decimal === "true";
    let start = null;

    function tick(timestamp) {
      start ??= timestamp;
      const progressValue = Math.min((timestamp - start) / 1450, 1);
      const eased = 1 - Math.pow(1 - progressValue, 3);
      const value = target * eased;
      el.textContent = decimal ? value.toFixed(1) : Math.round(value).toLocaleString("en-US");
      if (progressValue < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
    countObserver.unobserve(el);
  });
}, { threshold: 0.5 });

document.querySelectorAll("[data-count]").forEach((el) => countObserver.observe(el));

document.querySelectorAll(".care-item").forEach((item) => {
  item.addEventListener("mouseenter", () => {
    document.querySelectorAll(".care-item").forEach((other) => other.classList.remove("active"));
    item.classList.add("active");
  });
  item.addEventListener("focus", () => {
    document.querySelectorAll(".care-item").forEach((other) => other.classList.remove("active"));
    item.classList.add("active");
  });
});

document.querySelectorAll(".tilt-card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateY(${x * -10}deg) rotateX(${y * 10}deg) translateZ(8px)`;
  });
  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});

document.querySelectorAll(".magnetic").forEach((item) => {
  item.addEventListener("pointermove", (event) => {
    const rect = item.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.18;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.18;
    item.style.transform = `translate(${x}px, ${y}px)`;
  });
  item.addEventListener("pointerleave", () => {
    item.style.transform = "";
  });
});

function updateMediaCenter() {
  if (!mediaCarousel || !mediaSlides.length) return;
  const carouselRect = mediaCarousel.getBoundingClientRect();
  const center = carouselRect.left + carouselRect.width / 2;
  let active = mediaSlides[0];
  let nearest = Infinity;

  mediaSlides.forEach((slide) => {
    const rect = slide.getBoundingClientRect();
    const slideCenter = rect.left + rect.width / 2;
    const distance = Math.abs(slideCenter - center);
    const progress = Math.min(distance / (carouselRect.width * 0.62), 1);
    const scale = 1 - progress * 0.24;
    const opacity = 1 - progress * 0.58;
    slide.style.setProperty("--media-scale", scale.toFixed(3));
    slide.style.setProperty("--media-opacity", opacity.toFixed(3));
    slide.style.setProperty("--media-bright", (0.95 - progress * 0.28).toFixed(3));
    if (distance < nearest) {
      nearest = distance;
      active = slide;
    }
  });

  mediaSlides.forEach((slide) => slide.classList.toggle("active", slide === active));
}

function scrollMedia(direction) {
  if (!mediaCarousel || !mediaSlides.length) return;
  const currentIndex = Math.max(0, mediaSlides.findIndex((slide) => slide.classList.contains("active")));
  const nextIndex = Math.min(mediaSlides.length - 1, Math.max(0, currentIndex + direction));
  centerMediaSlide(nextIndex, "smooth");
}

function centerMediaSlide(index = 0, behavior = "auto") {
  if (!mediaCarousel || !mediaSlides[index]) return;
  const slide = mediaSlides[index];
  const left = slide.offsetLeft - (mediaCarousel.clientWidth - slide.offsetWidth) / 2;
  mediaCarousel.scrollTo({ left, behavior });
}

mediaCarousel?.addEventListener("scroll", () => requestAnimationFrame(updateMediaCenter), { passive: true });
mediaCarousel?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-open-video]");
  if (button) openVideo(button.dataset.openVideo);
});
document.querySelector(".media-nav.prev")?.addEventListener("click", () => scrollMedia(-1));
document.querySelector(".media-nav.next")?.addEventListener("click", () => scrollMedia(1));
updateMediaCenter();

function bindVideoButtons(scope = document) {
  scope.querySelectorAll("[data-open-video]").forEach((button) => {
    button.addEventListener("click", () => openVideo(button.dataset.openVideo));
  });
}

function openVideo(videoId) {
  if (!videoId || !videoModal || !videoModalFrame) return;
  videoModalFrame.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
  videoModal.hidden = false;
  document.body.classList.add("modal-open");
}

function closeVideo() {
  if (!videoModal || !videoModalFrame) return;
  videoModal.hidden = true;
  videoModalFrame.src = "";
  document.body.classList.remove("modal-open");
}

document.querySelectorAll("[data-close-video]").forEach((item) => item.addEventListener("click", closeVideo));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeVideo();
});

async function loadYoutubeVideos() {
  if (!mediaCarousel) return;
  try {
    const response = await fetch("data/youtube-videos.json", { cache: "no-store" });
    if (!response.ok) throw new Error("YouTube JSON unavailable");
    const data = await response.json();
    const videos = Array.isArray(data.videos) ? data.videos : [];
    if (!videos.length) throw new Error("No videos");

    mediaCarousel.innerHTML = videos.slice(0, 10).map((video, index) => `
      <article class="media-slide ${index === 0 ? "active" : ""}" data-video="${video.id}">
        <div class="media-thumb">
          <img src="${video.thumbnail}" data-fallback="${video.fallbackThumbnail}" alt="${escapeHtml(video.title)}" loading="lazy" />
          <span class="media-play-dot">▶</span>
        </div>
        <div class="media-body">
          <span>${formatVideoDate(video.published)}</span>
          <h3>${escapeHtml(video.title)}</h3>
          <div class="media-actions">
            <button type="button" data-open-video="${video.id}">مشاهدة هنا</button>
            <a href="${video.link}" target="_blank" rel="noopener">يوتيوب</a>
          </div>
        </div>
      </article>
    `).join("");
    mediaSlides = [...document.querySelectorAll(".media-slide")];
    attachThumbnailFallbacks(mediaCarousel);
    requestAnimationFrame(() => {
      centerMediaSlide(0);
      updateMediaCenter();
    });
  } catch {
    mediaCarousel.innerHTML = `
      <article class="media-loading">
        تعذر تحميل أحدث المقاطع الآن. افتح القناة الرسمية من الرابط بالأسفل.
      </article>
    `;
    mediaSlides = [];
  }
}

function formatVideoDate(value) {
  if (!value) return "من القناة الرسمية";
  try {
    return new Intl.DateTimeFormat("ar", { dateStyle: "medium" }).format(new Date(value));
  } catch {
    return "من القناة الرسمية";
  }
}

loadYoutubeVideos();

const savedTheme = localStorage.getItem("site-theme");
if (savedTheme === "light") {
  document.body.classList.add("theme-light");
  if (themeToggle) themeToggle.textContent = "☀";
}

themeToggle?.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("theme-light");
  localStorage.setItem("site-theme", isLight ? "light" : "dark");
  themeToggle.textContent = isLight ? "☀" : "☾";
});

async function loadTelegramPosts() {
  if (!telegramPostsEl) return;
  try {
    const response = await fetch("data/telegram-posts.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Telegram JSON unavailable");
    const data = await response.json();
    telegramPostsEl.innerHTML = data.posts.slice(0, 4).map((post) => `
      <a class="telegram-post" href="${post.url}" target="_blank" rel="noopener">
        <p>${escapeHtml(post.text)}</p>
        <span>منشور ${post.id}</span>
      </a>
    `).join("");
  } catch {
    telegramPostsEl.innerHTML = `
      <a class="telegram-post" href="https://t.me/HusseinAhmed1983" target="_blank" rel="noopener">
        <p>تعذر تحميل آخر المنشورات داخل المتصفح الآن. افتح القناة لمتابعة الجديد مباشرة.</p>
        <span>Telegram</span>
      </a>
    `;
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[char]);
}

loadTelegramPosts();

function updateScrollState() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? window.scrollY / max : 0;
  progress.style.transform = `scaleX(${ratio})`;

  const pathway = document.querySelector(".path-shell");
  if (pathway && pathLine) {
    const rect = pathway.getBoundingClientRect();
    const view = window.innerHeight;
    const pct = Math.min(Math.max((view * 0.72 - rect.top) / (rect.height + view * 0.12), 0), 1);
    pathLine.style.setProperty("--path-progress", `${pct * 100}%`);
  }

  const current = sections
    .filter((section) => section.getBoundingClientRect().top < window.innerHeight * 0.42)
    .pop();
  if (current) {
    railLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current.id}`);
    });
  }

  document.querySelectorAll(".scroll-fx").forEach((el) => {
    const rect = el.getBoundingClientRect();
    const center = rect.top + rect.height / 2;
    const distance = (center - window.innerHeight / 2) / window.innerHeight;
    const clamped = Math.max(-1, Math.min(1, distance));
    const nearness = 1 - Math.min(1, Math.abs(clamped) * 1.55);
    const direction = el.classList.contains("fx-left") ? -1 : el.classList.contains("fx-right") ? 1 : 0;
    const shift = Math.round(direction * clamped * 86);
    const y = Math.round(clamped * -18);
    const scale = (0.94 + nearness * 0.075).toFixed(3);
    el.style.setProperty("--fx-x", `${shift}px`);
    el.style.setProperty("--fx-y", `${y}px`);
    el.style.setProperty("--fx-scale", el.classList.contains("fx-zoom") ? scale : (0.975 + nearness * 0.025).toFixed(3));
    el.style.setProperty("--fx-bright", (0.72 + nearness * 0.28).toFixed(2));
  });

  updateMediaCenter();
}

window.addEventListener("scroll", updateScrollState, { passive: true });
window.addEventListener("resize", updateScrollState);
updateScrollState();

window.addEventListener("pointermove", (event) => {
  if (!cursor) return;
  cursor.style.opacity = "1";
  cursor.style.left = `${event.clientX}px`;
  cursor.style.top = `${event.clientY}px`;
});

document.addEventListener("pointerleave", () => {
  if (cursor) cursor.style.opacity = "0";
});
