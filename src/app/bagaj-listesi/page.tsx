import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BagajChecklistClient } from "@/components/bagaj-checklist-client";
import { PART_VERIFY_THUMBS, WRENCH_MAP } from "@/data/bagaj-listesi";

export const metadata: Metadata = {
  title: "Bagaj Yedek Parça ve Modüler Takım Çantası Listesi",
  description:
    "1994 Kia Besta 2.2 Dizel (Mazda R2) için Türkiye'de (Trendyol, N11, sanayi) birebir bulunan yedek parça kodları, modüler el aleti listesi ve metrik anahtar haritası.",
  alternates: { canonical: "/bagaj-listesi" },
};

export default function BagajListesiPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6">
      <div className="space-y-4 border-b border-[#E8E8E8] pb-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E8E8] bg-[#F8F9FA] px-3.5 py-1.5 text-xs font-bold text-[#646464] hover:border-[#2A2A2A] hover:bg-white hover:text-[#090C1D]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Belirti İndeksine Dön
          </Link>
          <span className="inline-flex rounded-full border-2 border-[#2A2A2A] bg-white px-4 py-1 text-xs font-bold text-[#090C1D]">
            Sayfa 14 – 15
          </span>
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-[0.06em] text-[#047857]">
          <span className="h-2 w-2 rounded-full bg-[#00C07A]" />
          BAGAJ KONTROL LİSTESİ
        </span>

        <h1 className="font-display text-3xl font-extrabold tracking-[-0.035em] text-[#090C1D] sm:text-4xl">
          Bagaj Yedek Parçaları &amp; Modüler Takım Çantası
        </h1>
        <p className="max-w-3xl text-base text-[#646464]">
          Trendyol, N11 ve sanayide birebir bulunan doğrulanmış parça kodları ve dağınıklığı
          önleyen 4 modüllü takım çantası düzeni.
        </p>
      </div>

      {/* Interactive persistent checklist */}
      <BagajChecklistClient />

      {/* 6-Part Visual Verification Gallery */}
      <section className="rounded-[22px] border border-[#E8E8E8] bg-[#F8F9FA] p-5">
        <p className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.07em] text-[#838383]">
          PARÇA GÖRSEL TEYİT ŞERİDİ
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {PART_VERIFY_THUMBS.map((t) => (
            <div
              key={t.label}
              className="flex flex-col items-center rounded-2xl border border-[#E8E8E8] bg-white p-3"
            >
              <div className="relative h-24 w-full">
                <Image
                  src={t.src}
                  alt={t.label}
                  fill
                  sizes="160px"
                  className="object-contain"
                />
              </div>
              <span className="mt-2 text-center text-xs font-bold text-[#090C1D]">
                {t.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 1-Second Metric Wrench Map */}
      <section
        id="takim-cantasi"
        className="rounded-[22px] border border-[#E8E8E8] bg-[#F8F9FA] p-5"
      >
        <p className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.07em] text-[#838383]">
          1 SANİYELİK METRİK ANAHTAR HARİTASI — MAZDA R2 MOTOR
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {WRENCH_MAP.map((w) => (
            <div
              key={w.size}
              className="flex flex-col items-center justify-center rounded-2xl border border-[#D4D4D4] bg-white px-3 py-3.5 text-center"
            >
              <span className="font-mono text-base font-bold text-[#090C1D]">{w.size}</span>
              <span className="mt-1 text-[11px] font-semibold text-[#646464]">{w.use}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
