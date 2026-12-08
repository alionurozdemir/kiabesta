"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Wrench, ClipboardCheck, Gauge, NotebookPen, Menu, X } from "lucide-react";
import { useState } from "react";
import { PDF_HREF } from "@/data/site";
import { cn } from "cn";

const NAV_ITEMS = [
  { href: "/", label: "Belirti İndeksi", icon: Wrench },
  { href: "/bagaj-listesi", label: "Bagaj Listesi", icon: ClipboardCheck },
  { href: "/teknik-veriler", label: "Teknik Veriler", icon: Gauge },
  { href: "/notlar", label: "Saha Notları", icon: NotebookPen },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8E8E8] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#2A2A2A] bg-white font-display text-xs font-extrabold tracking-tight text-[#090C1D] transition-colors group-hover:border-[#6647F0] group-hover:text-[#6647F0]">
            R2
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-extrabold tracking-[-0.02em] text-[#090C1D] sm:text-base">
              Kia Besta 2.2 Rehber
            </span>
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.07em] text-[#838383]">
              1994 • MAZDA R2 DİZEL
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Ana menü">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/"
                ? pathname === "/" || pathname.startsWith("/ariza")
                : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors",
                  active
                    ? "border border-[#BAE6FD] bg-[#EFF8FF] text-[#0369A1]"
                    : "border border-transparent text-[#646464] hover:bg-[#F8F9FA] hover:text-[#090C1D]"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PDF_HREF}
            download
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#2A2A2A] bg-white px-3.5 py-1.5 text-xs font-bold text-[#090C1D] transition-all hover:border-[#6647F0] hover:text-[#6647F0] active:scale-[0.98] sm:text-sm"
          >
            <Download className="h-3.5 w-3.5" />
            <span>A5 PDF İndir</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menüyü aç"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E8E8E8] bg-white text-[#202020] md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile nav drawer */}
      {open && (
        <nav className="border-t border-[#E8E8E8] bg-white px-4 py-3 md:hidden" aria-label="Mobil menü">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
              const active =
                href === "/"
                  ? pathname === "/" || pathname.startsWith("/ariza")
                  : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold",
                    active
                      ? "border-[#BAE6FD] bg-[#EFF8FF] text-[#0369A1]"
                      : "border-[#E8E8E8] bg-[#F8F9FA] text-[#202020]"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
