// Optional per author: `title` shows under the name, and `links` (github,
// linkedin, x, bluesky) show as icon links in the byline and as JSON-LD `sameAs`.
const AUTHORS = {
  "daniel liden": {
    avatar: "/images/authors/daniel-liden.jpg",
    href: "https://www.linkedin.com/in/danielliden/",
  },
  "yuan tang": {
    avatar: "https://github.com/terrytangyuan.png",
    href: "https://github.com/terrytangyuan",
    title: "Maintainer, Omnigent; Co-Founder, TensorScale",
    links: {
      github: "https://github.com/terrytangyuan",
      linkedin: "https://www.linkedin.com/in/terrytangyuan",
      x: "https://x.com/TerryTangYuan",
      bluesky: "https://bsky.app/profile/terrytangyuan.xyz",
    },
  },
};

export function getAuthorProfile(author) {
  if (!author) return null;
  return AUTHORS[author.trim().toLowerCase()] || null;
}
