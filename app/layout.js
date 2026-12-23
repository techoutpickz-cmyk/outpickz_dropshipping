import "./globals.css";
import ScrollAnimations from "../components/ScrollAnimations";

export const metadata = {
  title: "Outpickz Dropshipping | Start Your Online Business",

  description:
    "Start your online business with Outpickz Dropshipping. Discover how dropshipping works, who can start and how to earn.",

  icons: {
    icon: [
      {
        url: "/favicons/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/favicons/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/favicons/favicon-48x48.png",
        sizes: "48x48",
        type: "image/png",
      },
      {
        url: "/favicons/favicon-96x96.png",
        sizes: "96x96",
        type: "image/png",
      },
      {
        url: "/favicons/favicon.svg",
        type: "image/svg+xml",
      },
    ],

    shortcut: "/favicons/favicon.ico",

    apple: [
      {
        url: "/favicons/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },

  manifest: "/favicons/site.webmanifest",

  other: {
    "apple-mobile-web-app-title": "Outpickz",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <ScrollAnimations />
      </body>
    </html>
  );
}
