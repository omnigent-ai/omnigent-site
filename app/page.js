import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import InstallTerminal from "@/components/InstallTerminal";
import CtaButtons from "@/components/CtaButtons";
import PillarsTabs from "@/components/PillarsTabs";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import IntegrationsGrid from "@/components/IntegrationsGrid";
import UsersStrip from "@/components/UsersStrip";
import { DiscordIcon, CalendarIcon } from "@/components/icons";
import { DISCORD_URL, EVENTS_URL } from "@/components/links";
import { productionSiteUrl } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { getReleases } from "@/lib/releases";
import { softwareApplication } from "@/lib/structured-data";

// Title, description, and social cards come from the root layout. Only the
// canonical is set here: a canonical in the root layout would be inherited by
// every page that doesn't set its own, pointing them all at the homepage.
export const metadata = {
  alternates: { canonical: `${productionSiteUrl}/` },
};

export default function Home() {
  const latestRelease = getReleases()[0];
  return (
    <>
      <JsonLd data={softwareApplication({ version: latestRelease?.version })} />
      <Nav />

      <main>
        {/* Hero */}
        <section className="hero wrap">
          <h1 className="hero-logo">
            <span className="visually-hidden">
              Omnigent: a meta-harness for AI agents
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="theme-light-only"
              src="/images/hero-logo.svg"
              alt=""
              width={366}
              height={118}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="theme-dark-only"
              src="/images/hero-logo-dark.svg"
              alt=""
              width={366}
              height={118}
            />
          </h1>
          <p className="lede">
            A common layer over Claude Code, Codex, Pi, and the agents you write
            yourself: swap or combine harnesses without rewriting, keep them in
            check with policies and sandboxing, and collaborate in real time on
            the same live session, from any device.
          </p>
          <InstallTerminal />
          <CtaButtons />
          <UsersStrip />
        </section>

        <section className="hero-demo" aria-label="Product demo">
          <div className="wrap-wide">
            <YouTubeEmbed
              id="Gh7wD2u1LDI"
              title="Omnigent demo"
              poster="/images/hero-demo.webp"
            />
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <h2>Features</h2>
            <ul className="features">
              <li>
                <strong>
                  <Link href="/docs/use/builtin-agents">Polly &amp; Debby</Link>
                  :
                </strong>{" "}
                built-in multi-AI agents (a coding orchestrator and a model
                debate). Build your own in YAML.
              </li>
              <li>
                <strong>
                  <Link href="/docs/policies/overview">
                    Contextual Policies
                  </Link>
                  :
                </strong>{" "}
                stateful spend caps, model routing, and risk-based escalation.
              </li>
              <li>
                <strong>
                  <Link href="/docs/omnibox">Secure Sandboxes</Link>:
                </strong>{" "}
                run any agent in a local OS sandbox or a remote cloud sandbox.
                On Linux and macOS, restrict filesystem and network access and
                broker credentials without exposing them to the agent.
              </li>
            </ul>
          </div>
        </section>

        {/* Three pillars — wider layout than the rest of the page */}
        <section className="section section-pillars">
          <div className="wrap-wide">
            <h2>What Omnigent gives you</h2>
            <PillarsTabs />
          </div>
        </section>

        <section className="section section-no-top">
          <div className="wrap-wide">
            <hr />

            <h2>Architecture</h2>
            <p className="arch-outro">
              A runner wraps any agent in a uniform session that can run in a
              local OS sandbox or a remote cloud sandbox. A server adds policies
              and shared history, and exposes every session over the terminal,
              the web, a native app, mobile, and a REST API.
            </p>
            <figure className="section-graphic">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/architecture.svg"
                alt="Omnigent architecture: CLI agents and custom agents run through a runner (on your machine, Modal, or Daytona), then a server that adds policies and history, reachable from a terminal, the web, native and mobile apps, and a REST API."
                width={1541}
                height={700}
              />
            </figure>
          </div>
        </section>

        <section className="section section-no-top" id="integrations">
          <div className="wrap-wide">
            <hr />

            <h2>Works with your agents, models, and sandboxes</h2>
            <p className="arch-outro">
              Run the coding agents you already use on any model provider, in a
              local or cloud sandbox, with the tools your team relies on.
            </p>
            <IntegrationsGrid />
          </div>
        </section>

        <div className="wrap">
          <hr />

          {/* Build with us */}
          <section className="section center">
            <p
              className="muted"
              style={{ maxWidth: "38rem", margin: "0 auto 1.8rem" }}
            >
              Omnigent is open source and built in the open. Try it and give us
              feedback on Discord.
            </p>
            <div className="hero-cta">
              <a
                href={DISCORD_URL}
                className="btn"
                target="_blank"
                rel="noreferrer"
              >
                <DiscordIcon /> Join the Discord
              </a>
              <a
                href={EVENTS_URL}
                className="btn"
                target="_blank"
                rel="noreferrer"
              >
                <CalendarIcon size={16} /> Events
              </a>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
