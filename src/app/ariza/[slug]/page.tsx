import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  Compass,
  Download,
  GraduationCap,
  PackageCheck,
} from "lucide-react";
import { ARIZALAR, CATEGORY_META, getArizaBySlug } from "@/data/arizalar";
import { getDiyLessonByArizaSlug } from "@/data/kendin-yap";
import { getCleanPartLabel, getMuadilParcalarByArizaSlug } from "@/data/muadil-parcalar";
import {
  BOOKLET_PAGE_MAP,
  DEFAULT_OG_IMAGE,
  PDF_HREF,
  SITE_OG_NAME,
  SITE_URL,
} from "@/data/site";
import { RichText } from "@/components/rich-text";
import { SchemaDiagram } from "@/components/schema-diagrams";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return ARIZALAR.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ariza = getArizaBySlug(slug);
  if (!ariza) return {};

  const ogImage = ariza.photos[0]
    ? { url: ariza.photos[0].src, alt: ariza.photos[0].alt }
    : DEFAULT_OG_IMAGE;

  return {
    title: ariza.seoTitle,
    description: ariza.seoDescription,
    keywords: [
      "Kia Besta",
      "1994 Kia Besta 2.2",
      "Mazda R2",
      ...ariza.seoKeywords,
    ],
    alternates: {
      canonical: `/ariza/${ariza.slug}`,
    },
    openGraph: {
      siteName: SITE_OG_NAME,
      title: ariza.seoTitle,
      description: ariza.seoDescription,
      url: `${SITE_URL}/ariza/${ariza.slug}`,
      type: "article",
      locale: "tr_TR",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: ariza.seoTitle,
      description: ariza.seoDescription,
      images: [ogImage.url],
    },
  };
}

