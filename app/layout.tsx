import "./globals.css";
import localFont from "next/font/local";

const clashGrotesk = localFont({
  src: "../public/fonts/ClashGrotesk-Regular.woff",
  weight: "400",
  style: "normal",
  variable: "--font-clash-grotesk",
  display: "swap",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={clashGrotesk.variable}>
      <body>{children}</body>
    </html>
  );
}
