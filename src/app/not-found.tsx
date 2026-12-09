import Link from "next/link";
import {
  ArrowLeft,
  ClipboardCheck,
  Compass,
  GraduationCap,
  PackageCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

export default function NotFound() {
  const quickLinks = [
    {
      href: "/",
      label: "Ana Sayfa & Belirti İndeksi",
      desc: "Tüm acil arıza senaryolarına geri dön",
      icon: Wrench,
      accent: "hover:border-[#0091FF] text-[#0091FF]",
    },
    {
      href: "/ariza-bul",
      label: "3 Soruda Arıza Bul",
      desc: "Belirtiyi 3 adımda eleyip çözüm sayfasını aç",
      icon: Compass,
      accent: "hover:border-[#6647F0] text-[#6647F0]",
    },
    {
      href: "/muadil-parcalar",
      label: "Muadil Parça Tablosu",
      desc: "OEM, muadil kodları ve yanlış parça uyarıları",
      icon: PackageCheck,
      accent: "hover:border-[#D97706] text-[#D97706]",
    },
    {
      href: "/bagaj-listesi",
      label: "Bagaj & Takım Listesi",
      desc: "Yolda bırakmayacak kritik parçalar ve anahtarlar",
      icon: ClipboardCheck,
      accent: "hover:border-[#00C07A] text-[#00C07A]",
    },
    {
      href: "/kendin-yap",
      label: "Kendin Yap / Ustadan Öğren",
      desc: "Bakım aralıkları ve adım adım uygulama listesi",
      icon: GraduationCap,
      accent: "hover:border-[#16C0A4] text-[#16C0A4]",
    },
    {
      href: "/yenileme",
      label: "Yenileme & Modifikasyon",
      desc: "Motor üstü ısıya dayanıklı boya ve elektrik dokunuşları",
      icon: Sparkles,
      accent: "hover:border-[#6647F0] text-[#6647F0]",
    },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="space-y-6 rounded-[28px] border border-[#E8E8E8] bg-[#F8F9FA] p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#2A2A2A] bg-white px-3.5 py-1 font-mono text-xs font-extrabold text-[#090C1D]">
            404
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD6FE] bg-[#F3F0FF] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-[0.06em] text-[#6647F0]">
            <span className="h-2 w-2 rounded-full bg-[#6647F0]" />
            SAYFA BULUNAMADI
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="font-display text-3xl font-extrabold tracking-[-0.035em] text-[#090C1D] sm:text-4xl">
            Aradığın Sayfa Burada Yok
          </h1>
          <p className="text-sm leading-relaxed text-[#646464] sm:text-base">
            Bağlantı değişmiş veya adres hatalı yazılmış olabilir. 1994 Kia Besta 2.2 Dizel (Mazda
            R2) rehberindeki ana bölümlerden doğrudan devam edebilirsin.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {quickLinks.map(({ href, label, desc, icon: Icon, accent }) => (
            <Link
              key={href}
              href={href}
              className={`group flex items-start gap-3 rounded-[20px] border border-[#E8E8E8] bg-white p-4 transition-colors ${accent}`}
            >
              <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E8E8E8] bg-[#F8F9FA]">
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-sm font-extrabold text-[#090C1D] group-hover:underline">
                  {label}
                </p>
                <p className="mt-0.5 text-xs text-[#646464]">{desc}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="border-t border-[#E8E8E8] pt-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#2A2A2A] bg-white px-5 py-2 text-xs font-bold text-[#090C1D] transition-all hover:border-[#0091FF] hover:text-[#0369A1] active:scale-[0.98]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Ana Sayfaya Dön
          </Link>
        </div>
      </div>
    </div>
  );
}
