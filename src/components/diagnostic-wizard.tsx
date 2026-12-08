"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Compass,
  PackageCheck,
  RotateCcw,
} from "lucide-react";
import { CATEGORY_META, getArizaBySlug } from "@/data/arizalar";
import { getCleanPartLabel, getMuadilParcalarByArizaSlug } from "@/data/muadil-parcalar";
import {
  DIAGNOSTIC_NODES,
  DIAGNOSTIC_START_NODE,
  type DiagnosticNodeId,
  type DiagnosticOption,
  type DiagnosticResult,
} from "@/data/teshis-akisi";
import { RichText } from "@/components/rich-text";
import { cn } from "@/lib/utils";

interface HistoryEntry {
  nodeId: DiagnosticNodeId;
  step: 1 | 2 | 3;
  choiceLabel: string;
}

function formatSayfaDative(pageNum: number): string {
  const lastDigit = pageNum % 10;
  if (lastDigit === 0) {
    const tens = pageNum % 100;
    if (tens === 20 || tens === 50) return `Sayfa ${pageNum}'ye Bak`;
    if (tens === 70 || tens === 80 || tens === 0) return `Sayfa ${pageNum}'e Bak`;
    return `Sayfa ${pageNum}'a Bak`;
  }
  if (lastDigit === 6) return `Sayfa ${pageNum}'ya Bak`;
  if (lastDigit === 9) return `Sayfa ${pageNum}'a Bak`;
  if (lastDigit === 2 || lastDigit === 7) return `Sayfa ${pageNum}'ye Bak`;
  return `Sayfa ${pageNum}'e Bak`;
}

function formatAnchorLabel(anchor?: string): string | null {
  if (!anchor) return null;
  const m = /^adim-(\d+)$/.exec(anchor);
  return m ? `${m[1]}. Adım` : null;
}

