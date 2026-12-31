import "./globals.css";
import ReactLenis from "lenis/react";

import Navbar from "@/components/Navbar";

export const metadata = {
  title: "View Transition API",
  description: "View Transition API",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ReactLenis root />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
