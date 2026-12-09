"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  GraduationCap,
  LayoutGrid,
  MessageSquareText,
  Printer,
  RotateCcw,
  Rows3,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { RichText } from "@/components/rich-text";
import {
  SPARE_PART_GROUPS,
  TEN_CRITICAL_SPARES,
  TOOL_MODULE_GROUPS,
  type ChecklistGroup,
  type CriticalSpareCard,
} from "@/data/bagaj-listesi";
import { FITMENT_META } from "@/data/muadil-parcalar";
import { cn, normalizeTR } from "@/lib/utils";

const STORAGE_KEY = "kia-besta-bagaj-checklist-v1";
const CHANGE_EVENT = "kia-besta-checklist-change";
const EMPTY_JSON = "{}";

function parseBoolMap(raw: string): Record<string, boolean> {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (parsed !== null && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as Record<string, boolean>;
    }
    return {};
  } catch {
    return {};
  }
}

function shouldShowChipLabel(label: string, code: string): boolean {
  const normLabel = normalizeTR(label.trim());
  const normCode = normalizeTR(code.trim());
  if (!normLabel) return false;
  return !normCode.includes(normLabel);
}

function subscribeChecklist(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getChecklistSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) || EMPTY_JSON;
  } catch {
    return EMPTY_JSON;
  }
}

function getServerSnapshot(): string {
  return EMPTY_JSON;
}

function subscribeHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  window.addEventListener("popstate", callback);
  return () => {
    window.removeEventListener("hashchange", callback);
    window.removeEventListener("popstate", callback);
  };
}

