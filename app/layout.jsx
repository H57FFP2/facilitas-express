import { Fraunces, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import PrototypeNotice from "@/components/PrototypeNotice";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: "Facilitas Express — Import · Export · Déménagement | Corridor Canada–Afrique",
  description:
    "Facilitas Express, entreprise canadienne, centralise vos flux d'import-export vers et depuis l'Afrique et orchestre vos déménagements internationaux. Un seul interlocuteur, du conteneur à la porte.",
  keywords: [
    "import export Afrique", "logistique Canada Afrique", "déménagement international",
    "fret maritime", "Facilitas Express", "transit douanier",
  ],
  openGraph: {
    title: "Facilitas Express — Le corridor Canada–Afrique",
    description:
      "Import-export centralisé vers l'Afrique et déménagements internationaux. Une entreprise canadienne, un seul interlocuteur.",
    type: "website",
    locale: "fr_CA",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${fraunces.variable} ${hanken.variable}`}>
      <body>
        <PrototypeNotice />
        {children}
      </body>
    </html>
  );
}
