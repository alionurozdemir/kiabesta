import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SITE_NAME, SITE_URL } from "@/data/site";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: "%s | Kia Besta 2.2 Rehber",
  },
  description:
    "1994 Kia Besta 2.2 Dizel (Mazda R2 / E2200) için Türkçe arıza teşhis, hararet ve mazot hava alma, doğrulanmış yedek parça kodları, bagaj listesi, lastik basıncı ve baskıya hazır A5 PDF el kitapçığı.",
  keywords: [
    "Kia Besta",
    "Kia Besta 2.2 dizel",
    "1994 Kia Besta",
    "Mazda R2 motor",
    "Mazda E2200",
    "Kia Besta arıza",
    "Kia Besta hararet",
    "Kia Besta mazot hava alma",
    "Kia Besta yağ filtresi",
    "Kia Besta termostat",
    "Kia Besta vantilatör kayışı",
    "Kia Besta yedek parça kodları",
    "Kia Besta muadil parça",
    "Kia Besta arıza teşhis",
    "Mazda E2200 ortak parça",
    "Kia Besta triger kayışı",
    "Kia Besta debriyaj seti",
    "Kia Besta fren balatası",
    "Kia Besta lastik basıncı",
    "Kia Besta teknik veriler",
    "Kia Besta kendin yap",
    "Kia Besta bagaj yedek parça",
    "Kia Besta radyatör hortumu",
    "Kia Besta bakım rehberi",
  ],
  authors: [{ name: "Ali Onur Özdemir" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE_URL,
    siteName: "Kia Besta 2.2 Türkçe Rehber",
    title: SITE_NAME,
    description:
      "1994 Kia Besta 2.2 Dizel (Mazda R2) için yol kenarı 12 acil arıza çözümü, gerçek parça kodları, teknik veriler ve ücretsiz A5 baskı PDF.",
    images: [
      {
        url: "/images/cover_besta_illustration.png",
        width: 1408,
        height: 768,
        alt: "1994 Kia Besta 2.2 Dizel teknik çizimi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description:
      "1994 Kia Besta 2.2 Dizel (Mazda R2) Türkçe arıza teşhis, yedek parça kodları ve teknik bakım rehberi.",
    images: ["/images/cover_besta_illustration.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${jakarta.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-white text-[#090C1D]">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
