// Runs before the page paints: when the site is opened on Home, puts up a white cover
// at once, instead of the garden flashing before the intro (src/components/CrowdIntro.tsx).
if (location.pathname === document.currentScript.dataset.home && !matchMedia('(prefers-reduced-motion: reduce)').matches)
  document.documentElement.classList.add('intro-pending')
