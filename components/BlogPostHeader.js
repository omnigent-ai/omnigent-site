import { getBlogPost, getReadingMinutes } from "@/lib/blog";
import { getAuthorProfile } from "@/lib/authors";
import { blogPosting } from "@/lib/structured-data";
import JsonLd from "./JsonLd";
import { BlueskyIcon, GitHubIcon, LinkedInIcon, XIcon } from "./icons";

const PROFILE_LINKS = [
  { key: "github", label: "GitHub", Icon: GitHubIcon },
  { key: "linkedin", label: "LinkedIn", Icon: LinkedInIcon },
  { key: "x", label: "X", Icon: XIcon },
  { key: "bluesky", label: "Bluesky", Icon: BlueskyIcon },
];

function AuthorLinks({ author, links }) {
  const present = PROFILE_LINKS.filter(({ key }) => links?.[key]);
  if (present.length === 0) return null;
  return (
    <span className="blog-post-author-links">
      {present.map(({ key, label, Icon }) => (
        <a
          key={key}
          href={links[key]}
          aria-label={`${author} on ${label}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon size={16} />
        </a>
      ))}
    </span>
  );
}

// Header rendered at the top of every blog post: title, then a byline row with
// the author avatar, author name, publish date, and estimated reading time.
// A post renders it with just its slug — <BlogPostHeader slug="my-post" /> —
// and everything else is read from the post's own `meta` + body at build time,
// so the automation-generated posts get a consistent header for free.
//
// Auto-generated posts use `author: "omnigent"`; for that byline the avatar is
// the square Omnigent mark. Known human authors use their profile image and
// link, while other human author names fall back to a monogram tile. Authors
// with a title or profile links in lib/authors.js show them under the name.

function formatDate(date) {
  if (!date) return null;
  const d = new Date(`${date}T00:00:00Z`);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

function Avatar({ author, avatar }) {
  const isOmnigent = !author || author.toLowerCase() === "omnigent";
  if (isOmnigent) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src="/images/favicon.svg"
        alt=""
        className="blog-post-avatar"
        width={36}
        height={36}
      />
    );
  }
  if (avatar) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={avatar}
        alt=""
        className="blog-post-avatar"
        width={36}
        height={36}
      />
    );
  }
  const initial = author.trim().charAt(0).toUpperCase();
  return (
    <span
      className="blog-post-avatar blog-post-avatar-monogram"
      aria-hidden="true"
    >
      {initial}
    </span>
  );
}

export default function BlogPostHeader({ slug }) {
  const { title, date, category, author, description, heroArt } =
    getBlogPost(slug);
  const displayAuthor = author || "omnigent";
  const authorProfile = getAuthorProfile(author);
  const minutes = getReadingMinutes(slug);
  const formattedDate = formatDate(date);

  return (
    <header className="blog-post-header">
      <JsonLd
        data={blogPosting({
          slug,
          title,
          description,
          date,
          author,
          authorProfile,
          heroArt,
        })}
      />
      {category ? <span className="blog-card-cat">{category}</span> : null}
      <h1>{title}</h1>
      <div
        className={
          authorProfile?.title
            ? "blog-post-byline blog-post-byline-profile"
            : "blog-post-byline"
        }
      >
        <Avatar author={author} avatar={authorProfile?.avatar} />
        <div className="blog-post-byline-text">
          {authorProfile?.href ? (
            <a
              href={authorProfile.href}
              className="blog-post-author blog-post-author-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              {displayAuthor}
            </a>
          ) : (
            <span className="blog-post-author">{displayAuthor}</span>
          )}
          {authorProfile?.title ? (
            <span className="blog-post-author-title">
              {authorProfile.title}
            </span>
          ) : null}
          <AuthorLinks author={displayAuthor} links={authorProfile?.links} />
          <span className="blog-post-meta">
            {formattedDate ? <span>{formattedDate}</span> : null}
            {formattedDate ? <span aria-hidden="true">·</span> : null}
            <span>{minutes} min read</span>
          </span>
        </div>
      </div>
    </header>
  );
}
