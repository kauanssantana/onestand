import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import { siteData } from "../lib/data";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://onestandhamburgueria.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "One Stand Hamburgueria | O 1º Robô Garçom de SP",
  description: siteData.company.description,
  icons: {
    icon: "/img/logo.jpg",
  },
  openGraph: {
    title: "One Stand Hamburgueria | O 1º Robô Garçom de SP",
    description: siteData.company.description,
    url: "/",
    siteName: siteData.company.name,
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/img/logo.jpg",
        width: 512,
        height: 496,
        alt: siteData.company.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "One Stand Hamburgueria | O 1º Robô Garçom de SP",
    description: siteData.company.description,
    images: ["/img/logo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: siteData.company.name,
  description: siteData.company.description,
  url: siteUrl,
  image: `${siteUrl}/img/logo.jpg`,
  telephone: `+${siteData.company.phone}`,
  servesCuisine: "Hambúrguer Artesanal",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "R. Jequirituba, 1510",
    addressLocality: "São Paulo",
    addressRegion: "SP",
    postalCode: "04822-000",
    addressCountry: "BR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "17:00",
      closes: "23:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "17:30",
      closes: "23:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "17:00",
      closes: "23:25",
    },
  ],
  sameAs: [
    siteData.company.social.instagram.url,
    siteData.company.social.tiktok.url,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${montserrat.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(restaurantJsonLd),
          }}
        />
        <Header />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
