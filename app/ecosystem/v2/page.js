import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import VariantSwitcher from "@/components/ecosystem/VariantSwitcher";
import SpotlightIndex from "@/components/ecosystem/SpotlightIndex";

// Draft comparison route (variant B). Not indexed; delete once a direction is
// final for /ecosystem.
export const metadata = {
  title: "Ecosystem (draft B)",
  robots: { index: false, follow: false },
};

export default function EcosystemVariantBPage() {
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
