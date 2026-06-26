import Nav from "@/components/Nav";
import PageHero from "@/components/PageHero";
import Services from "@/components/Services";
import Corridor from "@/components/Corridor";
import Devis from "@/components/Devis";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Import / Export vers l’Afrique — Facilitas Express",
  description:
    "Le corridor Canada–Afrique de bout en bout : fret maritime, aérien et roulier, dédouanement, transit et livraison. Un seul dossier, un seul responsable.",
};

export default function ImportExportPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHero
          eyebrow="Service 01 · Import / Export"
          title="Le corridor Canada–Afrique, de bout en bout."
          intro="Vos marchandises voyagent entre le Canada et le continent africain sans changer dix fois de main. Fret, douane, transit, livraison : un seul interlocuteur orchestre la chaîne entière."
          image="/images/hero-port.webp"
          imageAlt="Conteneurs maritimes sur un terminal portuaire, prêts à l’expédition"
          accent="terra"
        />
        <Services />
        <Corridor />
        <Devis defaultService="import" />
      </main>
      <Footer />
    </>
  );
}
