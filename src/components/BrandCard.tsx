"use client";

import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import { Star, ShieldCheck, Zap, ArrowRight } from "lucide-react";
import { ApiPageBrand } from "@/lib/mockDev";
import { getImageUrl } from "@/lib/api";
import { getStoredGclid } from "@/lib/cookies";
import { cn } from "@/lib/utils";

interface BrandCardProps {
  partner: ApiPageBrand;
  order: number;
  isMobile: boolean;
}

const BrandCard = ({ partner, order, isMobile: isMobileDevice }: BrandCardProps) => {
  const [linkUrl, setLinkUrl] = useState(partner.overrideLink || partner.link);

  useEffect(() => {
    const gclid = getStoredGclid();
    if (gclid) {
      setLinkUrl(`${partner.overrideLink || partner.link}${gclid}`);
    }
  }, [partner.link, partner.overrideLink]);

  const handleCtaClick = () => {
    const trackingData = {
      partner_name: partner.name,
      partner_id: String(partner.id),
      order: String(order),
      is_mobile: String(isMobileDevice),
      has_gclid: String(!!getStoredGclid()),
    };

    if (typeof window !== "undefined" && (window as any).umami) {
      (window as any).umami.track('brand_click', trackingData);
    }

    track('brand_click', trackingData);
  };

  const rating = partner.rating ?? (10 - (order - 1) * 0.1);

  const renderStars = (size = 12) => {
    let stars = 4;
    if (order <= 3) stars = 5;
    else if (order <= 7) stars = 4.5;

    return (
      <div className="flex items-center gap-0.5 text-yellow-400">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={size}
            fill={i < Math.floor(stars) ? "currentColor" : i < stars ? "url(#halfStar)" : "none"}
            className={cn(i < stars ? "text-yellow-400" : "text-white/20")}
          />
        ))}
        <svg width="0" height="0" className="absolute">
          <defs>
            <linearGradient id="halfStar">
              <stop offset="50%" stopColor="currentColor" />
              <stop offset="50%" stopColor="transparent" stopOpacity="1" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  };

  const bonusText = partner.isBonusTextOverridden ? partner.overrideBonusText : partner.bonusText;

  return (
    <div className="group relative mb-4 overflow-hidden rounded-2xl border border-[#4a4b44] bg-[#3B3C36] transition-all hover:border-white/20 hover:shadow-[0_0_24px_rgba(0,0,0,0.3)]">

      {/* Desktop Layout */}
      <div className="hidden md:flex items-stretch min-h-[150px]">

        {/* Col 1: Logo + Rating (casino background) */}
        <div
          className="relative flex flex-col items-center justify-center gap-3 w-[220px] flex-shrink-0 p-5 overflow-hidden"
          style={{ backgroundImage: "url(/casino-new.jpg)", backgroundSize: "cover", backgroundPosition: "center" }}
        >
          <div className="absolute inset-0 bg-[#1a1a14]/75" />

          <div className="absolute left-0 top-0 bg-blue-600 px-3 py-1 text-[11px] font-bold text-white rounded-br-lg z-10">
            #{order}
          </div>

          <div className="relative z-10 w-full h-[80px] flex items-center justify-center">
            <img
              src={getImageUrl(partner.logo)}
              alt={partner.name}
              className="h-full w-full object-contain drop-shadow-lg"
              onError={(e) => (e.currentTarget.src = "/placeholder.svg")}
            />
          </div>

          <div className="relative z-10 flex flex-col items-center gap-1">
            <div className="flex items-center gap-1.5">
              {renderStars(14)}
              <span className="text-sm font-bold text-white">{rating.toFixed(1)}/5</span>
            </div>
            <div className="text-[10px] text-white/50 uppercase tracking-wider">VERIFICADO OFICIAL</div>
          </div>
        </div>

        {/* Col 2: Name + Bonus + Payment icons */}
        <div className="flex flex-col justify-center gap-2 px-7 py-5 flex-1 border-l border-white/10">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-base font-bold text-white">{partner.name}</span>
            <span className="flex items-center gap-1 bg-blue-600/20 text-blue-300 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-blue-500/30">
              <ShieldCheck size={9} />
              VERIFICADO
            </span>
          </div>

          <div className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">BÓNUS DE BOAS-VINDAS</div>
          <div className="text-2xl font-black text-white leading-tight">{bonusText}</div>

          <div className="flex items-center gap-2 mt-1">
            {["MB", "VISA", "MC", "Skrill"].map((p) => (
              <span
                key={p}
                className="text-[9px] font-bold text-white/50 border border-white/15 rounded px-1.5 py-0.5 bg-white/5"
              >
                {p}
              </span>
            ))}
          </div>
        </div>

        {/* Col 3: Features */}
        <div className="flex flex-col justify-center gap-3 px-7 py-5 w-[230px] flex-shrink-0 border-l border-white/10">
          <div className="flex items-center gap-2.5 text-[13px] text-white/80">
            <span className="text-green-400 font-bold text-base leading-none">✓</span>
            <ShieldCheck size={13} className="text-green-400" />
            Licenciado
          </div>
          <div className="flex items-center gap-2.5 text-[13px] text-white/80">
            <span className="text-green-400 font-bold text-base leading-none">✓</span>
            <Zap size={13} className="text-green-400" />
            Pagamentos Rápidos
          </div>
          <div className="flex items-center gap-2.5 text-[13px] text-white/80">
            <span className="text-green-400 font-bold text-base leading-none">✓</span>
            Depósito Mín. €10
          </div>
        </div>

        {/* Col 4: CTA */}
        <div className="flex flex-col items-center justify-center gap-3 px-6 py-5 w-[175px] flex-shrink-0 border-l border-white/10">
          <a
            href={linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleCtaClick}
            className="flex items-center justify-center gap-1.5 w-full rounded-lg bg-blue-600 hover:bg-blue-500 px-5 py-3.5 text-center text-[13px] font-bold text-white uppercase tracking-wide transition-all shadow-[0_4px_0_#1e3a8a] active:shadow-none active:translate-y-[3px]"
          >
            JOGAR AGORA <ArrowRight size={14} />
          </a>
          <div className="flex items-center gap-1.5 text-[10px] text-green-400">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 flex-shrink-0" />
            PAGAMENTO INSTANTÂNEO
          </div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="flex md:hidden">
        {/* Left: Logo + Rating */}
        <div
          className="relative flex flex-col items-center justify-center gap-2 w-[150px] flex-shrink-0 p-4 overflow-hidden"
          style={{ backgroundImage: "url(/casino-new.jpg)", backgroundSize: "cover", backgroundPosition: "center" }}
        >
          <div className="absolute inset-0 bg-[#1a1a14]/75" />

          <div className="absolute left-0 top-0 bg-blue-600 px-2 py-0.5 text-[9px] font-bold text-white rounded-br-md z-10">
            #{order}
          </div>

          <div className="relative z-10 w-full h-[56px] flex items-center justify-center">
            <img
              src={getImageUrl(partner.logo)}
              alt={partner.name}
              className="h-full w-full object-contain drop-shadow-lg"
              onError={(e) => (e.currentTarget.src = "/placeholder.svg")}
            />
          </div>

          <div className="relative z-10 flex flex-col items-center gap-0.5">
            <div className="flex items-center gap-1">
              {renderStars(11)}
              <span className="text-[10px] font-bold text-white">{rating.toFixed(1)}/5</span>
            </div>
            <div className="text-[8px] text-white/50 uppercase tracking-wider">VERIFICADO OFICIAL</div>
          </div>
        </div>

        {/* Right: Bonus + CTA */}
        <div className="flex flex-col justify-center gap-3 flex-1 px-4 py-4">
          <div>
            <div className="text-[9px] font-bold text-blue-400 uppercase tracking-wider mb-0.5">BÓNUS DE BOAS-VINDAS</div>
            <div className="text-sm font-bold text-white leading-snug">{bonusText}</div>
          </div>
          <a
            href={linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleCtaClick}
            className="flex items-center justify-center gap-1 rounded-lg bg-blue-600 hover:bg-blue-500 px-4 py-2.5 text-center text-xs font-bold text-white uppercase tracking-wider transition-all shadow-[0_3px_0_#1e3a8a] active:shadow-none active:translate-y-[2px]"
          >
            JOGAR AGORA <ArrowRight size={11} />
          </a>
          <div className="text-[8px] text-white/30 italic leading-tight">
            *Depósito mín. €10. Aplicam-se T&Cs.
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandCard;
