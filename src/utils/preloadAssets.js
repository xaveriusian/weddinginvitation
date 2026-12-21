// Only physically verified images present in public/images/
export const APP_IMAGE_ASSETS = [
  '/images/hero-arch.jpg',
  '/images/groom.jpg',
  '/images/bride.jpg',
  '/images/gallery-1.jpg',
  '/images/gallery-2.jpg',
  '/images/gallery-3.jpg',
  '/images/gallery-4.jpg',
  '/images/gallery-5.jpg',
  '/images/gallery-6.jpg',
];

const MIN_SHOWCASE_MS = 4500;
const VIDEO_GRACE_MS = 1500;
const PRELOADED_CACHE = [];

function preloadAndDecodeImage(url) {
  return new Promise((resolve) => {
    const img = new Image();
    PRELOADED_CACHE.push(img);
    img.decoding = 'sync';

    img.onload = async () => {
      try {
        if (typeof img.decode === 'function') {
          await img.decode();
        }
      } catch {
        // Ignore decode errors on unsupported codecs
      }
      resolve();
    };

    img.onerror = () => resolve();
    img.src = url;
  });
}

function waitForFonts() {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    return document.fonts.ready.catch(() => {});
  }
  return Promise.resolve();
}

function waitForWindowLoad() {
  if (typeof document === 'undefined' || document.readyState === 'complete') {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    window.addEventListener('load', () => resolve(), { once: true });
  });
}

function waitForVideo(videoEl) {
  if (!videoEl) return Promise.resolve();
  if (videoEl.readyState >= 1) return Promise.resolve();

  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      videoEl.removeEventListener('loadedmetadata', finish);
      videoEl.removeEventListener('error', finish);
      clearTimeout(graceTimer);
      resolve();
    };

    // Mobile-safe 1.5s grace timer so cellular/iOS throttling never hangs
    const graceTimer = setTimeout(finish, VIDEO_GRACE_MS);
    videoEl.addEventListener('loadedmetadata', finish, { once: true });
    videoEl.addEventListener('error', finish, { once: true });
  });
}

/**
 * Downloads and fully GPU-decodes (img.decode()) every existing image asset,
 * fonts, document load, and video metadata before hitting 100%, while honoring
 * a 4.5s minimum showcase duration.
 */
export function preloadAllAssets({ videoEl, onProgress } = {}) {
  return new Promise((resolve) => {
    let finished = false;
    const startTime = Date.now();

    const tasks = [
      ...APP_IMAGE_ASSETS.map((url) => preloadAndDecodeImage(url)),
      waitForFonts(),
      waitForWindowLoad(),
      waitForVideo(videoEl),
    ];

    const total = tasks.length;
    let completed = 0;

    const report = () => {
      completed += 1;
      const pct = Math.min(99, Math.round((completed / total) * 100));
      onProgress?.(pct);
    };

    const completeAll = () => {
      if (finished) return;
      finished = true;
      onProgress?.(100);
      setTimeout(resolve, 300);
    };

    Promise.allSettled(tasks.map((p) => p.finally(report))).then(() => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, MIN_SHOWCASE_MS - elapsed);
      setTimeout(completeAll, remaining);
    });
  });
}
