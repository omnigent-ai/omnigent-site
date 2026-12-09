import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import VariantSwitcher from "@/components/ecosystem/VariantSwitcher";
import SpotlightIndex from "@/components/ecosystem/SpotlightIndex";
import { pageMeta } from "@/lib/og";

export const metadata = pageMeta(
  "Ecosystem",
  "The coding agents, model providers, sandboxes, tools, and platforms that work with Omnigent, with the exact config value that turns each one on.",
  {
    eyebrow: "Ecosystem",
    path: "/ecosystem",
  },
);

// Defaults to variant B. The draft switcher links to A and C under
// /ecosystem/v1 and /ecosystem/v3 while the direction is still being compared.
export default function EcosystemPage() {
  return (
    <>
      <Nav />
      <main>
        <VariantSwitcher current="v2" />
        <SpotlightIndex />
      </main>
      <Footer />
    </>
  );
}
