"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Copy,
  Search,
  ShieldAlert,
  X,
} from "lucide-react";
import { getArizaBySlug } from "@/data/arizalar";
import {
  FITMENT_META,
  MUADIL_PARCALAR,
  PART_CATEGORY_META,
  PART_CATEGORY_ORDER,
  type FitmentStatus,
  type MuadilParca,
  type PartCategoryKey,
} from "@/data/muadil-parcalar";
import { Input } from "@/components/ui/input";
import { RichText } from "@/components/rich-text";
import { cn, normalizeTR } from "@/lib/utils";

function compactCode(input: string): string {
  return input.replace(/[\s\-/.]+/g, "");
}

function expandCodeVariants(code: string): string[] {
  const m = /^([A-Za-z0-9-]+?)([A-Za-z](?:\/[A-Za-z])+)$/.exec(code.trim());
  if (!m) return [code];
  const stem = m[1];
  const suffixes = m[2].split("/");
  return [code, ...suffixes.map((s) => `${stem}${s}`)];
}

function tokenMatches(text: string, compactText: string, token: string): boolean {
  if (text.includes(token)) return true;
  const compactTok = compactCode(token);
  if (compactTok.length >= 3 && /\d/.test(compactTok)) {
    return compactText.includes(compactTok);
  }
  return false;
}

function matchesQuery(text: string, compactText: string, normalizedQuery: string): boolean {
  if (text.includes(normalizedQuery)) return true;

  const compactQ = compactCode(normalizedQuery);
  if (compactQ.length >= 3 && /\d/.test(compactQ) && compactText.includes(compactQ)) {
    return true;
  }

  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  if (tokens.length > 1) {
    return tokens.every((tok) => tokenMatches(text, compactText, tok));
  }
  return false;
}

function buildMainHaystack(part: MuadilParca): string {
  return normalizeTR(
    [
      part.name,
      part.shortSpec,
      PART_CATEGORY_META[part.category].label,
      FITMENT_META[part.fitment].label,
      part.specs,
      part.checkNote,
      ...part.oemCodes.flatMap((o) => [
        o.maker,
        ...expandCodeVariants(o.code),
        o.note ?? "",
      ]),
      ...part.equivalents.flatMap((e) => [
        e.brand,
        ...expandCodeVariants(e.code),
        e.note ?? "",
      ]),
      ...part.donors,
    ].join(" ")
  );
}

interface IndexedPart {
  part: MuadilParca;
  mainText: string;
  mainCompact: string;
  combinedText: string;
  combinedCompact: string;
}

const INDEXED_PARTS: IndexedPart[] = MUADIL_PARCALAR.map((part) => {
  const mainText = buildMainHaystack(part);
  const trapText = part.trapWarning ? normalizeTR(part.trapWarning) : "";
  const combinedText = trapText ? `${mainText} ${trapText}` : mainText;
  return {
    part,
    mainText,
    mainCompact: compactCode(mainText),
    combinedText,
    combinedCompact: compactCode(combinedText),
  };
});

function ArizaParamSync({
  onArizaSlug,
}: {
  onArizaSlug: (slug: string | null) => void;
}) {
  const searchParams = useSearchParams();
  const arizaParam = searchParams.get("ariza");

  useEffect(() => {
    if (arizaParam && getArizaBySlug(arizaParam)) {
      onArizaSlug(arizaParam);
    } else {
      onArizaSlug(null);
    }
  }, [arizaParam, onArizaSlug]);

  return null;
}

