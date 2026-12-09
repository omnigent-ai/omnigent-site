import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import VariantSwitcher from "@/components/ecosystem/VariantSwitcher";
import LogoWall from "@/components/ecosystem/LogoWall";

// Draft comparison route (variant A). Not indexed; delete once a direction is
// final for /ecosystem.
export const metadata = {
  title: "Ecosystem (draft A)",
  robots: { index: false, follow: false },
};

export default function EcosystemVariantAPage() {
  return (
    <>
      <Nav />
      <main>
        <VariantSwitcher current="v1" />
        <LogoWall />
      </main>
      <Footer />
    </>
  );
}
