import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import VariantSwitcher from "@/components/ecosystem/VariantSwitcher";
import ConfigExplorer from "@/components/ecosystem/ConfigExplorer";

// Draft comparison route (variant C). Not indexed; delete once a direction is
// final for /ecosystem.
export const metadata = {
  title: "Ecosystem (draft C)",
  robots: { index: false, follow: false },
};

export default function EcosystemVariantCPage() {
  return (
    <>
      <Nav />
      <main>
        <VariantSwitcher current="v3" />
        <ConfigExplorer />
      </main>
      <Footer />
    </>
  );
}
