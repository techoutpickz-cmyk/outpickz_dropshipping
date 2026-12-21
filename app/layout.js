import "./globals.css";

export const metadata = {
  title: "Outpickz Dropshipping | Start Your Online Business",
  description: "Start your online business with Outpickz Dropshipping. Discover how dropshipping works, who can start and how to earn.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
