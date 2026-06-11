"use client";

import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import { Star, ArrowRight } from "lucide-react";
import { ApiPageBrand } from "@/lib/mockDev";
import { getImageUrl } from "@/lib/api";
import { getStoredGclid } from "@/lib/cookies";
import { cn } from "@/lib/utils";

interface BrandCardProps {
  partner: ApiPageBrand;
  order: number;
  isMobile: boolean;
}

const badgeLabel = (order: number) => {
  if (order === 1) return "MOST POPULAR";
  if (order === 2) return "TOP RATED";
  if (order === 3) return "EDITOR'S PICK";
  return `#${order}`;
};

const voteCount = (rating: number, order: number) =>
  Math.max(1000, Math.round(rating * 3050) - order * 180).toLocaleString();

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
      (window as any).umami.track("brand_click", trackingData);
    }

    track("brand_click", trackingData);
  };

  const rating = partner.rating ?? (10 - (order - 1) * 0.1);

  const renderStars = (size = 18) => {
    let stars = 4;
    if (order <= 3) stars = 5;
    else if (order <= 7) stars = 4.5;

    return (
      <div className="flex items-center gap-0.5">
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
    <div className="group relative mb-4 overflow-hidden rounded-2xl border border-[#1e2f5c] bg-[#0d1533] transition-all hover:border-[#2a4a80] hover:shadow-[0_0_32px_rgba(37,99,235,0.15)]">

      {/* Badge */}
      <div className="absolute left-0 top-0 z-10 rounded-br-xl bg-[#f5c000] px-3 py-1.5 text-[11px] font-black text-[#1a1200] uppercase tracking-wide">
        {badgeLabel(order)}
      </div>

      {/* ── Desktop ── */}
      <div className="hidden md:flex flex-col">

        {/* Main row: logo+bonus | divider | rating */}
        <div className="flex items-stretch min-h-[148px] pt-7">

          {/* Left: Logo + Bonus */}
          <div className="flex flex-col justify-center gap-3 px-8 py-5 flex-1">
            <div className="h-[56px] w-[160px]">
              <img
                src={getImageUrl(partner.logo)}
                alt={partner.name}
                className="h-full w-full object-contain drop-shadow-lg"
                onError={(e) => (e.currentTarget.src = "/placeholder.svg")}
              />
            </div>
            <div>
              <div className="text-[11px] font-bold text-[#f5c000] uppercase tracking-wider mb-1">
                WELCOME BONUS
              </div>
              <div className="text-xl font-black text-white leading-snug">{bonusText}</div>
            </div>
          </div>

          {/* Vertical divider */}
          <div className="w-px bg-white/10 my-6 flex-shrink-0" />

          {/* Right: Rating */}
          <div className="flex flex-col items-center justify-center gap-2 w-[200px] flex-shrink-0 px-8 py-5">
            <span className="text-[64px] font-black text-white leading-none tracking-tight">
              {rating.toFixed(1)}
            </span>
            {renderStars(20)}
            <span className="text-[12px] text-white/50 font-medium">
              {voteCount(rating, order)} Votes
            </span>
          </div>
        </div>

        {/* Full-width CTA */}
        <div className="px-5 pb-5 flex flex-col items-center gap-2">
          <a
            href={linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleCtaClick}
            className="flex items-center justify-center gap-2 w-full rounded-xl bg-[#f5c000] hover:bg-[#ffd428] px-6 py-4 text-center text-[15px] font-black text-[#1a1200] uppercase tracking-wide transition-all shadow-[0_5px_0_#b8920a] active:shadow-none active:translate-y-[4px]"
          >
            PLAY NOW <ArrowRight size={17} />
          </a>
          <span className="text-[11px] text-white/30">Min. Deposit - £10</span>
        </div>
      </div>

      {/* ── Mobile ── */}
      <div className="flex md:hidden flex-col">

        {/* Main row */}
        <div className="flex items-stretch min-h-[110px] pt-7">

          {/* Left: Logo + stars */}
          <div className="flex flex-col items-center justify-center gap-2 w-[130px] flex-shrink-0 px-4 py-4">
            <div className="h-[44px] w-full">
              <img
                src={getImageUrl(partner.logo)}
                alt={partner.name}
                className="h-full w-full object-contain"
                onError={(e) => (e.currentTarget.src = "/placeholder.svg")}
              />
            </div>
            {renderStars(13)}
            <span className="text-sm font-black text-white leading-none">{rating.toFixed(1)}</span>
            <span className="text-[9px] text-white/40">{voteCount(rating, order)} Votes</span>
          </div>

          {/* Vertical divider */}
          <div className="w-px bg-white/10 my-4 flex-shrink-0" />

          {/* Right: Bonus */}
          <div className="flex flex-col justify-center gap-1.5 flex-1 px-4 py-4">
            <div className="text-[9px] font-bold text-[#f5c000] uppercase tracking-wider">
              WELCOME BONUS
            </div>
            <div className="text-sm font-bold text-white leading-snug">{bonusText}</div>
          </div>
        </div>

        {/* Full-width CTA */}
        <div className="px-4 pb-4 flex flex-col items-center gap-1.5">
          <a
            href={linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleCtaClick}
            className="flex items-center justify-center gap-1.5 w-full rounded-xl bg-[#f5c000] hover:bg-[#ffd428] px-4 py-3 text-center text-sm font-black text-[#1a1200] uppercase tracking-wide transition-all shadow-[0_4px_0_#b8920a] active:shadow-none active:translate-y-[3px]"
          >
            PLAY NOW <ArrowRight size={13} />
          </a>
          <span className="text-[9px] text-white/30">Min. Deposit - £10</span>
        </div>
      </div>
    </div>
  );
};

export default BrandCard;