export default async function ArizaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ariza = getArizaBySlug(slug);
  if (!ariza) notFound();

  const cat = CATEGORY_META[ariza.category];
  const currentIndex = ARIZALAR.findIndex((a) => a.slug === ariza.slug);
  const prevAriza = currentIndex > 0 ? ARIZALAR[currentIndex - 1] : null;
  const nextAriza =
    currentIndex < ARIZALAR.length - 1 ? ARIZALAR[currentIndex + 1] : null;

  const stripRich = (s: string) =>
    s.replaceAll("**", "").replaceAll("!!", "").replaceAll("`", "");

  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `1994 Kia Besta 2.2 Dizel — ${ariza.title}`,
    description: ariza.seoDescription,
    inLanguage: "tr-TR",
    tool: ariza.tools.map((t) => ({ "@type": "HowToTool", name: t })),
    step: ariza.steps.map((st, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: st.title,
      text: stripRich(st.body),
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Kia Besta 2.2 Rehber",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: ariza.title,
        item: `${SITE_URL}/ariza/${ariza.slug}`,
      },
    ],
  };

  const isDanger = ariza.warningLevel === "danger";
  const relatedParts = getMuadilParcalarByArizaSlug(ariza.slug);
  const relatedLesson = getDiyLessonByArizaSlug(ariza.slug);

  return (
    <article className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Breadcrumb & Top Pills */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E8E8] bg-[#F8F9FA] px-3.5 py-1.5 text-xs font-bold text-[#646464] hover:border-[#2A2A2A] hover:bg-white hover:text-[#090C1D] print:hidden"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Belirti İndeksine Dön
          </Link>

          <span className="inline-flex items-center rounded-full border-2 border-[#2A2A2A] bg-white px-4 py-1 text-xs font-bold text-[#090C1D]">
            Sayfa {ariza.pageNum}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-[0.06em]",
              cat.pillClass
            )}
          >
            <span className={cn("h-2 w-2 rounded-full", cat.dotClass)} />
            {ariza.categoryLabel}
          </span>
          <span className="inline-flex items-center rounded-full border border-[#DDD6FE] bg-[#F3F0FF] px-3.5 py-1 text-xs font-semibold text-[#6647F0]">
            {ariza.keywordPill}
          </span>
        </div>

        <div className="space-y-2 border-b border-[#E8E8E8] pb-6">
          <h1 className="font-display text-3xl font-extrabold tracking-[-0.035em] text-[#090C1D] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
            {ariza.title}
          </h1>
          <p className="text-base leading-relaxed text-[#646464] sm:text-lg">
            {ariza.subtitle}
          </p>
        </div>
      </div>

      {/* Dual Row: 10 Saniyede Teşhis + Çantadan Al */}
      <div className="grid gap-5 lg:grid-cols-2">
        {/* Left: 10 Saniyede Teşhis (3 airy mini-cards) */}
        <section className="flex flex-col rounded-[22px] border border-[#E8E8E8] bg-[#F8F9FA] p-5">
          <div className="flex items-center gap-2 border-b border-[#E8E8E8] pb-3">
            <span className={cn("h-2.5 w-2.5 rounded-full", cat.dotClass)} />
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.07em] text-[#838383]">
              10 SANİYEDE TEŞHİS
            </h2>
          </div>

          <div className="mt-4 flex flex-1 flex-col justify-between gap-3">
            <div className="flex flex-col gap-2 rounded-2xl border border-[#E8E8E8] bg-white p-3.5 sm:flex-row sm:items-center sm:gap-3.5">
              <span className="inline-flex w-fit shrink-0 justify-center rounded-full border border-[#D4D4D4] bg-white px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.04em] text-[#2A2A2A] sm:w-28">
                BELİRTİ
              </span>
              <p className="text-sm leading-relaxed text-[#646464]">
                <RichText text={ariza.diagnosis.belirti} />
              </p>
            </div>

            <div className="flex flex-col gap-2 rounded-2xl border border-[#E8E8E8] bg-white p-3.5 sm:flex-row sm:items-center sm:gap-3.5">
              <span className="inline-flex w-fit shrink-0 justify-center rounded-full border border-[#D4D4D4] bg-white px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.04em] text-[#2A2A2A] sm:w-28">
                SEBEP
              </span>
              <p className="text-sm leading-relaxed text-[#646464]">
                <RichText text={ariza.diagnosis.sebep} />
              </p>
            </div>

            <div
              className={cn(
                "flex flex-col gap-2 rounded-2xl border p-3.5 sm:flex-row sm:items-center sm:gap-3.5",
                cat.softCardClass
              )}
            >
              <span
                className={cn(
                  "inline-flex w-fit shrink-0 justify-center rounded-full border-2 bg-white px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.04em] sm:w-28",
                  cat.borderClass,
                  cat.textClass
                )}
              >
                HIZLI TEST
              </span>
              <p className="text-sm leading-relaxed text-[#646464]">
                <RichText text={ariza.diagnosis.hizliTest} />
              </p>
            </div>
          </div>
        </section>

        {/* Right: Çantadan Al (Outlined tool chips + spare parts) */}
        <section className="flex flex-col justify-between rounded-[22px] border border-[#E8E8E8] bg-white p-5">
          <div>
            <div className="flex items-center gap-2 border-b border-[#E8E8E8] pb-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#0091FF]" />
              <h2 className="font-mono text-xs font-bold uppercase tracking-[0.07em] text-[#838383]">
                ÇANTADAN AL • ANAHTAR &amp; PARÇA
              </h2>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 border-b border-[#E8E8E8] pb-4">
              {ariza.tools.map((tool) => (
                <span
                  key={tool}
                  className="inline-flex items-center rounded-full border-2 border-[#2A2A2A] bg-[#F8F9FA] px-3.5 py-1 font-mono text-xs font-bold text-[#090C1D]"
                >
                  {tool}
                </span>
              ))}
            </div>

            <ul className="mt-4 space-y-2.5">
              {ariza.bagItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#646464]">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#0091FF]" />
                  <span>
                    <RichText text={item} />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-[#EFF8FF] px-4 py-2 text-xs font-semibold text-[#0369A1]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#0091FF]" />
            <span>{ariza.bagTip}</span>
          </div>
        </section>
      </div>

      {/* Real Part Photos & Technical Diagram */}
      <section className="space-y-3 rounded-[24px] border border-[#E8E8E8] bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.07em] text-[#838383]">
            GERÇEK PARÇA &amp; MÜDAHALE NOKTASI
          </h2>
          <span className="rounded-full border border-[#E8E8E8] bg-[#F8F9FA] px-3 py-1 text-xs font-semibold text-[#646464]">
            Gerçek Parça Fotoğrafları
          </span>
        </div>

        <div
          className={cn(
            "grid gap-4",
            ariza.photos.length === 3
              ? "md:grid-cols-3"
              : ariza.photos.length === 2 || ariza.diagramType
              ? "md:grid-cols-2"
              : "grid-cols-1"
          )}
        >
          {ariza.photos.map((photo) => (
            <figure
              key={photo.src + photo.caption}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E8E8E8] bg-white p-3"
            >
              <div className="relative aspect-[4/3] w-full bg-white">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 460px"
                  className="object-contain p-2"
                />
              </div>

              {photo.callouts && photo.callouts.length > 0 && (
                <div className="mt-2 flex flex-wrap justify-center gap-1.5">
                  {photo.callouts.map((c) => (
                    <span
                      key={c}
                      className="rounded-full border border-[#D4D4D4] bg-[#F8F9FA] px-2.5 py-0.5 text-[11px] font-semibold text-[#202020]"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              )}

              <figcaption className="mt-3 rounded-full border border-[#E8E8E8] bg-[#F8F9FA] px-3 py-1.5 text-center text-xs font-semibold text-[#202020]">
                {photo.caption}
              </figcaption>
            </figure>
          ))}

          {ariza.diagramType && <SchemaDiagram type={ariza.diagramType} />}
        </div>
      </section>

      {/* Step-by-step Action Cards (Outlined 1-4 Circles) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.07em] text-[#838383]">
            ÇÖZÜM ADIMLARI
          </h2>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-1 text-xs font-semibold text-[#047857]">
            <span className="h-2 w-2 rounded-full bg-[#00C07A]" />
            {ariza.stepsHint}
          </span>
        </div>

        <ol className="space-y-3">
          {ariza.steps.map((step, i) => (
            <li
              key={step.title}
              id={`adim-${i + 1}`}
              className="flex scroll-mt-24 items-start gap-4 rounded-[20px] border border-[#E8E8E8] bg-[#F8F9FA] p-4 sm:p-5"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#2A2A2A] bg-white font-display text-lg font-extrabold text-[#090C1D]"
              >
                {i + 1}
              </span>
              <div className="space-y-1">
                <h3 className="font-display text-base font-bold text-[#090C1D] sm:text-lg">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#646464] sm:text-[15px]">
                  <RichText text={step.body} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Bottom Outlined Warning Banner */}
      <section
        role="alert"
        className={cn(
          "flex items-start gap-4 rounded-[20px] border-2 p-4 sm:p-5",
          isDanger
            ? "border-[#DC2626] bg-[#FEF2F2]"
            : "border-[#D97706] bg-[#FFFBEB]"
        )}
      >
        <span
          className={cn(
            "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 bg-white",
            isDanger
              ? "border-[#DC2626] text-[#DC2626]"
              : "border-[#D97706] text-[#D97706]"
          )}
        >
          <AlertTriangle className="h-5 w-5" />
        </span>
        <div className="space-y-2">
          <span
            className={cn(
              "inline-flex rounded-full border bg-white px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.05em]",
              isDanger
                ? "border-[#DC2626] text-[#B91C1C]"
                : "border-[#D97706] text-[#92400E]"
            )}
          >
            {ariza.warningTitle}
          </span>
          <p className="text-sm leading-relaxed text-[#202020]">
            <RichText text={ariza.warningText} />
          </p>
        </div>
      </section>

      {/* Subtle Cross-Links to 3-Question Wizard, Equivalent Parts & DIY Lesson */}
      <section
        aria-label="Teşhis, muadil parça ve kendin yap bağlantıları"
        className="grid gap-3 md:grid-cols-3 print:hidden"
      >
        <Link
          href="/ariza-bul"
          className="group flex items-center justify-between gap-3 rounded-[18px] border border-[#E8E8E8] bg-[#F8F9FA] px-4 py-3.5 transition-colors hover:border-[#0091FF] hover:bg-white"
        >
          <div className="flex items-start gap-2.5">
            <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[#0091FF]" />
            <div>
              <p className="text-xs font-bold text-[#090C1D] group-hover:text-[#0369A1]">
                Sorun farklı mı? 3 Soruda Arıza Bul
              </p>
              <p className="text-[11px] text-[#646464]">
                Belirtileri 3 adımda eleyip doğru sayfayı teyit et.
              </p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#838383] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0369A1]" />
        </Link>

        <Link
          href={relatedParts.length > 0 ? `/muadil-parcalar?ariza=${ariza.slug}` : "/muadil-parcalar"}
          className="group flex items-center justify-between gap-3 rounded-[18px] border border-[#E8E8E8] bg-[#F8F9FA] px-4 py-3.5 transition-colors hover:border-[#00C07A] hover:bg-white"
        >
          <div className="flex items-start gap-2.5">
            <PackageCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#00C07A]" />
            <div>
              <p className="text-xs font-bold text-[#090C1D] group-hover:text-[#047857]">
                Muadil Parça Tablosu
                {relatedParts.length > 0 ? ` (${relatedParts.length} ilgili parça)` : ""}
              </p>
              <p className="text-[11px] text-[#646464]">
                {relatedParts.length > 0
                  ? relatedParts.map((p) => getCleanPartLabel(p)).join(" • ")
                  : "1994 Kia Besta için OEM, muadil kodları ve yanlış parça uyarıları."}
              </p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#838383] transition-transform group-hover:translate-x-0.5 group-hover:text-[#047857]" />
        </Link>

        <Link
          href={relatedLesson ? `/kendin-yap#${relatedLesson.id}` : "/kendin-yap"}
          className="group flex items-center justify-between gap-3 rounded-[18px] border border-[#E8E8E8] bg-[#F8F9FA] px-4 py-3.5 transition-colors hover:border-[#6647F0] hover:bg-white"
        >
          <div className="flex items-start gap-2.5">
            <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#6647F0]" />
            <div>
              <p className="text-xs font-bold text-[#090C1D] group-hover:text-[#6647F0]">
                Kendin Yap / Ustadan Öğren
              </p>
              <p className="text-[11px] text-[#646464]">
                {relatedLesson
                  ? `${relatedLesson.number}. ${relatedLesson.title}`
                  : "Bakım aralıkları ve ustadan video çekim listesi."}
              </p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#838383] transition-transform group-hover:translate-x-0.5 group-hover:text-[#6647F0]" />
        </Link>
      </section>

      {/* Prev / Next Navigation + PDF CTA */}
      <nav
        aria-label="Diğer arıza sayfaları"
        className="flex flex-col justify-between gap-3 border-t border-[#E8E8E8] pt-6 sm:flex-row sm:items-center print:hidden"
      >
        <div>
          {prevAriza ? (
            <Link
              href={`/ariza/${prevAriza.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4D4D4] bg-white px-4 py-2 text-xs font-bold text-[#090C1D] hover:border-[#0091FF] hover:text-[#0369A1]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Sayfa {prevAriza.pageNum}: {prevAriza.trigger}
            </Link>
          ) : (
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4D4D4] bg-white px-4 py-2 text-xs font-bold text-[#090C1D] hover:border-[#0091FF]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Sayfa 1: Belirti İndeksi
            </Link>
          )}
        </div>

        <a
          href={PDF_HREF}
          download
          className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#E8E8E8] bg-[#F8F9FA] px-3.5 py-2 text-xs font-semibold text-[#646464] hover:border-[#2A2A2A] hover:text-[#090C1D]"
        >
          <Download className="h-3.5 w-3.5" />
          Tüm Kitapçığı PDF İndir
        </a>

        <div>
          {nextAriza ? (
            <Link
              href={`/ariza/${nextAriza.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4D4D4] bg-white px-4 py-2 text-xs font-bold text-[#090C1D] hover:border-[#0091FF] hover:text-[#0369A1]"
            >
              Sayfa {nextAriza.pageNum}: {nextAriza.trigger}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          ) : (
            <Link
              href="/bagaj-listesi"
              className="inline-flex items-center gap-2 rounded-full border border-[#00C07A] bg-[#ECFDF5] px-4 py-2 text-xs font-bold text-[#047857]"
            >
              Sayfa {BOOKLET_PAGE_MAP.bagajParcalar}: Bagaj Listesi
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </nav>
    </article>
  );
}
