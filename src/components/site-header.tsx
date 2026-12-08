"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ClipboardCheck,
  Compass,
  Download,
  Gauge,
  GraduationCap,
  Menu,
  NotebookPen,
  PackageCheck,
  Wrench,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { PDF_HREF } from "@/data/site";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Belirtiler", icon: Wrench },
  { href: "/ariza-bul", label: "3 Soruda Bul", icon: Compass },
  { href: "/muadil-parcalar", label: "Muadil Parça", icon: PackageCheck },
  { href: "/bagaj-listesi", label: "Bagaj", icon: ClipboardCheck },
  { href: "/kendin-yap", label: "Kendin Yap", icon: GraduationCap },
  { href: "/teknik-veriler", label: "Teknik", icon: Gauge },
  { href: "/notlar", label: "Notlar", icon: NotebookPen },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8E8E8] bg-white/95 backdrop-blur-md print:hidden">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6">
        <Link href="/" className="group flex min-w-0 shrink-0 items-center gap-2 sm:gap-2.5">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[#2A2A2A] bg-white font-display text-xs font-extrabold tracking-tight text-[#090C1D] transition-colors group-hover:border-[#6647F0] group-hover:text-[#6647F0]">
            R2
          </span>
          <div className="flex flex-col leading-none">
            <span className="whitespace-nowrap font-display text-[13px] font-extrabold tracking-[-0.02em] text-[#090C1D] sm:text-base">
              Kia Besta 2.2 Rehber
            </span>
            <span className="whitespace-nowrap font-mono text-[9px] font-medium uppercase tracking-[0.06em] text-[#838383] sm:text-[10px] sm:tracking-[0.07em]">
              1994 • MAZDA R2 DİZEL
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Ana menü">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/"
                ? pathname === "/" || pathname.startsWith("/ariza/")
                : pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1.5 text-xs font-semibold transition-colors xl:px-2.5 xl:text-xs",
                  active
                    ? "border border-[#BAE6FD] bg-[#EFF8FF] text-[#0369A1]"
                    : "border border-transparent text-[#646464] hover:bg-[#F8F9FA] hover:text-[#090C1D]"
                )}
              >
                <Icon className="hidden h-3.5 w-3.5 shrink-0 xl:inline-block" />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href={PDF_HREF}
            download
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-[#2A2A2A] bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#090C1D] transition-all hover:border-[#6647F0] hover:text-[#6647F0] active:scale-[0.98] sm:px-3 sm:text-xs"
          >
            <Download className="h-3.5 w-3.5 shrink-0" />
            <span>
              A5 PDF<span className="hidden sm:inline lg:hidden xl:inline"> İndir</span>
            </span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={open}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E8E8E8] bg-white text-[#202020] lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile & tablet nav drawer */}
      {open && (
        <nav
          className="border-t border-[#E8E8E8] bg-white px-4 py-3 lg:hidden"
          aria-label="Mobil menü"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map(({ href, label, icon: Icon }, idx) => {
              const active =
                href === "/"
                  ? pathname === "/" || pathname.startsWith("/ariza/")
                  : pathname === href || pathname.startsWith(`${href}/`);
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold",
                    idx === 0 && "col-span-2",
                    active
                      ? "border-[#BAE6FD] bg-[#EFF8FF] text-[#0369A1]"
                      : "border-[#E8E8E8] bg-[#F8F9FA] text-[#202020]"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
