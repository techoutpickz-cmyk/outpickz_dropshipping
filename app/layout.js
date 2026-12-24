import "./globals.css";
import ScrollAnimations from "../components/ScrollAnimations";

export const metadata = {
  // Meta Title
  title: "Start Dropshipping in India Without Investment | Outpickz",

  // Meta Description
  description:
    "Start your dropshipping business with Outpickz. Sell trending products without inventory or upfront investment. We handle packaging, shipping and delivery.",

  // SEO Keywords
  keywords: [
    "Dropshipping without investment",
    "Dropshipping suppliers in India",
    "Online business without inventory",
    "E-commerce business in India",
    "Work from home business opportunities",
    "Online business opportunities in India",
  ],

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
