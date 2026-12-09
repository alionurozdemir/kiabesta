"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Check,
  Clock,
  Copy,
  Flame,
  Sparkles,
  Wrench,
} from "lucide-react";
import { RichText } from "@/components/rich-text";
import {
  YENILEME_CATEGORY_META,
  YENILEME_ITEMS,
  type YenilemeCategory,
} from "@/data/yenileme";
import { cn } from "@/lib/utils";

const TIER_STYLES = {
  emerald: "border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]",
  blue: "border-[#BAE6FD] bg-[#EFF8FF] text-[#0369A1]",
  amber: "border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]",
} as const;

const FILTER_OPTIONS: {
  key: "all" | YenilemeCategory;
  label: string;
  dot?: string;
}[] = [
  { key: "all", label: `Tümü (${YENILEME_ITEMS.length})` },
  {
    key: "kozmetik",
    label: YENILEME_CATEGORY_META.kozmetik.label,
    dot: YENILEME_CATEGORY_META.kozmetik.dot,
  },
  {
    key: "elektrik",
    label: YENILEME_CATEGORY_META.elektrik.label,
    dot: YENILEME_CATEGORY_META.elektrik.dot,
  },
  {
    key: "sensor",
    label: YENILEME_CATEGORY_META.sensor.label,
    dot: YENILEME_CATEGORY_META.sensor.dot,
  },
];

