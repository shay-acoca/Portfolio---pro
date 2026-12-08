// Projects hosted on a free Render web service sleep after 15 minutes without
// traffic and take 30-60 s to start again. The portfolio opens them through
// /launch/<slug>: a waiting screen that wakes the server, then redirects.
// `probe` is a small static image of the target: it only loads once the app
// itself answers (while asleep, Render returns its own HTML page instead).
export interface LaunchTarget {
  name: string
  url: string
  probe: string
}

export const launchTargets: Record<string, LaunchTarget> = {
  fitwell: {
    name: "FitWell",
    url: "https://app-fitwell.onrender.com",
    probe: "https://app-fitwell.onrender.com/static/products/zenmat.svg",
  },
  elysium: {
    name: "ELYSIUM",
    url: "https://elysium-luxury-estate.onrender.com",
    probe: "https://elysium-luxury-estate.onrender.com/scenes/elysium-hero-640.webp",
  },
  bodyinstitut: {
    name: "Body Institut",
    url: "https://bodyinstitut.onrender.com",
    probe: "https://bodyinstitut.onrender.com/images/photo-1.jpg",
  },
}
