"use client";

import { useSyncExternalStore } from "react";
import { RotateCcw, CheckCircle2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { RichText } from "@/components/rich-text";
import {
  SPARE_PART_GROUPS,
  TOOL_MODULE_GROUPS,
  type ChecklistGroup,
} from "@/data/bagaj-listesi";
import { cn } from "cn";

const STORAGE_KEY = "kia-besta-bagaj-checklist-v1";
const CHANGE_EVENT = "kia-besta-checklist-change";
const EMPTY_JSON = "{}";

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

  let checked: Record<string, boolean> = {};
  try {
    checked = JSON.parse(raw) as Record<string, boolean>;
  } catch {
    checked = {};
  }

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

  const resetAll = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // Ignore storage restrictions
    }
  };

  const allPartIds = SPARE_PART_GROUPS.flatMap((g) => g.items.map((i) => i.id));
  const allToolIds = TOOL_MODULE_GROUPS.flatMap((g) => g.items.map((i) => i.id));
  const partsDone = allPartIds.filter((id) => checked[id]).length;
  const toolsDone = allToolIds.filter((id) => checked[id]).length;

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
                          className="mt-0.5 size-5 rounded-md border-2 border-[#2A2A2A] data-checked:border-[#00C07A] data-checked:bg-[#00C07A]"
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
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] p-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00C07A] bg-white px-3 py-1 font-mono text-xs font-bold text-[#047857]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {`${partsDone + toolsDone} / ${allPartIds.length + allToolIds.length} HAZIR`}
          </span>
          <p className="text-xs font-medium text-[#090C1D] sm:text-sm">
            İşaretlediğin maddeler bu cihazın tarayıcısında otomatik kaydedilir.
          </p>
        </div>

        {(partsDone > 0 || toolsDone > 0) && (
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4D4D4] bg-white px-3 py-1 text-xs font-bold text-[#646464] hover:border-[#DC2626] hover:text-[#B91C1C]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            İşaretleri Sıfırla
          </button>
        )}
      </div>

      <Tabs defaultValue="yedek-parcalar" className="w-full">
        <TabsList className="h-auto w-full flex-wrap justify-start gap-2 rounded-full border border-[#E8E8E8] bg-[#F8F9FA] p-1.5 sm:w-fit">
          <TabsTrigger
            value="yedek-parcalar"
            className="rounded-full px-4 py-2 text-xs font-bold data-active:border-[#2A2A2A] data-active:bg-white data-active:text-[#090C1D] sm:text-sm"
          >
            1. Bagaj Yedek Parçaları ({partsDone}/{allPartIds.length})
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
  );
}
