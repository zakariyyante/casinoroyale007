"use client";

import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { getCurrentYear } from "@/lib/utils";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-[#06091a]/95 backdrop-blur-sm py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3">
              <img src="/casinoroyale007_logo_transparent.png" alt="CasinoRoyale007 Logo" className="h-28 w-auto" />
              <span className="text-3xl font-bold tracking-tighter text-foreground uppercase">
                CasinoRoyale007
              </span>
            </Link>
            <p className="text-sm text-foreground/60">
              Your trusted resource for elite online casino reviews and exclusive bonus opportunities. We only partner with fully licensed and regulated platforms.
            </p>
            <div className="flex items-center gap-2">
              <span className="rounded bg-red-600 px-2 py-1 text-xs font-bold text-white">18+</span>
              <span className="text-xs text-foreground/60">BeGambleAware.org</span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-primary">Quick Links</h3>
            <nav className="flex flex-col gap-2">
              <Link href="/about-us" className="text-sm text-foreground/60 hover:text-primary">About Us</Link>
              <Link href="/contact-us" className="text-sm text-foreground/60 hover:text-primary">Contact Us</Link>
              <Link href="/terms-and-conditions" className="text-sm text-foreground/60 hover:text-primary">Terms & Conditions</Link>
              <Link href="/privacy-policy" className="text-sm text-foreground/60 hover:text-primary">Privacy Policy</Link>
              <Link href="/responsible-gambling" className="text-sm text-foreground/60 hover:text-primary">Responsible Gambling</Link>
              <Link href="/affiliate-disclosure" className="text-sm text-foreground/60 hover:text-primary">Affiliate Disclosure</Link>
            </nav>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-primary">Regulatory Compliance</h3>
            <p className="text-xs text-foreground/60">
              Gambling can be addictive. We encourage playing responsibly. If you or someone close to you is struggling with gambling, please contact these support organisations:
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center flex flex-col items-center gap-6">
          <p className="text-[10px] text-foreground/40">
            We are not a gambling operator. All bonus offers are subject to specific terms and conditions. Strictly 18+.
          </p>
          <p className="text-xs text-foreground/40">
            © {getCurrentYear()} CasinoRoyale007.com. All rights reserved. Gambling is strictly for adults aged 18 and over.
          </p>
          <div className="flex flex-wrap justify-center gap-8 items-center grayscale opacity-50 hover:opacity-100 transition-opacity">
            <a href="https://www.begambleaware.org/" target="_blank" rel="noopener noreferrer" className="hover:grayscale-0 transition-all">
              <img src="/gamble-aware-logo.svg" alt="BeGambleAware" className="h-6" />
            </a>
            <a href="https://www.gamstop.co.uk/" target="_blank" rel="noopener noreferrer" className="hover:grayscale-0 transition-all">
              <img src="/gamstop-vector-logo.svg" alt="GamStop" className="h-6" />
            </a>
            <a href="https://www.gamcare.org.uk/" target="_blank" rel="noopener noreferrer" className="hover:grayscale-0 transition-all">
              <img src="/gamcare.png" alt="GamCare" className="h-6" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
