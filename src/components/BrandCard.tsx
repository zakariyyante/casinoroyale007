"use client";

import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import Link from "next/link";
import { Star, ExternalLink, ShieldCheck, Gift, Zap } from "lucide-react";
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
      // Append gclid to the end of the URL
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

    // Umami tracking
    if (typeof window !== "undefined" && (window as any).umami) {
      (window as any).umami.track('brand_click', trackingData);
    }

    // Vercel Analytics tracking
    track('brand_click', trackingData);
  };

  const rating = partner.rating ?? (10 - (order - 1) * 0.1);
  
  const renderStars = () => {
    let stars = 4;
    if (order <= 3) stars = 5;
    else if (order <= 7) stars = 4.5;

    return (
      <div className="flex items-center gap-0.5 text-yellow-400">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={14}
            fill={i < Math.floor(stars) ? "currentColor" : i < stars ? "url(#halfStar)" : "none"}
            className={cn(i < stars ? "text-yellow-400" : "text-foreground/20")}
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
    <div className="group relative mb-4 overflow-hidden rounded-2xl border border-[#2e3a5c] bg-[#1e2337] transition-all hover:border-primary/50 hover:shadow-[0_0_20px_rgba(234,179,8,0.1)]">
      {/* Desktop Layout */}
      <div className="hidden md:flex items-stretch">
        {/* Left: Logo + Rating */}
        <div className="flex flex-col items-center justify-center gap-3 w-1/2 flex-shrink-0 bg-[#161b2e] p-5">
          <div className="relative w-full h-28 overflow-hidden rounded-xl bg-[#1a1f3a] p-3 flex items-center justify-center">
            <img
              src={getImageUrl(partner.logo)}
              alt={partner.name}
              className="h-full w-full object-contain"
              onError={(e) => (e.currentTarget.src = "/placeholder.svg")}
            />
            <div className="absolute left-0 top-0 rounded-br-lg bg-primary px-2 py-0.5 text-[10px] font-bold text-black">
              #{order}
            </div>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-4xl font-black text-foreground leading-none">{rating.toFixed(1)}</span>
            {renderStars()}
            <div className="text-[10px] text-foreground/50 mt-1">Min. Deposit £10</div>
          </div>
        </div>

        {/* Right: Bonus + CTA */}
        <div className="flex flex-col justify-center gap-4 w-1/2 px-8 py-6">
          <div>
            <div className="text-[10px] font-bold text-primary uppercase tracking-wider mb-1">WELCOME BONUS</div>
            <div className="text-2xl font-bold text-foreground leading-snug">{bonusText}</div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-xs text-foreground/60">
              <ShieldCheck size={14} className="text-accent" />
              Licensed
            </div>
            <div className="flex items-center gap-1.5 text-xs text-foreground/60">
              <Zap size={14} className="text-primary" />
              Fast Payouts
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleCtaClick}
              className="flex items-center justify-center rounded-lg bg-[#c8a45a] px-10 py-3.5 text-center font-bold text-[#1a1200] transition-all hover:bg-[#d4b06a] active:translate-y-[2px] active:border-b-0 border-b-[4px] border-[#9a7a3a] shadow-lg uppercase tracking-wider text-sm"
            >
              PLAY NOW
            </a>
            <Link href={`/reviews/${partner.id}`} className="text-sm font-medium text-foreground/40 hover:text-foreground transition-colors">
              Read Review
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="flex md:hidden">
        {/* Left: Logo + Rating stacked */}
        <div className="flex flex-col items-center justify-center gap-2 w-1/2 flex-shrink-0 bg-[#161b2e] p-3">
          <div className="relative w-full h-20 overflow-hidden rounded-lg bg-[#1a1f3a] p-2 flex items-center justify-center">
            <img
              src={getImageUrl(partner.logo)}
              alt={partner.name}
              className="h-full w-full object-contain"
              onError={(e) => (e.currentTarget.src = "/placeholder.svg")}
            />
            <div className="absolute left-0 top-0 rounded-br-md bg-primary px-1.5 py-0.5 text-[9px] font-bold text-black">
              #{order}
            </div>
          </div>
          <span className="text-2xl font-black text-foreground leading-none">{rating.toFixed(1)}</span>
          {renderStars()}
          <div className="text-[9px] text-foreground/50 text-center">Min. £10</div>
        </div>

        {/* Right: Bonus + CTA */}
        <div className="flex flex-col justify-center gap-3 w-1/2 px-4 py-4">
          <div>
            <div className="text-[9px] font-bold text-primary uppercase tracking-wider mb-0.5">WELCOME BONUS</div>
            <div className="text-sm font-bold text-foreground leading-snug">{bonusText}</div>
          </div>
          <a
            href={linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleCtaClick}
            className="flex items-center justify-center rounded-lg bg-[#c8a45a] px-4 py-3 text-center text-sm font-bold text-[#1a1200] transition-all hover:bg-[#d4b06a] active:translate-y-[2px] active:border-b-0 border-b-[4px] border-[#9a7a3a] shadow-lg uppercase tracking-wider"
          >
            PLAY NOW
          </a>
          <div className="text-[8px] text-foreground/30 italic leading-tight">
            *Min deposit £10. T&Cs apply.
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandCard;
