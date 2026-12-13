import '@testing-library/jest-dom'

// jsdom has no IntersectionObserver or matchMedia; framer-motion's whileInView
// and useReducedMotion need them. Minimal stand-ins for component tests.
if (typeof window !== 'undefined') {
  if (!('IntersectionObserver' in window)) {
    class IntersectionObserverStub {
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() { return [] }
    }
    window.IntersectionObserver = IntersectionObserverStub
    global.IntersectionObserver = IntersectionObserverStub
  }
  if (!window.matchMedia) {
    window.matchMedia = (query) => ({
      matches: false, media: query, onchange: null,
      addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent() { return false },
    })
  }
}
