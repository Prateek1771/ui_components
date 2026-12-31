import "./globals.css";

export const metadata = {
  title: "The Weight of Old Light",
  description: "Gooey text reveal built with GSAP SplitText and an SVG filter",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
