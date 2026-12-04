import "./globals.css";

export const metadata = {
  title: "gangadharneelam.com | Coming Soon",
  description: "My portfolio website is coming soon.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
