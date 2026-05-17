import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

export const metadata = {
  title: "Serving Friends",
  description:
    "Serving Friends coordinates holiday food baskets, volunteer support, and community food access planning.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