export function YenilemeClient() {
  const [activeCat, setActiveCat] = useState<"all" | YenilemeCategory>("all");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [copyErrorValue, setCopyErrorValue] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async (value: string) => {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const ta = document.createElement("textarea");
        ta.value = value;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }

    if (timerRef.current) clearTimeout(timerRef.current);
    if (ok) {
      setCopyErrorValue(null);
      setCopiedCode(value);
      timerRef.current = setTimeout(() => setCopiedCode(null), 1800);
    } else {
      setCopiedCode(null);
      setCopyErrorValue(value);
      timerRef.current = setTimeout(() => setCopyErrorValue(null), 2600);
    }
  };

  const filtered =
    activeCat === "all"
      ? YENILEME_ITEMS
      : YENILEME_ITEMS.filter((item) => item.category === activeCat);

  const readyItems = filtered.filter((i) => i.status === "hazir");
  const plannedItems = filtered.filter((i) => i.status === "yakinda");

  return (
    <div className="space-y-8">
      {/* Screen-reader & fallback copy status */}
      <div className="sr-only" role="status" aria-live="polite">
        {copiedCode
          ? `Kopyalandı: ${copiedCode}`
          : copyErrorValue
            ? `Kopyalanamadı — elle kopyala: ${copyErrorValue}`
            : ""}
      </div>

      {copyErrorValue && (
        <div
          role="alert"
          className="rounded-2xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-2.5 text-xs font-semibold text-[#B91C1C]"
        >
          Tarayıcı otomatik kopyalamaya izin vermedi — elle kopyala:{" "}
          <span className="font-mono font-bold">{copyErrorValue}</span>
        </div>
      )}

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {FILTER_OPTIONS.map((opt) => {
          const active = activeCat === opt.key;
          return (
            <button
              key={opt.key}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveCat(opt.key)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all active:scale-[0.98]",
                active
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

      {/* Ready Guides */}
      {readyItems.map((item) => {
        const catMeta = YENILEME_CATEGORY_META[item.category];
        return (
          <article
            key={item.id}
            id={item.id}
            className="scroll-mt-32 space-y-6 rounded-[24px] border border-[#E8E8E8] bg-[#F8F9FA] p-5 sm:p-7"
          >
            {/* Card Header */}
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em]",
                      catMeta.badge
                    )}
                  >
                    <span className={cn("h-1.5 w-1.5 rounded-full", catMeta.dot)} />
                    {catMeta.label}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#047857]">
                    <Check className="h-3 w-3" />
                    UYGULAMAYA HAZIR
                  </span>
                </div>

                <h2 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[#090C1D] sm:text-3xl">
                  {item.title}
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-[#646464]">
                  {item.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#646464]">
                {item.duration && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E8E8] bg-white px-3 py-1">
                    <Clock className="h-3.5 w-3.5 text-[#838383]" />
                    {item.duration}
                  </span>
                )}
                {item.costHint && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E8E8] bg-white px-3 py-1 font-mono text-[11px] font-bold text-[#090C1D]">
                    {item.costHint}
                  </span>
                )}
              </div>
            </div>

            {/* 3 Verified Products Grid */}
            {item.products && item.products.length > 0 && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.07em] text-[#838383]">
                    TÜRKİYE&apos;DE BULUNAN {item.products.length} FİYAT-PERFORMANS SPREY BOYA
                  </p>
                  <span className="font-mono text-[11px] text-[#838383]">
                    Koda tıkla, kopyala
                  </span>
                </div>

                <div className="grid gap-3 md:grid-cols-3">
                  {item.products.map((prod, idx) => (
                    <div
                      key={prod.fullName}
                      className="flex flex-col justify-between gap-3 rounded-[20px] border border-[#E8E8E8] bg-white p-4"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#2A2A2A] bg-white font-display text-xs font-extrabold text-[#090C1D]">
                            {idx + 1}
                          </span>
                          <span
                            className={cn(
                              "inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.05em]",
                              TIER_STYLES[prod.tierTone]
                            )}
                          >
                            {prod.tierLabel}
                          </span>
                        </div>

                        <div>
                          <h3 className="font-display text-base font-extrabold tracking-[-0.02em] text-[#090C1D]">
                            {prod.fullName}
                          </h3>
                          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                            <span className="inline-flex items-center gap-1 rounded-full border border-[#E8E8E8] bg-[#F8F9FA] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#202020]">
                              <Flame className="h-3 w-3 text-[#D97706]" />
                              {prod.tempRating}
                            </span>
                            <span className="inline-flex items-center rounded-full border border-[#E8E8E8] bg-[#F8F9FA] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#646464]">
                              {prod.priceRange}
                            </span>
                          </div>
                        </div>

                        <p className="text-xs leading-relaxed text-[#646464]">
                          {prod.whyChoose}
                        </p>
                      </div>

                      <div className="space-y-1.5 border-t border-[#E8E8E8] pt-3">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#838383]">
                          ARAMA / ÜRÜN KODU
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {prod.codes.map((c) => {
                            const isCopied = copiedCode === c.code;
                            return (
                              <button
                                key={`${prod.brand}-${c.code}`}
                                type="button"
                                onClick={() => handleCopy(c.code)}
                                title={`Kopyala: ${c.code}`}
                                aria-label={`Kodu kopyala: ${c.code}`}
                                className={cn(
                                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-bold transition-all active:scale-[0.98]",
                                  isCopied
                                    ? "border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]"
                                    : "border-[#D4D4D4] bg-[#F8F9FA] text-[#090C1D] hover:border-[#0091FF] hover:bg-[#EFF8FF] hover:text-[#0369A1]"
                                )}
                              >
                                {c.label && (
                                  <span className="font-sans text-[10px] font-semibold text-[#646464]">
                                    {c.label}:
                                  </span>
                                )}
                                <span>{c.code}</span>
                                {isCopied ? (
                                  <span className="inline-flex items-center gap-1 font-sans text-[10px] font-bold">
                                    <Check className="h-3 w-3 shrink-0" />
                                    Kopyalandı
                                  </span>
                                ) : (
                                  <Copy className="h-3 w-3 shrink-0 text-[#838383]" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Required Materials */}
            {item.materials && item.materials.length > 0 && (
              <div className="rounded-[18px] border border-[#E8E8E8] bg-white p-4">
                <p className="mb-2.5 flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.07em] text-[#838383]">
                  <Wrench className="h-3.5 w-3.5" />
                  YANINDA BULUNSUN
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.materials.map((m) => (
                    <span
                      key={m}
                      className="inline-flex items-center rounded-full border border-[#E8E8E8] bg-[#F8F9FA] px-3 py-1 text-xs font-semibold text-[#202020]"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* 4 Step Cards */}
            {item.steps && item.steps.length > 0 && (
              <div className="space-y-2.5">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.07em] text-[#838383]">
                  ADIM ADIM UYGULAMA ({item.steps.length} ADIM)
                </p>
                <ol className="grid gap-3 md:grid-cols-2">
                  {item.steps.map((step, idx) => (
                    <li
                      key={step.action}
                      className="flex items-start gap-3.5 rounded-[20px] border border-[#E8E8E8] bg-white p-4"
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#2A2A2A] bg-white font-display text-sm font-extrabold text-[#090C1D]">
                        {idx + 1}
                      </span>
                      <div className="min-w-0 space-y-1">
                        <p className="font-display text-sm font-extrabold text-[#090C1D]">
                          {step.action}
                        </p>
                        <p className="text-xs leading-relaxed text-[#646464]">
                          <RichText text={step.detail} />
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Engine Safety Warning */}
            {item.neverDoItems && item.neverDoItems.length > 0 && (
              <div className="rounded-[20px] border border-[#FECACA] bg-[#FEF2F2] p-4 sm:p-5">
                <div className="mb-3 flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#FCA5A5] bg-white text-[#DC2626]">
                    <AlertTriangle className="h-4 w-4" />
                  </span>
                  <p className="font-mono text-xs font-extrabold uppercase tracking-[0.06em] text-[#B91C1C]">
                    {item.neverDoTitle}
                  </p>
                </div>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {item.neverDoItems.map((row) => (
                    <li
                      key={row.target}
                      className="rounded-[14px] border border-[#FECACA] bg-white px-3.5 py-2.5 text-xs"
                    >
                      <p className="font-bold text-[#090C1D]">{row.target}</p>
                      <p className="mt-0.5 text-[#646464]">{row.reason}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        );
      })}

      {/* Planned / Upcoming Upgrades */}
      {plannedItems.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#6647F0]" />
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.07em] text-[#838383]">
              SIRADAKİ MODİFİKASYON &amp; REVİZYON BAŞLIKLARI (HAZIR ALTYAPI)
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {plannedItems.map((item) => {
              const catMeta = YENILEME_CATEGORY_META[item.category];
              return (
                <div
                  key={item.id}
                  id={item.id}
                  className="scroll-mt-32 space-y-3 rounded-[22px] border border-dashed border-[#D4D4D4] bg-[#F8F9FA] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.06em]",
                        catMeta.badge
                      )}
                    >
                      <span className={cn("h-1.5 w-1.5 rounded-full", catMeta.dot)} />
                      {catMeta.label}
                    </span>
                    <span className="rounded-full border border-[#E8E8E8] bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.05em] text-[#838383]">
                      SIRADA
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#090C1D]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#646464]">
                      {item.subtitle}
                    </p>
                  </div>

                  {item.plannedBullets && (
                    <ul className="space-y-1.5 border-t border-[#E8E8E8] pt-3">
                      {item.plannedBullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#646464]"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B3B3B3]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
