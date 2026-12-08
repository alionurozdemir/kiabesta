"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowRight, X } from "lucide-react";
import { ARIZALAR, CATEGORY_META, type CategoryKey } from "@/data/arizalar";
import { Input } from "@/components/ui/input";
import { cn } from "cn";

function normalizeTR(input: string): string {
  return input
    .toLocaleLowerCase("tr-TR")
    .replaceAll("ı", "i")
    .replaceAll("ğ", "g")
    .replaceAll("ü", "u")
    .replaceAll("ş", "s")
    .replaceAll("ö", "o")
    .replaceAll("ç", "c");
}

const FILTER_OPTIONS: { key: "all" | CategoryKey; label: string; dot?: string }[] = [
  { key: "all", label: "Tümü (12)" },
  { key: "red", label: "Hararet", dot: "bg-[#DC2626]" },
  { key: "amber", label: "Çalışmıyor", dot: "bg-[#D97706]" },
  { key: "blue", label: "Vites / Şaft", dot: "bg-[#0091FF]" },
  { key: "teal", label: "Su Kaçağı", dot: "bg-[#16C0A4]" },
];

export function SymptomFinder() {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<"all" | CategoryKey>("all");

  const filtered = useMemo(() => {
    const q = normalizeTR(query.trim());
    return ARIZALAR.filter((item) => {
      if (activeCat !== "all" && item.category !== activeCat) return false;
      if (!q) return true;
      const haystack = normalizeTR(
        [
          item.shortTag,
          item.keywordPill,
          item.trigger,
          item.triggerDetail,
          item.title,
          item.subtitle,
          item.diagnosis.belirti,
          item.diagnosis.sebep,
          ...item.tools,
          ...item.seoKeywords,
        ].join(" ")
      );
      return haystack.includes(q);
    });
  }, [query, activeCat]);

  return (
    <section id="belirti-indeksi" className="space-y-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.07em] text-[#838383]">
            HIZLI BELİRTİ İNDEKSİ — YAŞADIĞIN DURUMU BUL
          </p>
          <h2 className="mt-1 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#090C1D] sm:text-3xl">
            Yolda veya Park Hâlinde Ne Yaşıyorsun?
          </h2>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {FILTER_OPTIONS.map((opt) => {
            const isActive = activeCat === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setActiveCat(opt.key)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all active:scale-[0.98]",
                  isActive
                    ? "border-[#2A2A2A] bg-white text-[#090C1D] ring-2 ring-[#090C1D]/10"
                    : "border-[#E8E8E8] bg-[#F8F9FA] text-[#646464] hover:border-[#D4D4D4] hover:text-[#090C1D]"
                )}
              >
                {opt.dot && <span className={cn("h-2 w-2 rounded-full", opt.dot)} />}
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Turkish Search Input */}
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#838383]" />
        <Input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder='Belirti veya parça ara... (örn: "hararet", "marş basmıyor", "termostat", "debriyaj", "kayış")'
          className="h-12 rounded-full border-[#E8E8E8] bg-[#F8F9FA] pl-11 pr-10 text-sm text-[#090C1D] placeholder:text-[#838383] focus-visible:border-[#0091FF] focus-visible:bg-white"
          aria-label="Arıza veya belirti ara"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Aramayı temizle"
            className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[#838383] hover:bg-[#E8E8E8] hover:text-[#090C1D]"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* ClickUp List-View Symptom Index */}
      <div className="overflow-hidden rounded-[22px] border border-[#E8E8E8] bg-white">
        {filtered.length === 0 ? (
          <div className="px-6 py-10 text-center">
            <p className="text-sm font-semibold text-[#090C1D]">
              &ldquo;{query}&rdquo; için eşleşen bir belirti bulunamadı.
            </p>
            <p className="mt-1 text-xs text-[#646464]">
              Farklı bir kelime dene (örneğin: hararet, mazot, akü, vites, şaft, su) veya filtreyi sıfırla.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCat("all");
              }}
              className="mt-3 rounded-full border border-[#2A2A2A] bg-white px-4 py-1.5 text-xs font-bold text-[#090C1D]"
            >
              Tüm 12 Arızayı Göster
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-[#E8E8E8]">
            {filtered.map((row, idx) => {
              const cat = CATEGORY_META[row.category];
              return (
                <li key={row.slug} className={idx % 2 === 1 ? "bg-[#F8F9FA]" : "bg-white"}>
                  <Link
                    href={`/ariza/${row.slug}`}
                    className="group flex flex-col gap-2.5 px-4 py-4 transition-colors hover:bg-[#EFF8FF]/50 sm:flex-row sm:items-center sm:justify-between sm:px-5"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                      <span
                        className={cn(
                          "inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.05em] sm:w-36",
                          cat.pillClass
                        )}
                      >
                        <span className={cn("h-2 w-2 rounded-full", cat.dotClass)} />
                        {row.shortTag}
                      </span>

                      <div className="text-sm sm:text-[15px]">
                        <span className="font-bold text-[#090C1D] group-hover:text-[#0369A1]">
                          {row.trigger}
                        </span>{" "}
                        <span className="text-[#646464]">— {row.triggerDetail}</span>
                      </div>
                    </div>

                    <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[#D4D4D4] bg-white px-3.5 py-1 text-xs font-bold text-[#090C1D] transition-all group-hover:border-[#0091FF] group-hover:text-[#0369A1]">
                      Sayfa {row.pageNum}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