function getHashSnapshot(): string {
  return window.location.hash.replace(/^#/, "");
}

function getServerHashSnapshot(): string {
  return "";
}

const THEME_STYLES: Record<
  ChecklistGroup["theme"],
  { dot: string; pill: string; ring: string }
> = {
  red: {
    dot: "bg-[#DC2626]",
    pill: "border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]",
    ring: "border-[#DC2626]",
  },
  amber: {
    dot: "bg-[#D97706]",
    pill: "border-[#FDE68A] bg-[#FFFBEB] text-[#92400E]",
    ring: "border-[#D97706]",
  },
  blue: {
    dot: "bg-[#0091FF]",
    pill: "border-[#BAE6FD] bg-[#EFF8FF] text-[#0369A1]",
    ring: "border-[#0091FF]",
  },
  teal: {
    dot: "bg-[#16C0A4]",
    pill: "border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]",
    ring: "border-[#16C0A4]",
  },
  violet: {
    dot: "bg-[#6647F0]",
    pill: "border-[#DDD6FE] bg-[#F3F0FF] text-[#6647F0]",
    ring: "border-[#6647F0]",
  },
};

export function BagajChecklistClient() {
  const raw = useSyncExternalStore(
    subscribeChecklist,
    getChecklistSnapshot,
    getServerSnapshot
  );
  const activeHash = useSyncExternalStore(
    subscribeHash,
    getHashSnapshot,
    getServerHashSnapshot
  );

  const [viewMode, setViewMode] = useState<"detailed" | "poster">("detailed");
  const [tabOverride, setTabOverride] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const [copyErrorValue, setCopyErrorValue] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const activeTab =
    tabOverride ?? (activeHash === "takim-cantasi" ? "takim-cantasi" : "yedek-parcalar");

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const checked = parseBoolMap(raw);

  const writeState = (updated: Record<string, boolean>) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // Ignore storage restrictions
    }
  };

  const toggle = (id: string, nextVal: boolean) => {
    writeState({ ...checked, [id]: nextVal });
  };

  const toggleMany = (ids: string[], nextVal: boolean) => {
    const updated = { ...checked };
    for (const id of ids) {
      updated[id] = nextVal;
    }
    writeState(updated);
  };

  const resetAll = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // Ignore storage restrictions
    }
  };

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

  const allPartIds = SPARE_PART_GROUPS.flatMap((g) => g.items.map((i) => i.id));
  const allToolIds = TOOL_MODULE_GROUPS.flatMap((g) => g.items.map((i) => i.id));
  const partsDone = allPartIds.filter((id) => checked[id]).length;
  const toolsDone = allToolIds.filter((id) => checked[id]).length;
  const totalItems = allPartIds.length + allToolIds.length;

  const criticalDone = TEN_CRITICAL_SPARES.filter((card) =>
    card.linkedIds.every((id) => Boolean(checked[id]))
  ).length;

  const getCardStatus = (card: CriticalSpareCard) => {
    const doneCount = card.linkedIds.filter((id) => Boolean(checked[id])).length;
    const total = card.linkedIds.length;
    return {
      doneCount,
      total,
      isComplete: doneCount === total,
      isPartial: doneCount > 0 && doneCount < total,
    };
  };

  const renderGrid = (groups: ChecklistGroup[]) => (
    <div className="grid gap-5 md:grid-cols-2">
      {groups.map((group) => {
        const st = THEME_STYLES[group.theme];
        return (
          <div
            key={group.id}
            className="flex flex-col justify-between rounded-[22px] border border-[#E8E8E8] bg-[#F8F9FA] p-4 sm:p-5"
          >
            <div>
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.05em]",
                  st.pill
                )}
              >
                <span className={cn("h-2 w-2 rounded-full", st.dot)} />
                {group.title}
              </span>

              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => {
                  const isDone = Boolean(checked[item.id]);
                  return (
                    <li key={item.id}>
                      <label
                        className={cn(
                          "flex cursor-pointer items-start gap-3 rounded-2xl border bg-white p-3.5 transition-all",
                          isDone
                            ? "border-[#A7F3D0] bg-[#ECFDF5]/60"
                            : "border-[#E8E8E8] hover:border-[#D4D4D4]"
                        )}
                      >
                        <Checkbox
                          checked={isDone}
                          onCheckedChange={(val) => toggle(item.id, Boolean(val))}
                          className="mt-0.5 size-5 rounded-[6px] border-2 border-[#2A2A2A] data-checked:border-[#00C07A] data-checked:bg-[#00C07A]"
                        />
                        <span
                          className={cn(
                            "text-sm leading-relaxed text-[#646464]",
                            isDone && "line-through opacity-75"
                          )}
                        >
                          <RichText text={item.text} />
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>

            {group.spot && (
              <div className="mt-4 rounded-xl border border-[#E8E8E8] bg-white px-3.5 py-2.5 text-center text-xs font-semibold text-[#646464]">
                SABİT YER: {group.spot}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-8 print:space-y-0">
      {/* Synced Top Progress Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[22px] border border-[#A7F3D0] bg-[#ECFDF5] p-4 print:hidden">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            data-testid="critical-progress-pill"
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#00C07A] bg-white px-3 py-1 font-mono text-xs font-bold text-[#047857]"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {`${criticalDone} / ${TEN_CRITICAL_SPARES.length} KRİTİK PARÇA`}
          </span>
          <span
            data-testid="total-progress-pill"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#A7F3D0] bg-white px-3 py-1 font-mono text-xs font-bold text-[#090C1D]"
          >
            {`${partsDone + toolsDone} / ${totalItems} TOPLAM HAZIR`}
          </span>
          <p className="text-xs font-medium text-[#090C1D] sm:text-sm">
            {TEN_CRITICAL_SPARES.length} kritik karttaki işaretler alttaki detaylı listeyle
            eşzamanlı kaydedilir.
          </p>
        </div>

        {(partsDone > 0 || toolsDone > 0) && (
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4D4D4] bg-white px-3 py-1 text-xs font-bold text-[#646464] transition-colors hover:border-[#DC2626] hover:text-[#B91C1C]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            İşaretleri Sıfırla
          </button>
        )}
      </div>

      {/* 10 Critical Spares Visual Showcase */}
      <section
        id="yolda-birakmayacak-10-parca"
        aria-label={`Yolda bırakmayacak ${TEN_CRITICAL_SPARES.length} kritik yedek parça`}
        className="print-bagaj-poster scroll-mt-32 space-y-5 rounded-[24px] border border-[#E8E8E8] bg-[#F8F9FA] p-4 sm:p-6 print:space-y-2.5 print:border-0 print:bg-white print:p-0"
      >
        {/* Print-only Poster Masthead */}
        <div className="hidden items-center justify-between gap-4 border-b-2 border-[#E8E8E8] pb-2.5 print:flex">
          <div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="rounded-full border border-[#2A2A2A] px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase text-[#090C1D]">
                BAGAJ ACİL DURUM KONTROL POSTERİ
              </span>
              <span className="rounded-full border border-[#BAE6FD] bg-[#EFF8FF] px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase text-[#0369A1]">
                MOTOR: 2.2 DİZEL (MAZDA R2)
              </span>
              <span className="rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase text-[#047857]">
                {TEN_CRITICAL_SPARES.length} KRİTİK YEDEK PARÇA
              </span>
            </div>
            <h2 className="mt-1 font-display text-lg font-extrabold tracking-[-0.03em] text-[#090C1D]">
              1994 KIA BESTA (2.2 MAZDA R2) — YOLDA BIRAKMAYACAK {TEN_CRITICAL_SPARES.length} YEDEK PARÇA
            </h2>
            <p className="text-[10px] text-[#646464]">
              Uzun yol öncesi bagaj kontrolü için her kartın sağ üstündeki kutuyu işaretle. •
              Doğrulanmış OEM / Muadil Kodlar
            </p>
          </div>
          <div className="relative h-14 w-28 shrink-0">
            <Image
              src="/images/cover_besta_illustration.png"
              alt="1994 Kia Besta 2.2 Dizel"
              fill
              loading="eager"
              sizes="112px"
              className="object-contain"
            />
          </div>
        </div>

        {/* Interactive Showcase Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E8E8E8] pb-4 lg:flex-row lg:items-end print:hidden">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD] bg-[#EFF8FF] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#0369A1]">
                <span className="h-2 w-2 rounded-full bg-[#0091FF]" />
                YOLDA BIRAKMAYACAK {TEN_CRITICAL_SPARES.length} KRİTİK PARÇA
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#E8E8E8] bg-white px-3 py-1 font-mono text-[11px] font-semibold text-[#646464]">
                Ustaya Göster • Kodu Kopyala
              </span>
            </div>
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[#090C1D]">
              Bagajda Her Zaman Bulunması Gereken {TEN_CRITICAL_SPARES.length} Parça
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[#646464]">
              Bu aracın parçaları her ilçede rafta bulunmaz. Bu {TEN_CRITICAL_SPARES.length} kalem
              bagajında olursa nerede kalırsan kal en yakın tamirciye gidip{" "}
              <strong className="font-semibold text-[#090C1D]">
                &ldquo;parçam hazır, şunu takalım&rdquo;
              </strong>{" "}
              diyebilirsin.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2 lg:flex-nowrap">
            {/* View Mode Toggle (ClickUp Outlined) */}
            <div
              role="group"
              aria-label="Görünüm seçimi"
              className="inline-flex rounded-full border border-[#E8E8E8] bg-white p-1"
            >
              <button
                type="button"
                onClick={() => setViewMode("detailed")}
                aria-pressed={viewMode === "detailed"}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all active:scale-[0.98]",
                  viewMode === "detailed"
                    ? "border border-[#2A2A2A] bg-[#F8F9FA] text-[#090C1D]"
                    : "border border-transparent text-[#646464] hover:text-[#090C1D]"
                )}
              >
                <Rows3 className="h-3.5 w-3.5" />
                Detaylı Kod Kartları
              </button>
              <button
                type="button"
                onClick={() => setViewMode("poster")}
                aria-pressed={viewMode === "poster"}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all active:scale-[0.98]",
                  viewMode === "poster"
                    ? "border border-[#2A2A2A] bg-[#F8F9FA] text-[#090C1D]"
                    : "border border-transparent text-[#646464] hover:text-[#090C1D]"
                )}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                5&apos;li Poster Özeti
              </button>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#2A2A2A] bg-white px-3.5 py-1.5 text-xs font-bold text-[#090C1D] transition-all hover:border-[#6647F0] hover:text-[#6647F0] active:scale-[0.98]"
            >
              <Printer className="h-3.5 w-3.5" />
              Posteri Yazdır
            </button>
          </div>
        </div>

        {/* Live Copy Feedback Line */}
        <div
          aria-live="polite"
          className="flex min-h-[24px] flex-wrap items-center justify-between gap-2 text-xs print:hidden"
        >
          {copiedValue ? (
            <span
              data-testid="bagaj-copy-feedback"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-0.5 font-mono font-bold text-[#047857]"
            >
              <Check className="h-3.5 w-3.5 text-[#00C07A]" />
              Kopyalandı: {copiedValue}
            </span>
          ) : copyErrorValue ? (
            <span
              data-testid="bagaj-copy-error"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-3 py-0.5 font-mono font-bold text-[#92400E]"
            >
              Kopyalanamadı — elle kopyala: {copyErrorValue}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#646464]">
              <Copy className="h-3 w-3 text-[#838383]" />
              Parçacıya WhatsApp&apos;tan atmak için herhangi bir koda tıkla, anında kopyalanır.
            </span>
          )}
          <span className="font-mono text-[11px] font-semibold text-[#838383]">
            Kart kutusunu işaretle → detaylı liste otomatik güncellenir
          </span>
        </div>

        {/* Detailed Code Cards Grid (Screen Detailed Mode Only — Print Always Outputs Crisp 1-Page 5x2 Poster) */}
        {viewMode === "detailed" && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 print:hidden">
            {TEN_CRITICAL_SPARES.map((card) => {
              const { doneCount, total, isComplete, isPartial } = getCardStatus(card);
              const fit = FITMENT_META[card.fitmentStatus];

              return (
                <article
                  key={card.id}
                  data-testid={`critical-card-${card.number}`}
                  className={cn(
                    "flex flex-col justify-between rounded-[24px] border bg-white p-4 transition-all",
                    isComplete
                      ? "border-[#A7F3D0] bg-[#ECFDF5]/35"
                      : "border-[#E8E8E8] hover:border-[#D4D4D4]"
                  )}
                >
                  <div className="space-y-3">
                    {/* Card Top Bar: Outlined Number + Fitment Pill + Synced Checkbox */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] border-2 border-[#2A2A2A] bg-white font-mono text-xs font-extrabold text-[#090C1D]">
                          {card.number}
                        </span>
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.04em]",
                            fit.pillClass
                          )}
                        >
                          <span className={cn("h-1.5 w-1.5 rounded-full", fit.dotClass)} />
                          {fit.shortLabel}
                        </span>
                      </div>

                      <label className="inline-flex cursor-pointer items-center gap-1.5">
                        {total > 1 && (
                          <span
                            data-testid={`card-${card.number}-ratio`}
                            className={cn(
                              "rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold",
                              isComplete
                                ? "border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]"
                                : isPartial
                                  ? "border-[#FDE68A] bg-[#FFFBEB] text-[#92400E]"
                                  : "border-[#E8E8E8] bg-[#F8F9FA] text-[#646464]"
                            )}
                          >
                            {doneCount}/{total}
                          </span>
                        )}
                        <Checkbox
                          checked={isComplete}
                          onCheckedChange={(val) =>
                            toggleMany(card.linkedIds, Boolean(val))
                          }
                          aria-label={`${card.number}. ${card.title} bagajda hazır`}
                          className="size-5 rounded-[6px] border-2 border-[#2A2A2A] data-checked:border-[#00C07A] data-checked:bg-[#00C07A]"
                        />
                      </label>
                    </div>

                    {/* Studio Photo Frame */}
                    <div className="relative h-36 w-full overflow-hidden rounded-[18px] border border-[#E8E8E8] bg-white p-2">
                      <Image
                        src={card.image}
                        alt={`${card.title} — ${card.subtitle}`}
                        fill
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 320px"
                        className="object-contain p-2"
                      />
                    </div>

                    {/* Title & Verified Subtitle */}
                    <div>
                      <h3 className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#090C1D]">
                        {card.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold text-[#646464]">
                        {card.subtitle}
                      </p>
                    </div>

                    {/* Copyable Part Codes */}
                    <div>
                      <p className="mb-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#838383]">
                        BİREBİR PARÇA KODLARI (KOPYALA)
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {card.copyCodes.map((c) => {
                          const chipKey = `${card.id}-${c.label}-${c.code}`;
                          const isCopied = copiedKey === chipKey;
                          const showLabel = shouldShowChipLabel(c.label, c.code);
                          return (
                            <button
                              key={chipKey}
                              type="button"
                              onClick={() => handleCopy(chipKey, c.code)}
                              title={`Kopyala: ${c.code}`}
                              aria-label={`${c.label} ${c.code} kodunu kopyala`}
                              className={cn(
                                "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] transition-all active:scale-[0.97]",
                                isCopied
                                  ? "border-[#00C07A] bg-[#ECFDF5] text-[#047857]"
                                  : "border-[#D4D4D4] bg-[#F8F9FA] text-[#090C1D] hover:border-[#0091FF] hover:bg-white"
                              )}
                            >
                              {showLabel && (
                                <span className="font-semibold text-[#646464]">{c.label}:</span>
                              )}
                              <span className="font-mono font-bold">{c.code}</span>
                              {isCopied && <Check className="h-3 w-3 text-[#00C07A]" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Mechanic Note */}
                    <div className="rounded-[16px] border border-[#BAE6FD] bg-[#EFF8FF]/75 p-2.5 text-xs leading-relaxed text-[#0369A1]">
                      <div className="flex items-start gap-1.5">
                        <MessageSquareText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0091FF]" />
                        <p>
                          <strong className="font-bold text-[#090C1D]">Ustaya Söyle: </strong>
                          {card.mechanicNote}
                        </p>
                      </div>
                    </div>

                    {/* Red Trap Line */}
                    <div className="flex items-start gap-1.5 rounded-[16px] border border-[#FECACA] bg-[#FEF2F2] p-2.5 text-xs leading-relaxed text-[#991B1B]">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DC2626]" />
                      <p>
                        <strong className="font-bold text-[#B91C1C]">Tuzak: </strong>
                        {card.trapWarning}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer Cross-Links */}
                  <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-[#E8E8E8] pt-3 print:hidden">
                    <Link
                      href={`/kendin-yap#${card.diyLessonId}`}
                      className="inline-flex items-center gap-1 rounded-full border border-[#DDD6FE] bg-[#F3F0FF] px-2.5 py-1 text-[11px] font-bold text-[#6647F0] transition-colors hover:border-[#6647F0] hover:bg-white"
                    >
                      <GraduationCap className="h-3 w-3" />
                      Nasıl Değişir?
                    </Link>
                    <Link
                      href={`/ariza/${card.arizaSlug}`}
                      className="inline-flex items-center gap-1 rounded-full border border-[#E8E8E8] bg-[#F8F9FA] px-2.5 py-1 text-[11px] font-bold text-[#090C1D] transition-colors hover:border-[#0091FF] hover:bg-white hover:text-[#0369A1]"
                    >
                      Arıza Rehberi
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* 5-Column Poster Summary Grid (Shown on Screen in Poster Mode & Always Used for 1-Page Landscape Print) */}
        <div
          data-testid="poster-grid"
          className={cn(
            "grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 print:grid print:grid-cols-5 print:gap-2",
            viewMode === "poster" ? "grid" : "hidden"
          )}
        >
          {TEN_CRITICAL_SPARES.map((card) => {
            const { doneCount, total, isComplete, isPartial } = getCardStatus(card);

            return (
              <article
                key={card.id}
                data-testid={`poster-card-${card.number}`}
                className={cn(
                  "flex min-w-0 flex-col justify-between rounded-[20px] border bg-white p-3 text-center transition-all print:break-inside-avoid print:rounded-xl print:p-2",
                  isComplete
                    ? "border-[#A7F3D0] bg-[#ECFDF5]/40"
                    : "border-[#E8E8E8] hover:border-[#D4D4D4]"
                )}
              >
                <div className="min-w-0">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] border-2 border-[#2A2A2A] bg-white font-mono text-[11px] font-extrabold text-[#090C1D]">
                      {card.number}
                    </span>

                    <label className="inline-flex cursor-pointer items-center gap-1">
                      {total > 1 && (
                        <span
                          className={cn(
                            "rounded-full border px-1.5 py-0.5 font-mono text-[9px] font-bold leading-none",
                            isComplete
                              ? "border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]"
                              : isPartial
                                ? "border-[#FDE68A] bg-[#FFFBEB] text-[#92400E]"
                                : "border-[#E8E8E8] bg-[#F8F9FA] text-[#646464]"
                          )}
                        >
                          {doneCount}/{total}
                        </span>
                      )}
                      <Checkbox
                        checked={isComplete}
                        onCheckedChange={(val) =>
                          toggleMany(card.linkedIds, Boolean(val))
                        }
                        aria-label={`${card.number}. ${card.title} poster kontrolü`}
                        className="size-4 rounded-[4px] border-2 border-[#2A2A2A] data-checked:border-[#00C07A] data-checked:bg-[#00C07A]"
                      />
                    </label>
                  </div>

                  <div className="relative mt-2 h-28 w-full overflow-hidden rounded-2xl border border-[#F0F0F0] bg-[#F8F9FA]/50 print:mt-1.5 print:h-24">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      loading="eager"
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 210px"
                      className="object-contain p-2 print:p-1.5"
                    />
                  </div>

                  <h3 className="mt-2 font-display text-xs font-extrabold uppercase tracking-[-0.01em] text-[#090C1D] sm:text-[13px] print:mt-1.5 print:text-[11px]">
                    {card.title}
                  </h3>
                  <p className="mt-1 inline-block max-w-full rounded-full border border-[#E8E8E8] bg-[#F8F9FA] px-2 py-0.5 text-[10px] font-semibold leading-tight text-[#646464] print:text-[9px]">
                    {card.subtitle}
                  </p>
                </div>

                <div className="mt-2.5 flex min-w-0 flex-wrap justify-center gap-1 border-t border-[#F0F0F0] pt-2 print:mt-1.5 print:pt-1.5">
                  {card.copyCodes.slice(0, 2).map((c) => {
                    const chipKey = `p-${card.id}-${c.code}`;
                    const isCopied = copiedKey === chipKey;
                    const showPrefix =
                      c.label === "Üst" ||
                      c.label === "Alt" ||
                      c.label === "11V" ||
                      c.label === "10.5V Erken";
                    return (
                      <button
                        key={chipKey}
                        type="button"
                        onClick={() => handleCopy(chipKey, c.code)}
                        title={`Kopyala: ${c.code}`}
                        aria-label={`${c.label} ${c.code} kodunu kopyala`}
                        className={cn(
                          "max-w-full rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold leading-tight transition-colors print:px-1.5 print:text-[9px]",
                          isCopied
                            ? "border-[#00C07A] bg-[#ECFDF5] text-[#047857]"
                            : "border-[#D4D4D4] bg-white text-[#090C1D] hover:border-[#0091FF]"
                        )}
                      >
                        {showPrefix ? `${c.label}: ${c.code}` : c.code}
                      </button>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>

        {/* Print Footer Tip */}
        <div className="hidden items-center justify-between gap-4 border-t border-[#E8E8E8] pt-2 font-mono text-[9px] text-[#646464] print:flex">
          <span className="shrink-0">
            KIA BESTA 2.2D (1994) • MAZDA R2 MOTOR • BAGAJ ACİL DURUM YEDEK PARÇA KARTI
          </span>
          <span className="text-right">
            Yola çıkmadan kayış gerginliğini, hortum kelepçelerini ve 0.9 Bar kapağı kontrol et.
          </span>
        </div>
      </section>

      {/* Detailed Categorized Checklist Tabs (Synced with 10-Card Store) */}
      <div id="takim-cantasi" className="scroll-mt-32 print:hidden">
        <Tabs
          value={activeTab}
          onValueChange={(val) => setTabOverride(String(val))}
          className="w-full"
        >
          <TabsList className="h-auto w-full flex-wrap justify-start gap-2 rounded-full border border-[#E8E8E8] bg-[#F8F9FA] p-1.5 sm:w-fit">
            <TabsTrigger
              value="yedek-parcalar"
              className="rounded-full px-4 py-2 text-xs font-bold data-active:border-[#2A2A2A] data-active:bg-white data-active:text-[#090C1D] sm:text-sm"
            >
              1. Detaylı Yedek Parça Listesi ({partsDone}/{allPartIds.length})
            </TabsTrigger>
            <TabsTrigger
              value="takim-cantasi"
              className="rounded-full px-4 py-2 text-xs font-bold data-active:border-[#2A2A2A] data-active:bg-white data-active:text-[#090C1D] sm:text-sm"
            >
              2. Modüler Takım Çantası ({toolsDone}/{allToolIds.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="yedek-parcalar" className="mt-5">
            {renderGrid(SPARE_PART_GROUPS)}
          </TabsContent>

          <TabsContent value="takim-cantasi" className="mt-5 space-y-5">
            <div className="rounded-2xl border border-[#BAE6FD] bg-[#EFF8FF] p-4 text-sm text-[#0369A1]">
              <strong className="font-bold">Düzen Kuralı:</strong> Tek dev karışık takım kutusu yerine
              her grubu kendi bez rulosunda veya kapaklı kutusunda tut; işi biten anahtar yerine dönsün.
            </div>
            {renderGrid(TOOL_MODULE_GROUPS)}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
