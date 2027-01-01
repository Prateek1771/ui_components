import "./globals.css";

export const metadata = {
  title: "Animated Header",
  description: "SplitText char animation for headings",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
