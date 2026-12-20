import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://tom-dug.github.io/portfolio/",
    title: "Portfolio",
    description: "Tom Dugail's portfolio",
    author: "Tom Dugail",
    profile: "https://github.com/tom-dug",
    ogImage: "default-og.jpg",
    lang: "en",
    timezone: "Europe/Paris",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github",   url: "https://github.com/tom-dug" },
    { name: "linkedin", url: "https://www.linkedin.com/in/tom-dugail/" },
    { name: "mail",     url: "mailto:tom1dugail@gmail.com" },
  ],
  shareLinks: [
  ],
});