import Link from "next/link";
import { ARIZALAR } from "@/data/arizalar";
import { TEN_CRITICAL_SPARES } from "@/data/bagaj-listesi";
import { DIY_LESSONS } from "@/data/kendin-yap";
import { BOOKLET_PAGES, PDF_HREF } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-[#E8E8E8] bg-[#F8F9FA] print:hidden">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4 space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DDD6FE] bg-[#F3F0FF] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#6647F0]">
              <span className="h-2 w-2 rounded-full bg-[#6647F0]" />
              AÇIK TÜRKÇE KAYNAK
            </div>
            <p className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#090C1D]">
              1994 Kia Besta 2.2 Dizel (Mazda R2)
            </p>
            <p className="text-sm leading-relaxed text-[#646464]">
              Türkiye&apos;deki Kia Besta 2.2 ve Mazda E2200 R2 sahipleri için hazırlanmış,
              doğrulanmış parça kodları ve yol kenarı acil müdahale rehberi.
            </p>
            <div className="pt-1">
              <a
                href={PDF_HREF}
                download
                className="inline-flex items-center rounded-full border border-[#D4D4D4] bg-white px-4 py-1.5 text-xs font-bold text-[#090C1D] hover:border-[#0091FF] hover:text-[#0369A1]"
              >
                Baskıya Hazır A5 El Kitapçığını İndir ({BOOKLET_PAGES} Sayfa PDF)
              </a>
            </div>
          </div>

          <div className="md:col-span-5">
            <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.07em] text-[#838383]">
              TÜM ARIZA REHBERLERİ
            </p>
            <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {ARIZALAR.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/ariza/${a.slug}`}
                    className="text-xs font-medium text-[#646464] hover:text-[#090C1D] hover:underline"
                  >
                    Sayfa {a.pageNum}: {a.trigger}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.07em] text-[#838383]">
              HIZLI BAĞLANTILAR
            </p>
            <ul className="space-y-2 text-sm font-medium text-[#646464]">
              <li>
                <Link href="/ariza-bul" className="hover:text-[#090C1D]">
                  3 Soruda Arıza Bul (Teşhis Akışı)
                </Link>
              </li>
              <li>
                <Link href="/muadil-parcalar" className="hover:text-[#090C1D]">
                  Muadil Parça &amp; Ortak Araçlar Tablosu
                </Link>
              </li>
              <li>
                <Link href="/bagaj-listesi" className="hover:text-[#090C1D]">
                  Bagaj {TEN_CRITICAL_SPARES.length} Kritik Parça &amp; Takım Listesi
                </Link>
              </li>
              <li>
                <Link href="/kendin-yap" className="hover:text-[#090C1D]">
                  Kendin Yap / Ustadan Öğren ({DIY_LESSONS.length} Beceri)
                </Link>
              </li>
              <li>
                <Link href="/yenileme" className="hover:text-[#090C1D]">
                  Yenileme &amp; Modifikasyon (Temizlik, Boya, Sensör)
                </Link>
              </li>
              <li>
                <Link href="/teknik-veriler" className="hover:text-[#090C1D]">
                  Mazda R2 Teknik Veriler (Yağ, Kayış, PSI, Rot)
                </Link>
              </li>
              <li>
                <Link href="/notlar" className="hover:text-[#090C1D]">
                  Saha ve Araç Teyit Notları
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[#E8E8E8] pt-6 text-xs text-[#838383] sm:flex-row sm:items-center">
          <span className="font-mono uppercase tracking-[0.06em]">
            1994 KIA BESTA 2.2 DİZEL • MAZDA R2 (2184 CC)
          </span>
          <span>
            Güvenlik notu: Araç altına girmeden önce el freni + teker takozu kullanın.
          </span>
        </div>
      </div>
    </footer>
  );
}