export function DiagnosticWizard({ mode = "compact" }: { mode?: "compact" | "full" }) {
  const [currentNodeId, setCurrentNodeId] = useState<DiagnosticNodeId>(DIAGNOSTIC_START_NODE);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [result, setResult] = useState<DiagnosticResult | null>(null);

  const currentNode = DIAGNOSTIC_NODES[currentNodeId];
  const activeStep = result ? 4 : currentNode.step;

  const handleSelect = (option: DiagnosticOption) => {
    const nextHistory: HistoryEntry[] = [
      ...history,
      {
        nodeId: currentNodeId,
        step: currentNode.step,
        choiceLabel: option.shortTrail,
      },
    ];
    setHistory(nextHistory);

    if (option.result) {
      setResult(option.result);
    } else if (option.nextNodeId) {
      setCurrentNodeId(option.nextNodeId);
    }
  };

  const handleBack = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setHistory(history.slice(0, -1));
    setResult(null);
    setCurrentNodeId(prev.nodeId);
  };

  const handleReset = () => {
    setHistory([]);
    setResult(null);
    setCurrentNodeId(DIAGNOSTIC_START_NODE);
  };

  const primaryAriza = result ? getArizaBySlug(result.arizaSlug) : undefined;
  const altAriza = result?.altArizaSlug ? getArizaBySlug(result.altArizaSlug) : undefined;
  const relatedParts = primaryAriza ? getMuadilParcalarByArizaSlug(primaryAriza.slug) : [];
  const primaryCat = primaryAriza ? CATEGORY_META[primaryAriza.category] : undefined;
  const anchorLabel = formatAnchorLabel(result?.anchor);

  return (
    <section
      id="teshis-akisi"
      aria-label="3 soruda arıza bul teşhis akışı"
      className="scroll-mt-24 space-y-4"
    >
      {mode === "compact" && (
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.07em] text-[#838383]">
              3 SORUDA ARIZA BUL — HIZLI TEŞHİS AKIŞI
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#090C1D] sm:text-3xl">
              Ne Olduğunu Bilmiyorsan 3 Soruda Bul
            </h2>
          </div>

          <Link
            href="/ariza-bul"
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#D4D4D4] bg-[#F8F9FA] px-3.5 py-1.5 text-xs font-bold text-[#090C1D] transition-colors hover:border-[#0091FF] hover:bg-white hover:text-[#0369A1]"
          >
            <Compass className="h-3.5 w-3.5 text-[#0091FF]" />
            Tam Ekran Teşhis Sayfası
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      <div className="rounded-[24px] border border-[#E8E8E8] bg-[#F8F9FA] p-4 sm:p-6">
        {/* Top Progress Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8E8E8] pb-4">
          <ol className="flex flex-wrap items-center gap-1.5 sm:gap-2" aria-label="Teşhis adımları">
            {[
              { step: 1, label: "1. Belirti" },
              { step: 2, label: "2. Ayrım" },
              { step: 3, label: "3. Kontrol" },
              { step: 4, label: "Sonuç" },
            ].map((item) => {
              const isDone = activeStep > item.step;
              const isCurrent = activeStep === item.step;
              return (
                <li
                  key={item.step}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.04em] transition-colors",
                    isDone
                      ? "border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]"
                      : isCurrent
                      ? "border-[#BAE6FD] bg-[#EFF8FF] text-[#0369A1]"
                      : "border-[#E8E8E8] bg-white text-[#838383]"
                  )}
                >
                  {isDone ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#00C07A]" />
                  ) : (
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full",
                        isCurrent ? "bg-[#0091FF]" : "bg-[#D4D4D4]"
                      )}
                    />
                  )}
                  {item.label}
                </li>
              );
            })}
          </ol>

          {history.length > 0 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4D4D4] bg-white px-3 py-1 text-xs font-bold text-[#090C1D] transition-all hover:border-[#2A2A2A] active:scale-[0.98]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Geri
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E8E8] bg-white px-3 py-1 text-xs font-semibold text-[#646464] transition-all hover:border-[#DC2626] hover:text-[#B91C1C] active:scale-[0.98]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Baştan Al
              </button>
            </div>
          )}
        </div>

        {/* Selected Choices Trail */}
        {history.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#838383]">
              SEÇİMLERİN:
            </span>
            {history.map((h, i) => (
              <span key={`${h.nodeId}-${h.step}`} className="inline-flex items-center gap-1.5">
                <span className="rounded-full border border-[#E8E8E8] bg-white px-2.5 py-0.5 font-semibold text-[#202020]">
                  {h.step}. {h.choiceLabel}
                </span>
                {i < history.length - 1 && <ChevronRight className="h-3.5 w-3.5 text-[#838383]" />}
              </span>
            ))}
          </div>
        )}

        {/* Question View OR Result View */}
        {!result ? (
          <div className="mt-5 space-y-4">
            <div className="space-y-1">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.07em] text-[#6647F0]">
                {currentNode.eyebrow}
              </p>
              <h3 className="font-display text-xl font-extrabold tracking-[-0.025em] text-[#090C1D] sm:text-2xl">
                {currentNode.question}
              </h3>
              <p className="text-sm text-[#646464]">{currentNode.helper}</p>
            </div>

            <div className="grid gap-3">
              {currentNode.options.map((opt) => {
                const cat = CATEGORY_META[opt.theme];
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelect(opt)}
                    className="group flex w-full items-center justify-between gap-4 rounded-[18px] border border-[#E8E8E8] bg-white p-4 text-left transition-all hover:border-[#0091FF] hover:bg-[#EFF8FF]/40 active:scale-[0.99] sm:p-5"
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className={cn(
                          "mt-1.5 h-3 w-3 shrink-0 rounded-full",
                          cat.dotClass
                        )}
                      />
                      <div className="space-y-1">
                        <span className="block text-sm font-bold text-[#090C1D] group-hover:text-[#0369A1] sm:text-base">
                          {opt.label}
                        </span>
                        <span className="block text-xs leading-relaxed text-[#646464] sm:text-[13px]">
                          {opt.hint}
                        </span>
                      </div>
                    </div>

                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E8E8E8] bg-[#F8F9FA] text-[#646464] transition-all group-hover:border-[#0091FF] group-hover:bg-white group-hover:text-[#0369A1]">
                      <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          primaryAriza &&
          primaryCat && (
            <div className="mt-5 space-y-4">
              {/* High-priority Danger Banner if triageLevel === "danger" */}
              {result.triageLevel === "danger" && result.dangerBanner && (
                <div
                  role="alert"
                  className="flex items-start gap-3.5 rounded-[18px] border-2 border-[#DC2626] bg-[#FEF2F2] p-4"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#DC2626] bg-white text-[#DC2626]">
                    <AlertTriangle className="h-5 w-5" />
                  </span>
                  <div className="space-y-1">
                    <span className="inline-flex rounded-full border border-[#DC2626] bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#B91C1C]">
                      ACİL GÜVENLİK UYARISI
                    </span>
                    <p className="text-sm font-semibold leading-relaxed text-[#7F1D1D]">
                      <RichText text={result.dangerBanner} />
                    </p>
                  </div>
                </div>
              )}

              {/* Primary Match Card */}
              <div className="rounded-[20px] border border-[#E8E8E8] bg-white p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.05em]",
                        primaryCat.pillClass
                      )}
                    >
                      <span className={cn("h-2 w-2 rounded-full", primaryCat.dotClass)} />
                      {primaryAriza.categoryLabel}
                    </span>
                    <span className="inline-flex items-center rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.04em] text-[#047857]">
                      ÖNERİLEN REHBER
                    </span>
                  </div>

                  <span className="inline-flex items-center rounded-full border-2 border-[#2A2A2A] bg-white px-3.5 py-1 text-xs font-bold text-[#090C1D]">
                    Sayfa {primaryAriza.pageNum}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#090C1D]">
                  {primaryAriza.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#646464] sm:text-[15px]">
                  <RichText text={result.summary} />
                </p>

                {/* Immediate First Action */}
                <div className="mt-4 rounded-[16px] border border-[#BAE6FD] bg-[#EFF8FF] px-4 py-3 text-sm text-[#0369A1]">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.05em]">
                    İLK YAPACAĞIN:{" "}
                  </span>
                  <span className="font-medium text-[#090C1D]">
                    <RichText text={result.immediateAction} />
                  </span>
                </div>

                {/* Required Tools */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#838383]">
                    GEREKLİ TAKIM:
                  </span>
                  {primaryAriza.tools.map((tool) => (
                    <span
                      key={tool}
                      className="inline-flex items-center rounded-full border border-[#2A2A2A] bg-[#F8F9FA] px-3 py-0.5 font-mono text-xs font-bold text-[#090C1D]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                {/* Primary & Secondary CTAs */}
                <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#E8E8E8] pt-4">
                  <Link
                    href={`/ariza/${primaryAriza.slug}${result.anchor ? `#${result.anchor}` : ""}`}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[#2A2A2A] bg-white px-5 py-2.5 text-sm font-bold text-[#090C1D] transition-all hover:border-[#0091FF] hover:text-[#0369A1] active:scale-[0.98]"
                  >
                    {anchorLabel
                      ? `Sayfa ${primaryAriza.pageNum} • ${anchorLabel}dan Başla`
                      : `Sayfa ${primaryAriza.pageNum} Çözüm Adımlarını Aç`}
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D4D4D4] bg-[#F8F9FA] px-4 py-2.5 text-xs font-bold text-[#646464] transition-all hover:border-[#2A2A2A] hover:bg-white hover:text-[#090C1D] active:scale-[0.98]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Yeni Teşhis Başlat
                  </button>
                </div>
              </div>

              {/* Alternative Fault Suggestion (if present) */}
              {altAriza && (
                <Link
                  href={`/ariza/${altAriza.slug}`}
                  className="group flex flex-col justify-between gap-2 rounded-[18px] border border-[#E8E8E8] bg-white px-4 py-3.5 transition-colors hover:border-[#0091FF] sm:flex-row sm:items-center"
                >
                  <div className="space-y-0.5">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#838383]">
                      İKİNCİ OLASILIK
                    </span>
                    <p className="text-sm font-bold text-[#090C1D] group-hover:text-[#0369A1]">
                      Sayfa {altAriza.pageNum}: {altAriza.title}
                    </p>
                  </div>
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#D4D4D4] bg-[#F8F9FA] px-3 py-1 text-xs font-bold text-[#090C1D] group-hover:border-[#0091FF] group-hover:bg-white group-hover:text-[#0369A1]">
                    {formatSayfaDative(altAriza.pageNum)}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              )}

              {/* Related Verified Equivalent Parts Cross-link */}
              {relatedParts.length > 0 && (
                <div className="flex flex-col justify-between gap-3 rounded-[18px] border border-[#DDD6FE] bg-[#F3F0FF] px-4 py-3.5 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-2.5">
                    <PackageCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#6647F0]" />
                    <div className="text-xs leading-relaxed text-[#202020] sm:text-[13px]">
                      <span className="font-bold text-[#6647F0]">
                        İlgili Muadil Parçalar:{" "}
                      </span>
                      {relatedParts.map((p) => getCleanPartLabel(p)).join(" • ")}
                    </div>
                  </div>
                  <Link
                    href={`/muadil-parcalar?ariza=${primaryAriza.slug}`}
                    className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[#6647F0] bg-white px-3.5 py-1 text-xs font-bold text-[#6647F0] transition-colors hover:bg-[#F3F0FF]"
                  >
                    İlgili Parçaları Gör
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </div>
          )
        )}
      </div>
    </section>
  );
}
