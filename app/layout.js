import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://gangadharneelam.com"
  ),
  title: {
    default: "Neelam Gangadhara Gannibabu (GD) — Senior Data Scientist & ML Engineer",
    template: "%s",
  },
  description:
    "Portfolio of Neelam Gangadhara Gannibabu (GD) — Senior Data Scientist specializing in Time-Series Forecasting, Applied ML, GenAI Reasoning, and Scalable Databricks/Azure MLOps.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
