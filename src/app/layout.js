import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: {
    default: "Digby's Premium Donuts | San Ramon, California",
    template: "%s | Digby's Premium Donuts"
  },
  description: "San Ramon's favorite family-owned bakery crafting premium, handcrafted glazed, custom-decorated, and specialty artisan donuts fresh daily since 2012.",
  keywords: [
    "Donuts San Ramon",
    "Best donuts in San Ramon",
    "Donut shop near me",
    "Fresh donuts San Ramon",
    "Custom donuts San Ramon",
    "Catering donuts San Ramon",
    "Office catering San Ramon"
  ],
  authors: [{ name: "Digby's Family" }],
  creator: "Digby's Premium Donuts",
  metadataBase: new URL("https://digbysdonuts.com"),
  openGraph: {
    title: "Digby's Premium Donuts | San Ramon, CA",
    description: "Handcrafted, fresh-made donuts, custom event cakes, and catering options in San Ramon.",
    url: "https://digbysdonuts.com",
    siteName: "Digby's Premium Donuts",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
