import Nav from "@/components/Nav";
import PageHero from "@/components/PageHero";
import Moving from "@/components/Moving";
import Devis from "@/components/Devis";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Déménagement local & international — Facilitas Express",
  description:
    "Un service de déménagement à part entière : emballage professionnel, transport dimensionné au volume, formalités douanières à l’international, livraison porte-à-porte.",
};

export default function DemenagementPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHero
          eyebrow="Service 02 · Déménagement"
          title="Déménager, sans rien casser."
          intro="Un métier à part entière, indépendant de notre activité import-export. Particuliers, familles ou entreprises : local, national ou à l’international, on emballe, on transporte et on réinstalle avec le soin qu’on réserve au fragile."
          image="/images/moving-van.webp"
          imageAlt="Camionnette de déménagement en route"
          accent="indigo"
        />
        <Moving />
        <Devis defaultService="demenagement" />
      </main>
      <Footer />
    </>
  );
}
