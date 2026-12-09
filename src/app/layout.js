import { Manrope, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import "./motion.css";
import MotionSystem from "@/components/MotionSystem";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-editorial",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Kolinz Conseil — Comptabilité & conseil à Tanger",
    template: "%s | Kolinz Conseil",
  },
  description:
    "Découvrez le cabinet Kolinz Conseil à Tanger et ses services de comptabilité, fiscalité et accompagnement des entreprises.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={`${manrope.variable} ${cormorant.variable}`}>
        <a className="skip-link" href="#main-content">
          Aller au contenu
        </a>

        <SiteHeader />

        {children}

        <SiteFooter />
        <MotionSystem />
      </body>
    </html>
  );
}
