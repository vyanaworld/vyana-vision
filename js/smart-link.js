(() => {
  "use strict";

  const config = window.VYANA_SMART_LINK || {};

  const PLATFORM_LABELS = {
    spotify: "Spotify",
    appleMusic: "Apple Music",
    youtubeMusic: "YouTube Music",
    amazonMusic: "Amazon Music",
    tidal: "Tidal"
  };

  const SOCIAL_LINKS = [
    { label: "Instagram", url: "https://www.instagram.com/vyanaworld/" },
    { label: "Facebook", url: "" },
    { label: "TikTok", url: "https://www.tiktok.com/@vyanaworld" },
    { label: "YouTube", url: "https://www.youtube.com/@vyanavision" },
    { label: "Website", url: "https://vyana.vision/" }
  ];

  const isUrl = (value) =>
    typeof value === "string" &&
    /^(https?:\/\/|\.\.\/|\.\/|\/)/.test(value.trim());

  const escapeHtml = (value = "") =>
    String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

  const externalAttrs = (url) =>
    /^https?:\/\//.test(url)
      ? ' target="_blank" rel="noopener noreferrer"'
      : "";

  const renderLinks = (items, extraClass = "") =>
    items
      .filter((item) => item && isUrl(item.url))
      .map(
        (item) => `
          <a
            class="smart-link-button ${extraClass}"
            href="${escapeHtml(item.url.trim())}"
            ${externalAttrs(item.url.trim())}
          >
            <span>${escapeHtml(item.label)}</span>
          </a>
        `
      )
      .join("");

  const title = config.title || "VYANA VISION";
  const subtitle =
    config.subtitle || "A cinematic music story by VYANA VISION.";
  const slug = config.slug || "";
  const cover = isUrl(config.cover) ? config.cover.trim() : "";

  document.title = `${title} — VYANA VISION`;

  const descriptionMeta = document.querySelector('meta[name="description"]');
  if (descriptionMeta) {
    descriptionMeta.setAttribute(
      "content",
      `${title}. ${subtitle} Music • Emotion • Vision.`
    );
  }

  if (slug) {
    document.documentElement.dataset.smartLinkSlug = slug;
  }

  const platformUrls = config.platformUrls || {};
  const listenItems = Object.entries(PLATFORM_LABELS).map(([key, label]) => ({
    label,
    url: platformUrls[key] || ""
  }));

  const videoItems = Array.isArray(config.videoLinks)
    ? config.videoLinks.map((item) => ({
        label: item?.label || "",
        url: item?.url || ""
      }))
    : [];

  const listenMarkup = renderLinks(listenItems);
  const watchMarkup = renderLinks(videoItems);
  const socialMarkup = SOCIAL_LINKS.filter((item) => isUrl(item.url))
    .map(
      (item) => `
        <a
          href="${escapeHtml(item.url)}"
          ${externalAttrs(item.url)}
        >${escapeHtml(item.label)}</a>
      `
    )
    .join("");

  const coverMarkup = cover
    ? `
      <img
        class="smart-cover"
        src="${escapeHtml(cover)}"
        alt="Cover — ${escapeHtml(title)}"
      >
    `
    : `
      <div class="smart-cover-fallback" role="img" aria-label="Cover placeholder — ${escapeHtml(title)}">
        <div class="smart-cover-fallback-mark" aria-hidden="true">V</div>
        <div class="smart-cover-fallback-title">${escapeHtml(title)}</div>
      </div>
    `;

  const app = document.getElementById("smart-link-app");
  if (!app) return;

  app.innerHTML = `
    <main class="smart-link-shell">
      <a class="smart-brand" href="../" aria-label="VYANA VISION — Home">
        <span class="smart-brand-mark" aria-hidden="true">V</span>
        <span>VYANA VISION</span>
      </a>

      <section class="smart-hero" aria-labelledby="smart-title">
        <p class="smart-eyebrow">MUSIC • EMOTION • VISION</p>
        <h1 class="smart-title" id="smart-title">${escapeHtml(title)}</h1>
        <p class="smart-subtitle">${escapeHtml(subtitle)}</p>
      </section>

      <div class="smart-cover-wrap">
        ${coverMarkup}
      </div>

      ${listenMarkup
        ? `
          <section class="smart-section" aria-labelledby="smart-listen-title">
            <p class="smart-section-label" id="smart-listen-title">LISTEN</p>
            <div class="smart-link-grid">
              ${listenMarkup}
            </div>
          </section>
        `
        : ""}

      ${watchMarkup
        ? `
          <section class="smart-section" aria-labelledby="smart-watch-title">
            <p class="smart-section-label" id="smart-watch-title">WATCH</p>
            <div class="smart-link-grid smart-watch-grid">
              ${watchMarkup}
            </div>
          </section>
        `
        : ""}

      ${!listenMarkup && !watchMarkup
        ? `
          <p class="smart-empty-note">
            Official listening and video links will appear here as soon as they are confirmed.
          </p>
        `
        : ""}

      <footer class="smart-footer">
        <p class="smart-footer-motto">Music • Emotion • Vision</p>
        <nav class="smart-socials" aria-label="VYANA VISION social links">
          ${socialMarkup}
        </nav>
        <p class="smart-copyright">© 2026 VYANA VISION. All rights reserved.</p>
      </footer>
    </main>
  `;
})();
