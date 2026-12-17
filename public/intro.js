// Runs before the page paints: marks the first visit to Home so a white cover shows
// at once, instead of the garden flashing before the intro (src/components/CrowdIntro.tsx).
try {
  if (
    location.pathname === document.currentScript.dataset.home &&
    !localStorage.getItem('intro-seen') &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches
  )
    document.documentElement.classList.add('intro-pending')
} catch {
  // Storage blocked: skip the intro rather than show it on every visit.
}
