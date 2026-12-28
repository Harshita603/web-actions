const s = (slug, name, group, summary) => ({ slug, name, group, summary });
export const services = [
  s("seo", "Search Engine Optimization", "marketing", "Help people find you in unpaid search results."),
  s("ppc", "Pay Per Click", "marketing", "Run paid ads with a clear budget and measurable goals."),
  s("smo", "Social Media Optimization", "marketing", "Keep your social profiles clear, active and consistent."),
  s("orm", "Online Reputation Management", "marketing", "Understand and respond to what people say about your business."),
  s("web-development", "Web Development", "development", "Websites that load quickly and work on every screen."),
  s("app-development", "App Development", "development", "Mobile apps planned around what your users need to do."),
];
