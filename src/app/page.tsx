import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, CheckCircle2 } from "lucide-react";
import { DiagnosticWizard } from "@/components/diagnostic-wizard";
import { RichText } from "@/components/rich-text";
import { SymptomFinder } from "@/components/symptom-finder";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { TEN_CRITICAL_SPARES, TOOL_MODULE_GROUPS } from "@/data/bagaj-listesi";
import { DIY_LESSONS } from "@/data/kendin-yap";
import { MUADIL_PARCALAR } from "@/data/muadil-parcalar";
import {
  BOOKLET_PAGES,
  BOOKLET_PAGE_MAP,
  HOMEPAGE_FAQS,
  PDF_HREF,
  SITE_NAME,
  SITE_URL,
  VEHICLE_SPECS,
} from "@/data/site";

function stripRich(text: string): string {
  return text
    .replaceAll("**", "")
    .replaceAll("!!", "")
    .replaceAll("`", "")
    .replaceAll("\n", " ")
    .replace(/\s+/g, " ")
    .trim();
}

export default function HomePage() {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "tr-TR",
    description:
      "1994 Kia Besta 2.2 Dizel (Mazda R2) Türkçe acil durum arıza teşhis, parça kodları ve bakım rehberi.",
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOMEPAGE_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: stripRich(item.a),
      },
    })),
  };

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. Top Header & Hero */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#DDD6FE] bg-[#F3F0FF] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-[0.06em] text-[#6647F0]">
              <span className="h-2 w-2 rounded-full bg-[#6647F0]" />
              TORPİDO ACİL EL KİTAPÇIĞI
            </span>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.07em] text-[#838383]">
              TÜRKÇE AÇIK KAYNAK • {BOOKLET_PAGES} SAYFA A5 PDF
            </span>
          </div>

          <a
            href={PDF_HREF}
            download
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4D4D4] bg-[#F8F9FA] px-3.5 py-1 text-xs font-bold text-[#090C1D] hover:border-[#0091FF] hover:bg-white hover:text-[#0369A1]"
          >
            <Download className="h-3.5 w-3.5" />
            Torpido İçin A5 PDF İndir
          </a>
        </div>

        <div className="space-y-2.5">
          <h1 className="font-display text-4xl font-extrabold tracking-[-0.04em] text-[#090C1D] sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
            1994 Kia Besta 2.2 Dizel
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-[#646464] sm:text-lg">
            Yolda veya park hâlinde sorun çıkarsa yaşadığın belirtiyi aşağıdan bul, doğrudan ilgili
            çözüm sayfasını aç. Mazda R2 motor için doğrulanmış parça kodları, anahtar ölçüleri ve
            adım adım yol kenarı rehberi.
          </p>
        </div>

        {/* ClickUp Signature Restrained Rainbow Conic Hero Card */}
        <div className="clickup-rainbow-frame rounded-[28px] p-[2.5px]">
          <div className="grid items-center gap-6 rounded-[26px] bg-white p-5 sm:p-7 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="relative mx-auto aspect-[16/9] w-full overflow-hidden rounded-2xl bg-white">
                <Image
                  src="/images/cover_besta_illustration.png"
                  alt="1994 model açık mavi Kia Besta 2.2 Dizel teknik illüstrasyon çizimi"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className="object-contain"
                />
              </div>
            </div>

            <div className="space-y-3 border-t border-[#E8E8E8] pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.07em] text-[#838383]">
                ARAÇ &amp; REHBER ÖZETİ
              </p>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {VEHICLE_SPECS.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl border border-[#E8E8E8] bg-[#F8F9FA] px-4 py-2.5"
                  >
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.07em] text-[#838383]">
                      {s.label}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#090C1D]">{s.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-2 text-xs font-semibold text-[#047857]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00C07A]" />
                <span>Adım Adım Pratik • Gerçek Türkiye Parça Kodları</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive 3-Question Diagnostic Wizard */}
      <DiagnosticWizard mode="compact" />

      {/* 3. Interactive Symptom Index */}
      <SymptomFinder />

      {/* 4. Light Outlined Quick Reference Cards */}
      <section aria-label="Hızlı referans bölümleri" className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Link
          href="/muadil-parcalar"
          className="group flex flex-col justify-between rounded-[22px] border border-[#E8E8E8] bg-[#F8F9FA] p-4 transition-colors hover:border-[#D97706] hover:bg-white xl:p-5"
        >
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#D97706]" />
              <h3 className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#090C1D]">
                Muadil Parça Tablosu
              </h3>
            </div>
            <p className="mt-1.5 text-sm text-[#646464]">
              {MUADIL_PARCALAR.length} parça için OEM, MANN/Filtron/GMB kodları, ortak araçlar ve
              tuzak uyarıları.
            </p>
          </div>
          <span className="mt-4 inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-[#D97706] bg-white px-3 py-1 text-[11px] font-bold text-[#92400E] xl:px-4 xl:text-xs">
            {MUADIL_PARCALAR.length} Parça • Tabloyu Aç
            <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>

        <Link
          href="/bagaj-listesi"
          className="group flex flex-col justify-between rounded-[22px] border border-[#E8E8E8] bg-[#F8F9FA] p-4 transition-colors hover:border-[#00C07A] hover:bg-white xl:p-5"
        >
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#00C07A]" />
              <h3 className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#090C1D]">
                Bagajdaki {TEN_CRITICAL_SPARES.length} Kritik Parça
              </h3>
            </div>
            <p className="mt-1.5 text-sm text-[#646464]">
              Yolda bırakmayacak {TEN_CRITICAL_SPARES.length} parça, birebir kodlar, basılabilir
              poster ve {TOOL_MODULE_GROUPS.length} modüllü takım listesi.
            </p>
          </div>
          <span className="mt-4 inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-[#00C07A] bg-white px-3 py-1 text-[11px] font-bold text-[#047857] xl:px-4 xl:text-xs">
            {TEN_CRITICAL_SPARES.length} Parça • Bagaj Listesi
            <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>

        <Link
          href="/kendin-yap"
          className="group flex flex-col justify-between rounded-[22px] border border-[#E8E8E8] bg-[#F8F9FA] p-4 transition-colors hover:border-[#0091FF] hover:bg-white xl:p-5"
        >
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#0091FF]" />
              <h3 className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#090C1D]">
                Kendin Yap / Ustadan Öğren
              </h3>
            </div>
            <p className="mt-1.5 text-sm text-[#646464]">
              {DIY_LESSONS.length} temel tamiri bir kere öğren; ustadan öğrenip videoya çekeceğin
              eğitim listesi ve km aralıkları.
            </p>
          </div>
          <span className="mt-4 inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-[#0091FF] bg-white px-3 py-1 text-[11px] font-bold text-[#0369A1] xl:px-4 xl:text-xs">
            {DIY_LESSONS.length} Beceri • Öğrenmeye Başla
            <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>

        <Link
          href="/teknik-veriler"
          className="group flex flex-col justify-between rounded-[22px] border border-[#E8E8E8] bg-[#F8F9FA] p-4 transition-colors hover:border-[#6647F0] hover:bg-white xl:p-5"
        >
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#6647F0]" />
              <h3 className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#090C1D]">
                Hızlı Teknik Kart
              </h3>
            </div>
            <p className="mt-1.5 text-sm text-[#646464]">
              Motor yağı, filtreler, kayış ölçüleri, lastik PSI ve ön düzen (rot) değerleri.
            </p>
          </div>
          <span className="mt-4 inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-[#6647F0] bg-white px-3 py-1 text-[11px] font-bold text-[#6647F0] xl:px-4 xl:text-xs">
            Sayfa {BOOKLET_PAGE_MAP.teknikKart} • Teknik Veriler
            <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>
      </section>

      {/* 4. SEO FAQ Accordion (Real Turkish Search Queries) */}
      <section className="space-y-4">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.07em] text-[#838383]">
            SIK SORULAN SORULAR
          </p>
          <h2 className="mt-1 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#090C1D]">
            Kia Besta 2.2 Dizel (Mazda R2) Hakkında Merak Edilenler
          </h2>
        </div>

        <div className="rounded-[22px] border border-[#E8E8E8] bg-white px-5 py-2">
          <Accordion className="w-full">
            {HOMEPAGE_FAQS.map((faq, i) => (
              <AccordionItem key={faq.q} value={`faq-${i}`} className="border-[#E8E8E8]">
                <AccordionTrigger className="py-4 text-left text-sm font-bold text-[#090C1D] hover:no-underline sm:text-base">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-sm leading-relaxed text-[#646464]">
                  {faq.a.includes("\n") ? (
                    <ul className="space-y-2">
                      {faq.a.split("\n").map((line) => (
                        <li key={line} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6647F0]" />
                          <span>
                            <RichText text={line} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <RichText text={faq.a} />
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}