export function MuadilParcalarClient() {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<"all" | PartCategoryKey>("all");
  const [activeFitment, setActiveFitment] = useState<"all" | FitmentStatus>("all");
  const [activeArizaSlug, setActiveArizaSlug] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const [copyErrorValue, setCopyErrorValue] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const clearArizaFilter = useCallback(() => {
    setActiveArizaSlug(null);
    if (typeof window !== "undefined" && window.location.search.includes("ariza=")) {
      window.history.replaceState(null, "", "/muadil-parcalar");
    }
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleArizaFromUrl = useCallback((slug: string | null) => {
    setActiveArizaSlug(slug);
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<PartCategoryKey, number> = {
      filtre: 0,
      sogutma: 0,
      "kayis-triger": 0,
      "yakit-elektrik": 0,
      aktarma: 0,
      fren: 0,
    };
    for (const part of MUADIL_PARCALAR) {
      counts[part.category] += 1;
    }
    return counts;
  }, []);

  const activeAriza = activeArizaSlug ? getArizaBySlug(activeArizaSlug) : undefined;

  const filtered = useMemo(() => {
    const q = normalizeTR(query.trim());
    return INDEXED_PARTS.flatMap((entry) => {
      const { part } = entry;
      if (activeArizaSlug && part.relatedArizaSlug !== activeArizaSlug) return [];
      if (activeCat !== "all" && part.category !== activeCat) return [];
      if (activeFitment !== "all" && part.fitment !== activeFitment) return [];
      if (!q) return [{ part, matchedInTrapOnly: false }];

      const mainHit = matchesQuery(entry.mainText, entry.mainCompact, q);
      if (mainHit) return [{ part, matchedInTrapOnly: false }];

      if (part.trapWarning) {
        const combinedHit = matchesQuery(entry.combinedText, entry.combinedCompact, q);
        if (combinedHit) return [{ part, matchedInTrapOnly: true }];
      }
      return [];
    });
  }, [query, activeCat, activeFitment, activeArizaSlug]);

  const handleCopy = async (key: string, value: string) => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const ta = document.createElement("textarea");
        ta.value = value;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        copied = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setCopiedKey(key);
      setCopiedValue(value);
      setCopyErrorValue(null);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedKey(null);
        setCopiedValue(null);
      }, 1800);
    } else {
      setCopiedKey(null);
      setCopiedValue(null);
      setCopyErrorValue(value);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopyErrorValue(null);
      }, 2800);
    }
  };

  const resetFilters = () => {
    setQuery("");
    setActiveCat("all");
    setActiveFitment("all");
    clearArizaFilter();
  };

  return (
    <section aria-label="1994 Kia Besta muadil parça arama ve tablosu" className="space-y-5">
      <Suspense fallback={null}>
        <ArizaParamSync onArizaSlug={handleArizaFromUrl} />
      </Suspense>

      {/* Active Related-Fault Filter Banner (when deep-linked via ?ariza=slug) */}
      {activeAriza && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[20px] border border-[#BAE6FD] bg-[#EFF8FF] px-4 py-3 text-xs text-[#0369A1]">
          <p className="font-medium text-[#090C1D]">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.04em] text-[#0369A1]">
              SAYFA {activeAriza.pageNum} FİLTRESİ:{" "}
            </span>
            {activeAriza.title} ile ilgili parçalar gösteriliyor.
          </p>
          <button
            type="button"
            onClick={clearArizaFilter}
            className="inline-flex items-center gap-1 rounded-full border border-[#0091FF] bg-white px-3 py-1 text-xs font-bold text-[#0369A1] hover:bg-[#EFF8FF]"
          >
            Tüm {MUADIL_PARCALAR.length} Parçayı Göster
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Search + Filters Box */}
      <div className="space-y-4 rounded-[24px] border border-[#E8E8E8] bg-[#F8F9FA] p-4 sm:p-5">
        {/* Live Turkish Search Input */}
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#838383]" />
          <Input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (activeArizaSlug) clearArizaFilter();
            }}
            placeholder='Parça, OEM kodu, muadil marka veya ortak araç ara... (örn: "W 811/80", "E2200", "termostat", "GUMZ-9", "Sportage")'
            className="h-12 rounded-full border-[#E8E8E8] bg-white pl-11 pr-10 text-sm text-[#090C1D] placeholder:text-[#838383] focus-visible:border-[#0091FF]"
            aria-label="Muadil parça veya kod ara"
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

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            aria-pressed={activeCat === "all" && !activeArizaSlug}
            onClick={() => {
              setActiveCat("all");
              if (activeArizaSlug) clearArizaFilter();
            }}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all active:scale-[0.98]",
              activeCat === "all" && !activeArizaSlug
                ? "border-[#2A2A2A] bg-white text-[#090C1D] ring-2 ring-[#090C1D]/10"
                : "border-[#E8E8E8] bg-white text-[#646464] hover:border-[#D4D4D4] hover:text-[#090C1D]"
            )}
          >
            Tümü ({MUADIL_PARCALAR.length})
          </button>

          {PART_CATEGORY_ORDER.map((catKey) => {
            const meta = PART_CATEGORY_META[catKey];
            const isActive = activeCat === catKey;
            return (
              <button
                key={catKey}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActiveCat(catKey);
                  if (activeArizaSlug) clearArizaFilter();
                }}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all active:scale-[0.98]",
                  isActive
                    ? "border-[#2A2A2A] bg-white text-[#090C1D] ring-2 ring-[#090C1D]/10"
                    : "border-[#E8E8E8] bg-white text-[#646464] hover:border-[#D4D4D4] hover:text-[#090C1D]"
                )}
              >
                <span className={cn("h-2 w-2 rounded-full", meta.dotClass)} />
                {meta.shortLabel} ({categoryCounts[catKey]})
              </button>
            );
          })}
        </div>

        {/* Fitment Filter + Live Counter / Copy Feedback */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E8E8E8] pt-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#838383]">
              UYUM SEVİYESİ:
            </span>
            {(["all", "birebir", "teyitli"] as const).map((fitKey) => {
              const isActive = activeFitment === fitKey;
              const label =
                fitKey === "all" ? "Tümü" : FITMENT_META[fitKey].label;
              const dotClass =
                fitKey === "all" ? undefined : FITMENT_META[fitKey].dotClass;
              return (
                <button
                  key={fitKey}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    setActiveFitment(fitKey);
                    if (activeArizaSlug) clearArizaFilter();
                  }}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-all active:scale-[0.98]",
                    isActive
                      ? "border-[#2A2A2A] bg-white text-[#090C1D]"
                      : "border-[#E8E8E8] bg-white/70 text-[#646464] hover:border-[#D4D4D4] hover:text-[#090C1D]"
                  )}
                >
                  {dotClass && <span className={cn("h-2 w-2 rounded-full", dotClass)} />}
                  {label}
                </button>
              );
            })}
          </div>

          <p
            aria-live="polite"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#646464]"
          >
            {copiedValue ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-2.5 py-0.5 text-[#047857]">
                <Check className="h-3 w-3 text-[#00C07A]" />
                Kopyalandı: {copiedValue}
              </span>
            ) : copyErrorValue ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-2.5 py-0.5 text-[#92400E]">
                Kopyalanamadı — elle kopyala: {copyErrorValue}
              </span>
            ) : (
              <>
                <span>
                  <span className="font-bold text-[#090C1D]">{filtered.length}</span> /{" "}
                  {MUADIL_PARCALAR.length} parça
                </span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <Copy className="h-3 w-3 text-[#838383]" />
                  Koda tıkla, kopyala
                </span>
              </>
            )}
          </p>
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-[24px] border border-[#E8E8E8] bg-white px-6 py-12 text-center">
          <p className="text-sm font-bold text-[#090C1D]">
            {query.trim()
              ? `“${query.trim()}” için bu filtrede eşleşen bir parça veya kod bulunamadı.`
              : "Seçtiğin kategori ve uyum filtresiyle eşleşen parça bulunamadı."}
          </p>
          <p className="mt-1 text-xs text-[#646464]">
            Parça adını, marka kodunu (örn: &ldquo;PP 922&rdquo;, &ldquo;GUMZ-9&rdquo;, &ldquo;GWMZ-30A&rdquo;) veya ortak aracı (&ldquo;Mazda E2200&rdquo;, &ldquo;Sportage&rdquo;) yazarak tekrar dene ya da filtreleri sıfırla.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-full border-2 border-[#2A2A2A] bg-white px-4 py-1.5 text-xs font-bold text-[#090C1D] hover:border-[#0091FF] hover:text-[#0369A1]"
          >
            Tüm {MUADIL_PARCALAR.length} Parçayı Göster
          </button>
        </div>
      ) : (
        <>
          {/* Desktop Structured Comparison Table (lg+) */}
          <div className="hidden overflow-hidden rounded-[24px] border border-[#E8E8E8] bg-white lg:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E8E8E8] bg-[#F8F9FA] font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#838383]">
                  <th scope="col" className="w-[21%] px-4 py-3.5 xl:px-5">
                    Parça &amp; Ölçü
                  </th>
                  <th scope="col" className="w-[41%] px-4 py-3.5">
                    OEM &amp; Doğrulanmış Muadil Kodları
                  </th>
                  <th scope="col" className="w-[15%] px-3.5 py-3.5 xl:px-4">
                    Ortak Araçlar
                  </th>
                  <th scope="col" className="w-[23%] px-4 py-3.5 xl:px-5">
                    Kontrol &amp; Yanlış Parça Uyarısı
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E8E8]">
                {filtered.map(({ part, matchedInTrapOnly }, idx) => {
                  const cat = PART_CATEGORY_META[part.category];
                  const fit = FITMENT_META[part.fitment];
                  const relatedAriza = part.relatedArizaSlug
                    ? getArizaBySlug(part.relatedArizaSlug)
                    : undefined;

                  return (
                    <tr
                      key={part.id}
                      className={cn(
                        "align-top transition-colors hover:bg-[#EFF8FF]/30",
                        idx % 2 === 1 ? "bg-[#F8F9FA]/55" : "bg-white"
                      )}
                    >
                      {/* Col 1: Part Name, Badges, Specs, Related Fault */}
                      <td className="space-y-2.5 px-4 py-4 xl:px-5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.05em]",
                              cat.pillClass
                            )}
                          >
                            <span className={cn("h-1.5 w-1.5 rounded-full", cat.dotClass)} />
                            {cat.shortLabel}
                          </span>
                          <span
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.04em]",
                              fit.pillClass
                            )}
                          >
                            <span className={cn("h-1.5 w-1.5 rounded-full", fit.dotClass)} />
                            {fit.label}
                          </span>
                        </div>

                        <h3 className="font-display text-[15px] font-extrabold leading-snug text-[#090C1D]">
                          {part.name}
                        </h3>

                        <p className="text-xs leading-relaxed text-[#646464]">
                          <RichText text={part.specs} />
                        </p>

                        {relatedAriza && (
                          <Link
                            href={`/ariza/${relatedAriza.slug}`}
                            className="inline-flex items-center gap-1 rounded-full border border-[#BAE6FD] bg-[#EFF8FF] px-2.5 py-1 text-[11px] font-bold text-[#0369A1] transition-colors hover:border-[#0091FF] hover:bg-white"
                          >
                            Sayfa {relatedAriza.pageNum} Rehberi
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        )}
                      </td>

                      {/* Col 2: OEM + Verified Equivalents (Clickable to Copy) */}
                      <td className="space-y-3 px-4 py-4">
                        <div>
                          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#838383]">
                            OEM KODLARI
                          </span>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {part.oemCodes.map((oem) => {
                              const chipKey = `${part.id}-oem-${oem.maker}-${oem.code}`;
                              const isCopied = copiedKey === chipKey;
                              return (
                                <button
                                  key={chipKey}
                                  type="button"
                                  onClick={() => handleCopy(chipKey, oem.code)}
                                  title={`Kopyala: ${oem.code}`}
                                  aria-label={`${oem.maker} ${oem.code} OEM kodunu kopyala`}
                                  className={cn(
                                    "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[11px] font-semibold transition-all active:scale-[0.97]",
                                    isCopied
                                      ? "border-[#00C07A] bg-[#ECFDF5] text-[#047857]"
                                      : "border-[#D4D4D4] bg-[#F8F9FA] text-[#090C1D] hover:border-[#0091FF] hover:bg-white"
                                  )}
                                >
                                  <span className="text-[10px] font-medium text-[#646464]">
                                    {oem.maker}
                                  </span>
                                  <span>{oem.code}</span>
                                  {oem.note && (
                                    <span className="text-[10px] font-normal text-[#838383]">
                                      ({oem.note})
                                    </span>
                                  )}
                                  {isCopied && <Check className="h-3 w-3 text-[#00C07A]" />}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div>
                          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#838383]">
                            DOĞRULANMIŞ MUADİLLER
                          </span>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {part.equivalents.map((eq) => {
                              const chipKey = `${part.id}-eq-${eq.brand}-${eq.code}-${eq.note ?? ""}`;
                              const isCopied = copiedKey === chipKey;
                              return (
                                <button
                                  key={chipKey}
                                  type="button"
                                  onClick={() =>
                                    handleCopy(chipKey, `${eq.brand} ${eq.code}`)
                                  }
                                  title={`Kopyala: ${eq.brand} ${eq.code}`}
                                  aria-label={`${eq.brand} ${eq.code} muadil kodunu kopyala`}
                                  className={cn(
                                    "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] transition-all active:scale-[0.97]",
                                    isCopied
                                      ? "border-[#00C07A] bg-[#ECFDF5] text-[#047857]"
                                      : "border-[#E8E8E8] bg-white text-[#090C1D] hover:border-[#0091FF] hover:bg-[#EFF8FF]/40"
                                  )}
                                >
                                  <span className="font-semibold text-[#646464]">
                                    {eq.brand}
                                  </span>
                                  <span className="font-mono font-bold">{eq.code}</span>
                                  {eq.note && (
                                    <span className="text-[10px] text-[#838383]">
                                      ({eq.note})
                                    </span>
                                  )}
                                  {isCopied && <Check className="h-3 w-3 text-[#00C07A]" />}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </td>

                      {/* Col 3: Donor Vehicles */}
                      <td className="px-3.5 py-4 xl:px-4">
                        <ul className="space-y-1.5 text-xs leading-snug text-[#646464]">
                          {part.donors.map((donor) => (
                            <li key={donor} className="flex items-start gap-1.5">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0091FF]" />
                              <span>{donor}</span>
                            </li>
                          ))}
                        </ul>
                      </td>

                      {/* Col 4: Check Note + Red Trap Warning */}
                      <td className="space-y-2.5 px-4 py-4 xl:px-5">
                        {matchedInTrapOnly && (
                          <div
                            role="alert"
                            className="flex items-center gap-1.5 rounded-2xl border border-[#DC2626] bg-[#FEF2F2] px-2.5 py-1.5 text-[11px] font-bold leading-snug text-[#B91C1C]"
                          >
                            <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                            <span>Aradığın kod YANLIŞ PARÇA uyarısında!</span>
                          </div>
                        )}

                        <p className="text-xs leading-relaxed text-[#202020]">
                          <span className="font-bold text-[#090C1D]">Kontrol: </span>
                          <RichText text={part.checkNote} />
                        </p>

                        {part.trapWarning && (
                          <div className="flex items-start gap-2 rounded-2xl border border-[#FECACA] bg-[#FEF2F2] p-2.5 text-xs leading-relaxed text-[#991B1B]">
                            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DC2626]" />
                            <div>
                              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.04em] text-[#B91C1C]">
                                UYMAZ / TUZAK:{" "}
                              </span>
                              <RichText text={part.trapWarning} />
                            </div>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile & Tablet Stacked Cards (< lg) */}
          <div className="space-y-4 lg:hidden">
            {filtered.map(({ part, matchedInTrapOnly }) => {
              const cat = PART_CATEGORY_META[part.category];
              const fit = FITMENT_META[part.fitment];
              const relatedAriza = part.relatedArizaSlug
                ? getArizaBySlug(part.relatedArizaSlug)
                : undefined;

              return (
                <article
                  key={part.id}
                  className="space-y-3.5 rounded-[22px] border border-[#E8E8E8] bg-white p-4 sm:p-5"
                >
                  {matchedInTrapOnly && (
                    <div
                      role="alert"
                      className="flex items-center gap-2 rounded-2xl border border-[#DC2626] bg-[#FEF2F2] px-3 py-2 text-xs font-bold text-[#B91C1C]"
                    >
                      <ShieldAlert className="h-4 w-4 shrink-0" />
                      <span>Dikkat: Aradığın kod bu parçanın YANLIŞ PARÇA uyarısında geçiyor!</span>
                    </div>
                  )}

                  {/* Card Header */}
                  <div className="space-y-2 border-b border-[#E8E8E8] pb-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.05em]",
                          cat.pillClass
                        )}
                      >
                        <span className={cn("h-1.5 w-1.5 rounded-full", cat.dotClass)} />
                        {cat.label}
                      </span>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.04em]",
                          fit.pillClass
                        )}
                      >
                        <span className={cn("h-1.5 w-1.5 rounded-full", fit.dotClass)} />
                        {fit.label}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-extrabold leading-snug text-[#090C1D]">
                      {part.name}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#646464]">
                      <RichText text={part.specs} />
                    </p>
                  </div>

                  {/* OEM Codes */}
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#838383]">
                      OEM KODLARI
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {part.oemCodes.map((oem) => {
                        const chipKey = `m-${part.id}-oem-${oem.maker}-${oem.code}`;
                        const isCopied = copiedKey === chipKey;
                        return (
                          <button
                            key={chipKey}
                            type="button"
                            onClick={() => handleCopy(chipKey, oem.code)}
                            aria-label={`${oem.maker} ${oem.code} OEM kodunu kopyala`}
                            className={cn(
                              "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-xs font-semibold active:scale-[0.97]",
                              isCopied
                                ? "border-[#00C07A] bg-[#ECFDF5] text-[#047857]"
                                : "border-[#D4D4D4] bg-[#F8F9FA] text-[#090C1D]"
                            )}
                          >
                            <span className="text-[10px] font-medium text-[#646464]">
                              {oem.maker}
                            </span>
                            <span>{oem.code}</span>
                            {oem.note && (
                              <span className="text-[10px] font-normal text-[#838383]">
                                ({oem.note})
                              </span>
                            )}
                            {isCopied && <Check className="h-3 w-3 text-[#00C07A]" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Verified Equivalents */}
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#838383]">
                      DOĞRULANMIŞ MUADİLLER (KOPYALAMAK İÇİN DOKUN)
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {part.equivalents.map((eq) => {
                        const chipKey = `m-${part.id}-eq-${eq.brand}-${eq.code}-${eq.note ?? ""}`;
                        const isCopied = copiedKey === chipKey;
                        return (
                          <button
                            key={chipKey}
                            type="button"
                            onClick={() => handleCopy(chipKey, `${eq.brand} ${eq.code}`)}
                            aria-label={`${eq.brand} ${eq.code} muadil kodunu kopyala`}
                            className={cn(
                              "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs active:scale-[0.97]",
                              isCopied
                                ? "border-[#00C07A] bg-[#ECFDF5] text-[#047857]"
                                : "border-[#E8E8E8] bg-[#F8F9FA] text-[#090C1D]"
                            )}
                          >
                            <span className="font-semibold text-[#646464]">{eq.brand}</span>
                            <span className="font-mono font-bold">{eq.code}</span>
                            {eq.note && (
                              <span className="text-[10px] text-[#838383]">({eq.note})</span>
                            )}
                            {isCopied && <Check className="h-3 w-3 text-[#00C07A]" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Donors */}
                  <div className="rounded-2xl border border-[#E8E8E8] bg-[#F8F9FA] p-3">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#838383]">
                      ORTAK ARAÇLAR
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#202020]">
                      {part.donors.join(" • ")}
                    </p>
                  </div>

                  {/* Check Note */}
                  <p className="text-xs leading-relaxed text-[#202020]">
                    <span className="font-bold text-[#090C1D]">Almadan Önce Kontrol: </span>
                    <RichText text={part.checkNote} />
                  </p>

                  {/* Trap Warning */}
                  {part.trapWarning && (
                    <div className="flex items-start gap-2 rounded-2xl border border-[#FECACA] bg-[#FEF2F2] p-3 text-xs leading-relaxed text-[#991B1B]">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" />
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.04em] text-[#B91C1C]">
                          UYMAZ / TUZAK:{" "}
                        </span>
                        <RichText text={part.trapWarning} />
                      </div>
                    </div>
                  )}

                  {relatedAriza && (
                    <div className="pt-1">
                      <Link
                        href={`/ariza/${relatedAriza.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD] bg-[#EFF8FF] px-3 py-1 text-xs font-bold text-[#0369A1]"
                      >
                        İlgili Arıza: Sayfa {relatedAriza.pageNum} ({relatedAriza.trigger})
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
