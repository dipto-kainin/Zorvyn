export function getCssVar(name, fallback = '') {
  if (typeof window === 'undefined') return fallback;

  const bodyValue = getComputedStyle(document.body).getPropertyValue(name).trim();
  if (bodyValue) return bodyValue;

  const rootValue = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return rootValue || fallback;
}
