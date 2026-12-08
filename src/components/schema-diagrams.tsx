import { RichText } from "@/components/rich-text";

export function SchemaDiagram({
  type,
}: {
  type: "thermostat" | "clutch" | "shift" | "driveshaft";
}) {
  if (type === "thermostat") {
    return (
      <div className="flex h-full flex-col justify-between gap-3 rounded-2xl border border-[#E8E8E8] bg-[#F8F9FA] p-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.07em] text-[#838383]">
          NEDEN ÇİFT KAPAKLI TERMOSTAT ŞART?
        </p>
        <div className="space-y-3">
          <div className="rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] p-3.5">
            <span className="inline-flex rounded-full border border-[#00C07A] bg-white px-3 py-0.5 font-mono text-[11px] font-bold text-[#047857]">
              DOĞRU • WW54EM-88A
            </span>
            <p className="mt-2 text-sm leading-relaxed text-[#646464]">
              <RichText text="Altındaki **ikinci kapak** açılınca suyun motor içinde boşa dönmesini keser; sıcak suyu **radyatöre yollar**." />
            </p>
          </div>
          <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-3.5">
            <span className="inline-flex rounded-full border border-[#DC2626] bg-white px-3 py-0.5 font-mono text-[11px] font-bold text-[#B91C1C]">
              YANLIŞ • BOŞ / W54-82
            </span>
            <p className="mt-2 text-sm leading-relaxed text-[#646464]">
              <RichText text="Alt kapağı olmayan parça takılırsa veya yuva **boş** bırakılırsa su radyatöre gitmez — !!hararet yapar!!." />
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (type === "clutch") {
    const rows = [
      { n: "1", text: "**İÇERİDEKİ:** Pedala 4–5 kez bas, **DİPTE TUT**.", danger: false },
      { n: "2", text: "**ALTTAKİ:** `8/10 mm` memeyi yarım tur **AÇ** ve **KAPAT**.", danger: false },
      { n: "3", text: "**İÇERİDEKİ:** Meme kapanınca pedalı **BIRAK**.", danger: false },
      { n: "!", text: "**ALTIN KURAL:** `DOT 4` kabı boşalmasın — her 3 turda ekle.", danger: true },
    ];
    return (
      <div className="flex h-full flex-col justify-between gap-3 rounded-2xl border border-[#E8E8E8] bg-[#F8F9FA] p-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.07em] text-[#838383]">
          2 KİŞİ HAVA ALMA DÖNGÜSÜ
        </p>
        <div className="space-y-2">
          {rows.map((r) => (
            <div
              key={r.n}
              className={`flex items-center gap-3 rounded-xl border p-2.5 ${
                r.danger
                  ? "border-[#FECACA] bg-[#FEF2F2]"
                  : "border-[#E8E8E8] bg-white"
              }`}
            >
              <span
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 bg-white font-display text-sm font-extrabold ${
                  r.danger
                    ? "border-[#DC2626] text-[#DC2626]"
                    : "border-[#0091FF] text-[#0091FF]"
                }`}
              >
                {r.n}
              </span>
              <p className="text-xs leading-snug text-[#646464] sm:text-sm">
                <RichText text={r.text} />
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "shift") {
    return (
      <div className="flex h-full flex-col justify-between gap-3 rounded-2xl border border-[#E8E8E8] bg-[#F8F9FA] p-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.07em] text-[#838383]">
          ACİL &ldquo;X&rdquo; KELEPÇE KİLİDİ
        </p>
        <div className="rounded-xl border border-[#E8E8E8] bg-white p-4">
          <p className="text-xs font-semibold text-[#646464]">Manivela Pimi + Halat Gözü</p>
          <svg
            viewBox="0 0 320 110"
            className="my-2 h-24 w-full"
            role="img"
            aria-label="Vites halatı gözü ve manivela pimine çapraz X kelepçe kilidi şeması"
          >
            <rect x="20" y="47" width="280" height="16" rx="8" fill="#D4D4D4" stroke="#646464" strokeWidth="2" />
            <circle cx="160" cy="55" r="28" fill="#FFFFFF" stroke="#2A2A2A" strokeWidth="4" />
            <circle cx="160" cy="55" r="12" fill="#F8F9FA" stroke="#2A2A2A" strokeWidth="2.5" />
            <line x1="126" y1="24" x2="194" y2="86" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
            <line x1="126" y1="86" x2="194" y2="24" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
          </svg>
          <p className="text-xs font-bold text-[#B91C1C]">
            Kırmızı Çapraz = 2–3 Kalın Cırt Kelepçe (4.8 mm+)
          </p>
        </div>
        <p className="text-xs leading-relaxed text-[#646464] sm:text-sm">
          <RichText text='Plastik burç dağıldığında gözü pime oturt; **`4.8 mm+` kalın cırt kelepçeyi** veya `1.5 mm` teli üstten çapraz (**"X"**) sarıp kilitle.' />
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between gap-3 rounded-2xl border border-[#E8E8E8] bg-[#F8F9FA] p-4">
      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.07em] text-[#838383]">
        ÇEKİCİ KURALI — ŞAFTI AYIR &amp; BAĞLA
      </p>
      <div className="rounded-xl border border-[#E8E8E8] bg-white p-3.5">
        <svg
          viewBox="0 0 420 140"
          className="h-32 w-full"
          role="img"
          aria-label="Arkadan itişli Kia Besta çekici şaft ayırma ve öne yukarı bağlama şeması"
        >
          <text x="10" y="16" fontSize="10" fontWeight="700" fill="#838383" fontFamily="monospace">
            ŞASE ALTI
          </text>
          <line x1="10" y1="24" x2="410" y2="24" stroke="#2A2A2A" strokeWidth="3" />
          <rect x="14" y="48" width="102" height="52" rx="10" fill="#F8F9FA" stroke="#2A2A2A" strokeWidth="2.5" />
          <text x="65" y="79" textAnchor="middle" fontSize="12" fontWeight="700" fill="#090C1D">
            ŞANZIMAN
          </text>
          <circle cx="372" cy="72" r="26" fill="#EFF8FF" stroke="#0091FF" strokeWidth="2.5" />
          <text x="372" y="77" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369A1">
            DİF.
          </text>
          <line x1="116" y1="74" x2="318" y2="56" stroke="#646464" strokeWidth="9" strokeLinecap="round" />
          <line x1="116" y1="74" x2="318" y2="56" stroke="#D4D4D4" strokeWidth="3" strokeLinecap="round" />
          <polyline points="292,24 304,58 316,24" fill="none" stroke="#DC2626" strokeWidth="3.5" />
          <rect x="172" y="30" width="124" height="20" rx="10" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" />
          <text x="234" y="44" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#B91C1C">
            ÖNE + YUKARI BAĞLA!
          </text>
          <line x1="214" y1="108" x2="128" y2="108" stroke="#00C07A" strokeWidth="3" />
          <polygon points="120,108 132,102 132,114" fill="#00C07A" />
          <text x="124" y="128" fontSize="10.5" fontWeight="700" fill="#047857">
            Şanzımandan çıkmasın!
          </text>
          <rect x="292" y="110" width="118" height="22" rx="11" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
          <text x="351" y="125" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#92400E">
            4× 14 mm FLANŞ SÖK
          </text>
        </svg>
      </div>
      <p className="text-xs leading-relaxed text-[#646464] sm:text-sm">
        <RichText text="**Öncelik:** Kayar kasa veya arka tekeri kaldıran çekici. Arka teker yerde çekilecekse flanşı işaretle, `4× 14 mm` cıvatayı sök, şaftı şanzımandan çıkmayacak şekilde **öne + yukarı** bağla." />
      </p>
    </div>
  );
}
