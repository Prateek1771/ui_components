import "./globals.css";

export const metadata = {
  title: "Image Reveal Animation | Codegrid",
  description: "A scroll-triggered image reveal built with GSAP and Next.js.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
