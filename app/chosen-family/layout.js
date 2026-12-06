import { Fraunces, Plus_Jakarta_Sans, Caveat } from "next/font/google";
import "./chosen-family.css";
import { ChosenFamilyFooter, ChosenFamilyNav } from "./components/Shell";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-hand",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://gangadharneelam.com"
  ),
  title: {
    default: "Chosen Family - Our Beautiful Memories",
    template: "%s - Chosen Family",
  },
  description:
    "Some people make ordinary moments unforgettable - a digital keepsake celebrating chosen family and cherished memories.",
  openGraph: {
    title: "Chosen Family - Our Beautiful Memories",
    description:
      "Some people make ordinary moments unforgettable - the friends who quietly become family.",
    images: [
      {
        url: "/chosen-family/trio-together.jpg",
        width: 1200,
        height: 900,
        alt: "Chosen Family - Our Beautiful Memories",
      },
    ],
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ChosenFamilyLayout({ children }) {
  return (
    <div
      className={`cf-root ${fraunces.variable} ${plusJakarta.variable} ${caveat.variable}`}
    >
      <ChosenFamilyNav />
      <main className="cf-page-main">{children}</main>
      <ChosenFamilyFooter />
    </div>
  );
}
