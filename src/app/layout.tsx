import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import {
  BOOKLET_PAGES,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_OG_NAME,
  SITE_URL,
} from "@/data/site";
import { ARIZALAR } from "@/data/arizalar";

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
    "Kia Besta yenileme",
    "Kia Besta modifikasyon",
    "külbütör kapağı ısıya dayanıklı boya",
  ],
  authors: [{ name: "Ali Onur Özdemir" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE_URL,
    siteName: SITE_OG_NAME,
    title: SITE_NAME,
    description:
      `1994 Kia Besta 2.2 Dizel (Mazda R2) için yol kenarı ${ARIZALAR.length} acil arıza çözümü, gerçek parça kodları, teknik veriler ve ücretsiz ${BOOKLET_PAGES} sayfa A5 baskı PDF.`,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description:
      "1994 Kia Besta 2.2 Dizel (Mazda R2) Türkçe arıza teşhis, yedek parça kodları ve teknik bakım rehberi.",
    images: [DEFAULT_OG_IMAGE.url],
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
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:border-2 focus:border-[#2A2A2A] focus:bg-white focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#090C1D]"
        >
          İçeriğe atla
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
