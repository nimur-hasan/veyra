import "./globals.css";
import localFont from "next/font/local";

const clashGrotesk = localFont({
  src: [
    {
      path: "../public/fonts/ClashGrotesk-Regular.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/ClashGrotesk-Medium.woff",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/ClashGrotesk-SemiBold.woff",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/ClashGrotesk-Bold.woff",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-clash-grotesk",
  display: "swap",
});

// ✅ Add metadata for title and description
export const metadata = {
  title: "Welcome, to the True Web",
  description: "A modern web experience powered by Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={clashGrotesk.variable}>
      <body>{children}</body>
    </html>
  );
}
