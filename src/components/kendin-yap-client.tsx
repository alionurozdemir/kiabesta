"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  EyeOff,
  FolderOpen,
  PackageCheck,
  Printer,
  RotateCcw,
  Search,
  ShieldAlert,
  Video,
  Wrench,
  X,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { RichText } from "@/components/rich-text";
import {
  DIY_CATEGORY_META,
  DIY_CATEGORY_ORDER,
  DIY_DIFFICULTY_META,
  DIY_LESSONS,
  USTAYA_BIRAK_ITEMS,
  type DiyCategoryKey,
  type DiyLesson,
} from "@/data/kendin-yap";
import { getArizaBySlug } from "@/data/arizalar";
import { TEN_CRITICAL_SPARES } from "@/data/bagaj-listesi";
import { cn, normalizeTR } from "@/lib/utils";

const STORAGE_KEY = "kia-besta-diy-progress-v1";
const CHANGE_EVENT = "kia-besta-diy-change";
const EMPTY_JSON = "{}";

function subscribeProgress(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getProgressSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) || EMPTY_JSON;
  } catch {
    return EMPTY_JSON;
  }
}

function getServerProgressSnapshot(): string {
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

function compactCode(input: string): string {
  return input.replace(/[\s\-/.]+/g, "");
}

function shouldShowChipLabel(label: string, code: string): boolean {
  const normLabel = normalizeTR(label.trim());
  const normCode = normalizeTR(code.trim());
  if (!normLabel) return false;
  return !normCode.includes(normLabel);
}

function buildLessonHaystack(lesson: DiyLesson): string {
  return normalizeTR(
    [
      String(lesson.number),
      lesson.title,
      DIY_CATEGORY_META[lesson.category].label,
      lesson.interval,
      lesson.whyLearn,
      ...lesson.tools,
      ...lesson.partCodes.flatMap((c) => [c.label, c.code]),
      ...lesson.steps.flatMap((s) => [s.action, s.detail]),
      lesson.mechanicVideoPrompt,
      lesson.safetyWarning,
    ].join(" ")
  );
}

const INDEXED_LESSONS = DIY_LESSONS.map((lesson) => {
  const haystack = buildLessonHaystack(lesson);
  return {
    lesson,
    haystack,
    compactHaystack: compactCode(haystack),
  };
});

export function KendinYapClient() {
  const rawProgress = useSyncExternalStore(
    subscribeProgress,
    getProgressSnapshot,
    getServerProgressSnapshot
  );
  const activeHash = useSyncExternalStore(
    subscribeHash,
    getHashSnapshot,
    getServerHashSnapshot
  );

  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<"all" | DiyCategoryKey>("all");
  const [onlyUnlearned, setOnlyUnlearned] = useState(false);
  const [openOverrides, setOpenOverrides] = useState<Record<string, boolean>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const [copyErrorValue, setCopyErrorValue] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  // Reset user override for newly hashed lesson when hash changes in-page or via Back/Forward
  useEffect(() => {
    const onHashChange = () => {
      const nextHash = window.location.hash.replace(/^#/, "");
      if (!nextHash) return;
      setOpenOverrides((prev) => {
        if (prev[nextHash] === undefined) return prev;
        const copy = { ...prev };
        delete copy[nextHash];
        return copy;
      });
    };
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("popstate", onHashChange);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("popstate", onHashChange);
    };
  }, []);

  // Smoothly scroll to hashed lesson card on mount / hash change (DOM side-effect only, no setState)
  useEffect(() => {
    if (!activeHash) return;
    const el = document.getElementById(activeHash);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [activeHash]);

  const learned = useMemo<Record<string, boolean>>(
    () => parseBoolMap(rawProgress),
    [rawProgress]
  );

  const writeProgress = (updated: Record<string, boolean>) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // Ignore storage restrictions
    }
  };

  const toggleLearned = (id: string) => {
    writeProgress({ ...learned, [id]: !learned[id] });
  };

  const resetProgress = () => {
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

  const categoryCounts = useMemo(() => {
    const counts: Record<DiyCategoryKey, number> = {
      "rutin-bakim": 0,
      "sogutma-kayis": 0,
      "yakit-elektrik": 0,
      "aktarma-yuruyen": 0,
    };
    for (const l of DIY_LESSONS) {
      counts[l.category] += 1;
    }
    return counts;
  }, []);

  const learnedCount = DIY_LESSONS.filter((l) => Boolean(learned[l.id])).length;
  const progressPct = Math.round((learnedCount / DIY_LESSONS.length) * 100);

  const filteredLessons = useMemo(() => {
    const q = normalizeTR(query.trim());
    const compactQ = compactCode(q);
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    return INDEXED_LESSONS.filter(({ lesson, haystack, compactHaystack }) => {
      if (activeCat !== "all" && lesson.category !== activeCat) return false;
      if (onlyUnlearned && learned[lesson.id]) return false;
      if (tokens.length === 0) return true;
      if (compactQ.length >= 3 && /\d/.test(compactQ) && compactHaystack.includes(compactQ)) {
        return true;
      }
      return tokens.every((tok) => {
        if (haystack.includes(tok)) return true;
        const compactTok = compactCode(tok);
        return compactTok.length >= 3 && /\d/.test(compactTok) && compactHaystack.includes(compactTok);
      });
    }).map((entry) => entry.lesson);
  }, [query, activeCat, onlyUnlearned, learned]);

  const isLessonOpen = (id: string) =>
    openOverrides[id] !== undefined ? openOverrides[id] : id === activeHash;

  const toggleLessonOpen = (id: string) => {
    const current = isLessonOpen(id);
    setOpenOverrides((prev) => ({ ...prev, [id]: !current }));
  };

  const allVisibleOpen =
    filteredLessons.length > 0 && filteredLessons.every((l) => isLessonOpen(l.id));

  const toggleAllVisible = () => {
    const targetOpen = !allVisibleOpen;
    setOpenOverrides((prev) => {
      const next = { ...prev };
      for (const l of filteredLessons) {
        next[l.id] = targetOpen;
      }
      return next;
    });
  };

  const resetFilters = () => {
    setQuery("");
    setActiveCat("all");
    setOnlyUnlearned(false);
  };

  return (
    <div className="space-y-8 print:space-y-0">
      {/* Top Progress & Print Strip */}
      <section
        aria-label="Öğrenme ilerlemesi"
        className="space-y-3 rounded-[24px] border border-[#DDD6FE] bg-[#F3F0FF]/70 p-4 sm:p-5 print:hidden"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              data-testid="diy-progress-pill"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#6647F0] bg-white px-3.5 py-1 font-mono text-xs font-bold text-[#6647F0]"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {`${learnedCount} / ${DIY_LESSONS.length} BECERİ ÖĞRENİLDİ`}
            </span>
            <p className="text-xs font-medium text-[#090C1D] sm:text-sm">
              Öğrendiğin veya ustada videoya çektiğin maddeleri işaretle — cihazında saklanır.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#2A2A2A] bg-white px-3.5 py-1.5 text-xs font-bold text-[#090C1D] transition-all hover:border-[#6647F0] hover:text-[#6647F0] active:scale-[0.98]"
            >
              <Printer className="h-3.5 w-3.5" />
              Ustaya Götüreceğim Listeyi Yazdır
            </button>

            {learnedCount > 0 && (
              <button
                type="button"
                onClick={resetProgress}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4D4D4] bg-white px-3 py-1.5 text-xs font-bold text-[#646464] hover:border-[#DC2626] hover:text-[#B91C1C]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Sıfırla
              </button>
            )}
          </div>
        </div>

        {/* Clean Minimal Progress Track */}
        <div className="h-2 w-full overflow-hidden rounded-full border border-[#DDD6FE] bg-white">
          <div
            className="h-full rounded-full bg-[#00C07A] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </section>

      {/* DEHB-Friendly Search & Filter Bar */}
      <section
        aria-label="Kendin yap beceri arama ve filtreleme"
        className="space-y-4 rounded-[24px] border border-[#E8E8E8] bg-[#F8F9FA] p-4 sm:p-5 print:hidden"
      >
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#838383]" />
          <Input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='İşlem, parça veya kod ara... (örn: "mazot filtresi", "termostat", "GUMZ-9", "buji", "stop müşürü")'
            aria-label="Kendin yap becerisi ara"
            className="h-12 rounded-full border-[#E8E8E8] bg-white pl-11 pr-10 text-sm text-[#090C1D] placeholder:text-[#838383] focus-visible:border-[#0091FF]"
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

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            aria-pressed={activeCat === "all"}
            onClick={() => setActiveCat("all")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all active:scale-[0.98]",
              activeCat === "all"
                ? "border-[#2A2A2A] bg-white text-[#090C1D] ring-2 ring-[#090C1D]/10"
                : "border-[#E8E8E8] bg-white text-[#646464] hover:border-[#D4D4D4] hover:text-[#090C1D]"
            )}
          >
            Tümü ({DIY_LESSONS.length})
          </button>

          {DIY_CATEGORY_ORDER.map((catKey) => {
            const meta = DIY_CATEGORY_META[catKey];
            const isActive = activeCat === catKey;
            return (
              <button
                key={catKey}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCat(catKey)}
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

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E8E8E8] pt-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setOnlyUnlearned((v) => !v)}
              aria-pressed={onlyUnlearned}
              data-testid="filter-unlearned-btn"
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-all active:scale-[0.98]",
                onlyUnlearned
                  ? "border-[#6647F0] bg-[#F3F0FF] text-[#6647F0]"
                  : "border-[#E8E8E8] bg-white text-[#646464] hover:border-[#D4D4D4] hover:text-[#090C1D]"
              )}
            >
              <EyeOff className="h-3.5 w-3.5" />
              Sadece Öğrenmediklerim
            </button>

            <button
              type="button"
              onClick={toggleAllVisible}
              data-testid="toggle-all-lessons-btn"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E8E8] bg-white px-3 py-1.5 text-xs font-bold text-[#646464] transition-colors hover:border-[#2A2A2A] hover:text-[#090C1D]"
            >
              <FolderOpen className="h-3.5 w-3.5" />
              {allVisibleOpen ? "Hepsini Kapat" : "Hepsini Aç"}
            </button>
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
                Kopyalanamadı — elle seç: {copyErrorValue}
              </span>
            ) : (
              <span>
                <span className="font-bold text-[#090C1D]">{filteredLessons.length}</span> /{" "}
                {DIY_LESSONS.length} beceri gösteriliyor
              </span>
            )}
          </p>
        </div>
      </section>

      {/* Print-Only Concise Mechanic Training & Video Checklist */}
      <section className="hidden space-y-2 print:block">
        <div className="border-b-2 border-[#E8E8E8] pb-1.5">
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.06em] text-[#6647F0]">
            1994 KIA BESTA 2.2 DİZEL (MAZDA R2) • USTADAN EĞİTİM &amp; VİDEO ÇEKİM LİSTESİ
          </p>
          <h2 className="mt-0.5 font-display text-base font-extrabold text-[#090C1D]">
            Ustadan Öğreneceğim {DIY_LESSONS.length} Temel İşlem
          </h2>
          <p className="text-[10px] text-[#646464]">
            Her maddeyi ustayla birlikte yapıp telefona videoya çek, yanındaki kutuyu işaretle.
          </p>
        </div>

        <ol className="space-y-1.5">
          {DIY_LESSONS.map((lesson) => {
            const isDone = Boolean(learned[lesson.id]);
            const topCodes = lesson.partCodes
              .slice(0, 2)
              .map((c) => (shouldShowChipLabel(c.label, c.code) ? `${c.label}: ${c.code}` : c.code))
              .join(" • ");
            return (
              <li
                key={`print-${lesson.id}`}
                className="break-inside-avoid rounded-xl border border-[#D4D4D4] bg-white px-2.5 py-2 text-xs"
              >
                <div className="flex items-start gap-2">
                  <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border border-[#2A2A2A] font-mono text-[10px] font-bold">
                    {isDone ? "✓" : ""}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-[11px] font-extrabold leading-tight text-[#090C1D]">
                      {lesson.number}. {lesson.title}
                    </p>
                    <p className="mt-0.5 text-[9.5px] font-semibold leading-snug text-[#646464]">
                      Aralık: {lesson.interval} • Süre: {lesson.duration} • Anahtar:{" "}
                      {lesson.tools.join(", ")}
                      {topCodes ? ` • Kod: ${topCodes}` : ""}
                    </p>
                    <p className="mt-0.5 text-[9.5px] leading-snug text-[#0369A1]">
                      <strong>Videoda Çek &amp; Sor:</strong> {lesson.mechanicVideoPrompt}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Interactive Scannable Lesson Cards */}
      <section aria-label={`${DIY_LESSONS.length} Kendin Yap Becerisi`} className="space-y-3.5 print:hidden">
        {filteredLessons.length === 0 ? (
          <div className="rounded-[24px] border border-[#E8E8E8] bg-white px-6 py-12 text-center">
            <p className="text-sm font-bold text-[#090C1D]">
              {onlyUnlearned && learnedCount === DIY_LESSONS.length
                ? `Tebrikler! Listedeki tüm ${DIY_LESSONS.length} beceriyi öğrendin.`
                : "Bu arama veya filtreyle eşleşen beceri bulunamadı."}
            </p>
            <p className="mt-1 text-xs text-[#646464]">
              Filtreleri temizleyip tüm {DIY_LESSONS.length} temel işlemi görebilirsin.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-full border-2 border-[#2A2A2A] bg-white px-4 py-1.5 text-xs font-bold text-[#090C1D] hover:border-[#0091FF] hover:text-[#0369A1]"
            >
              Tüm {DIY_LESSONS.length} Beceriyi Göster
            </button>
          </div>
        ) : (
          filteredLessons.map((lesson) => {
            const cat = DIY_CATEGORY_META[lesson.category];
            const diff = DIY_DIFFICULTY_META[lesson.difficulty];
            const isOpen = isLessonOpen(lesson.id);
            const isLearned = Boolean(learned[lesson.id]);
            const relatedAriza = lesson.arizaSlug
              ? getArizaBySlug(lesson.arizaSlug)
              : undefined;

            return (
              <article
                key={lesson.id}
                id={lesson.id}
                data-testid={`diy-card-${lesson.id}`}
                data-open={isOpen ? "true" : "false"}
                className={cn(
                  "scroll-mt-32 rounded-[24px] border bg-white transition-all",
                  isLearned
                    ? "border-[#A7F3D0] bg-[#ECFDF5]/25"
                    : isOpen
                      ? "border-[#BAE6FD] shadow-[0_6px_24px_-12px_rgba(0,145,255,0.18)]"
                      : "border-[#E8E8E8] hover:border-[#D4D4D4]"
                )}
              >
                {/* Collapsed / Always-Visible Header Row */}
                <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between sm:p-5">
                  <button
                    type="button"
                    onClick={() => toggleLessonOpen(lesson.id)}
                    aria-expanded={isOpen}
                    aria-controls={`lesson-body-${lesson.id}`}
                    className="flex flex-1 items-start gap-3 text-left"
                  >
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border-2 border-[#2A2A2A] bg-white font-mono text-xs font-extrabold text-[#090C1D]">
                      {lesson.number}
                    </span>

                    <div className="min-w-0 flex-1 space-y-2">
                      <h2 className="font-display text-base font-extrabold leading-snug tracking-[-0.02em] text-[#090C1D] sm:text-lg">
                        {lesson.title}
                      </h2>

                      {/* Ultra-scannable DEHB pills: When / Category / Difficulty / Duration */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#D4D4D4] bg-[#F8F9FA] px-2.5 py-0.5 text-[11px] font-bold text-[#090C1D]">
                          <CalendarClock className="h-3 w-3 shrink-0 text-[#6647F0]" />
                          {lesson.interval}
                        </span>

                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.04em]",
                            cat.pillClass
                          )}
                        >
                          <span className={cn("h-1.5 w-1.5 rounded-full", cat.dotClass)} />
                          {cat.shortLabel}
                        </span>

                        <span
                          className={cn(
                            "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                            diff.pillClass
                          )}
                        >
                          {diff.label}
                        </span>

                        <span className="inline-flex items-center gap-1 rounded-full border border-[#E8E8E8] bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#646464]">
                          <Clock className="h-3 w-3 text-[#838383]" />
                          {lesson.duration}
                        </span>
                      </div>
                    </div>
                  </button>

                  {/* Right Actions: Learned Toggle + Expand Chevron */}
                  <div className="flex shrink-0 items-center justify-between gap-2 pl-11 sm:justify-end sm:pl-0">
                    <button
                      type="button"
                      onClick={() => toggleLearned(lesson.id)}
                      aria-pressed={isLearned}
                      data-testid={`learned-btn-${lesson.id}`}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-all active:scale-[0.98]",
                        isLearned
                          ? "border-[#00C07A] bg-[#ECFDF5] text-[#047857]"
                          : "border-[#D4D4D4] bg-white text-[#646464] hover:border-[#00C07A] hover:text-[#047857]"
                      )}
                    >
                      <Check
                        className={cn(
                          "h-3.5 w-3.5",
                          isLearned ? "text-[#00C07A]" : "text-[#838383]"
                        )}
                      />
                      Öğrendim
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleLessonOpen(lesson.id)}
                      aria-label={isOpen ? "Detayı kapat" : "Detayı aç"}
                      aria-expanded={isOpen}
                      aria-controls={`lesson-body-${lesson.id}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E8E8E8] bg-[#F8F9FA] text-[#646464] transition-colors hover:border-[#2A2A2A] hover:bg-white hover:text-[#090C1D]"
                    >
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          isOpen && "rotate-180"
                        )}
                      />
                    </button>
                  </div>
                </div>

                {/* Expanded Body */}
                {isOpen && (
                  <div
                    id={`lesson-body-${lesson.id}`}
                    className="space-y-4 border-t border-[#E8E8E8] bg-[#F8F9FA]/50 px-4 py-4 sm:px-5 sm:py-5"
                  >
                    {/* Why Learn */}
                    <p className="text-sm leading-relaxed text-[#646464]">
                      <strong className="font-bold text-[#090C1D]">Neden öğrenmelisin? </strong>
                      {lesson.whyLearn}
                    </p>

                    {/* Tools & Copyable Part Codes */}
                    <div className="grid gap-3 md:grid-cols-2">
                      <div className="rounded-[18px] border border-[#E8E8E8] bg-white p-3.5">
                        <p className="mb-2 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#838383]">
                          <Wrench className="h-3 w-3 text-[#0091FF]" />
                          GEREKLİ ANAHTARLAR &amp; EKİPMAN
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {lesson.tools.map((tool) => (
                            <span
                              key={tool}
                              className="inline-flex rounded-full border border-[#E8E8E8] bg-[#F8F9FA] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#090C1D]"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-[18px] border border-[#E8E8E8] bg-white p-3.5">
                        <p className="mb-2 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#838383]">
                          <Copy className="h-3 w-3 text-[#00C07A]" />
                          DOĞRULANMIŞ PARÇA KODLARI (KOPYALA)
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {lesson.partCodes.map((p) => {
                            const chipKey = `${lesson.id}-${p.label}-${p.code}`;
                            const isCopied = copiedKey === chipKey;
                            const showLabel = shouldShowChipLabel(p.label, p.code);
                            return (
                              <button
                                key={chipKey}
                                type="button"
                                onClick={() => handleCopy(chipKey, p.code)}
                                aria-label={`${p.label} ${p.code} kodunu kopyala`}
                                className={cn(
                                  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs transition-all active:scale-[0.97]",
                                  isCopied
                                    ? "border-[#00C07A] bg-[#ECFDF5] text-[#047857]"
                                    : "border-[#D4D4D4] bg-[#F8F9FA] text-[#090C1D] hover:border-[#0091FF] hover:bg-white"
                                )}
                              >
                                {showLabel && (
                                  <span className="text-[11px] font-semibold text-[#646464]">
                                    {p.label}:
                                  </span>
                                )}
                                <span className="font-mono font-bold">{p.code}</span>
                                {isCopied && <Check className="h-3 w-3 text-[#00C07A]" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* 3-4 DEHB-Friendly Steps (Outlined Dots) */}
                    <div className="rounded-[18px] border border-[#E8E8E8] bg-white p-4">
                      <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#838383]">
                        ADIM ADIM YAPILIŞI (ÖZET AKIŞ)
                      </p>
                      <ol className="space-y-3">
                        {lesson.steps.map((step, idx) => (
                          <li key={step.action} className="flex items-start gap-3">
                            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-[#2A2A2A] bg-white font-mono text-xs font-extrabold text-[#090C1D]">
                              {idx + 1}
                            </span>
                            <div className="text-sm leading-relaxed text-[#646464]">
                              <strong className="font-bold text-[#090C1D]">{step.action}</strong>{" "}
                              <RichText text={step.detail} />
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* 🎥 Mechanic Video Prompt Callout */}
                    <div className="rounded-[18px] border border-[#DDD6FE] bg-[#F3F0FF] p-3.5 text-sm leading-relaxed text-[#090C1D]">
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#DDD6FE] bg-white text-[#6647F0]">
                          <Video className="h-3.5 w-3.5" />
                        </span>
                        <div>
                          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.05em] text-[#6647F0]">
                            USTAYA NEYİ SOR &amp; VİDEOYA ÇEK?
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#202020] sm:text-sm">
                            &ldquo;{lesson.mechanicVideoPrompt}&rdquo;
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* ⚠️ Critical Safety / Trap Strip */}
                    <div className="flex items-start gap-2.5 rounded-[18px] border border-[#FECACA] bg-[#FEF2F2] p-3.5 text-xs leading-relaxed text-[#991B1B] sm:text-sm">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" />
                      <div>
                        <strong className="font-mono text-[11px] font-bold uppercase tracking-[0.04em] text-[#B91C1C]">
                          KRİTİK GÜVENLİK / TUZAK:{" "}
                        </strong>
                        <RichText text={lesson.safetyWarning} />
                      </div>
                    </div>

                    {/* Related Links */}
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {relatedAriza && (
                        <Link
                          href={`/ariza/${relatedAriza.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD] bg-[#EFF8FF] px-3 py-1 text-xs font-bold text-[#0369A1] transition-colors hover:border-[#0091FF] hover:bg-white"
                        >
                          Sayfa {relatedAriza.pageNum} Acil Arıza Rehberi
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      )}
                      <Link
                        href="/bagaj-listesi#yolda-birakmayacak-10-parca"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1 text-xs font-bold text-[#047857] transition-colors hover:border-[#00C07A] hover:bg-white"
                      >
                        Bagaj {TEN_CRITICAL_SPARES.length} Kritik Parça
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/muadil-parcalar"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E8E8] bg-white px-3 py-1 text-xs font-bold text-[#090C1D] transition-colors hover:border-[#D97706] hover:text-[#92400E]"
                      >
                        <PackageCheck className="h-3.5 w-3.5 text-[#D97706]" />
                        Muadil Parça Tablosu
                      </Link>
                    </div>
                  </div>
                )}
              </article>
            );
          })
        )}
      </section>

      {/* Boundary Box: Bunları Kendin Kurcalama — Ustaya Bırak */}
      <section
        aria-label="Ustaya bırakılması gereken ağır işlemler"
        className="space-y-4 rounded-[24px] border border-[#FECACA] bg-[#FEF2F2]/60 p-5 sm:p-6 print:break-inside-avoid print:space-y-2 print:rounded-xl print:p-3"
      >
        <div className="space-y-1.5 print:space-y-0.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FECACA] bg-white px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#B91C1C] print:px-2 print:py-0.5 print:text-[9px]">
            <ShieldAlert className="h-3.5 w-3.5 text-[#DC2626] print:h-3 print:w-3" />
            KIRMIZI ÇİZGİ • AĞIR İŞLEMLER
          </span>
          <h2 className="font-display text-xl font-extrabold tracking-[-0.025em] text-[#090C1D] sm:text-2xl print:text-sm">
            Bunları Kendin Kurcalama — Ustaya Bırak
          </h2>
          <p className="max-w-3xl text-sm text-[#7F1D1D] print:text-[10px] print:leading-snug">
            Kendi işini görmek harikadır ama bu {USTAYA_BIRAK_ITEMS.length} işte yapılacak tek bir
            hata motoru veya can güvenliğini riske atar. Sadece doğru parçayı kendi kodunla alıp
            tecrübeli ustaya taktır.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2 print:grid-cols-2 print:gap-2">
          {USTAYA_BIRAK_ITEMS.map((item) => (
            <div
              key={item.id}
              className="rounded-[18px] border border-[#FECACA] bg-white p-4 print:rounded-xl print:p-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 print:gap-1">
                <h3 className="font-display text-sm font-extrabold text-[#090C1D] sm:text-base print:text-[11px]">
                  {item.title}
                </h3>
                <span className="rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#92400E] print:px-1.5 print:text-[8.5px]">
                  {item.interval}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#646464] sm:text-sm print:mt-1 print:text-[9.5px] print:leading-snug">
                <RichText text={item.reason} />
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
