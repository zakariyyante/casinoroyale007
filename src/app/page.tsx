import { headers } from "next/headers";
import Hero from "@/components/Hero";
import BrandList from "@/components/BrandList";
import FAQ from "@/components/FAQ";
import CookieConsent from "@/components/CookieConsent";
import { getLandingPageData, getPageBrands } from "@/lib/api";
import { ShieldCheck, Zap, Award, Users } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ gclid?: string }>;
}) {
  const headerList = await headers();
  const userAgent = headerList.get("user-agent") || "";
  const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
  const isMobile = mobileRegex.test(userAgent);
  const { gclid } = await searchParams;
  const hasGclid = !!gclid;

  const landingPage = await getLandingPageData();
  const brands = landingPage ? await getPageBrands(landingPage.id, isMobile, hasGclid) : [];

  return (
    <div className="flex flex-col">
      <Hero 
        headText={landingPage?.headText || "The Royal Choice of UK Online Casinos — June 2026"} 
        headParagraph={landingPage?.headParagraph || "Discover elite online gaming destinations with exceptional bonus offers."} 
      />

      <section id="brands" className="bg-background py-8">
        <BrandList partners={brands} isMobile={isMobile} />
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-panel/20 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold md:text-5xl mb-4">Why Trust <span className="text-primary">CasinoRoyale007</span>?</h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">We provide objective, expert-led reviews to ensure you find the safest and most rewarding gaming platforms available today.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "Fully Regulated", desc: "The casinos we feature maintain strict compliance with industry security standards." },
              { icon: Zap, title: "Fast Payments", desc: "We prioritise sites that offer efficient and ultra-fast withdrawal processes." },
              { icon: Award, title: "Elite Rewards", desc: "Unlock specialist promotions and top-tier bonuses created for our community." },
              { icon: Users, title: "Player Reviews", desc: "Real user experiences to give you a transparent and honest insight." }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center p-6 rounded-2xl bg-panel border border-border hover:border-primary/30 transition-all">
                <div className="mb-4 p-3 rounded-full bg-primary/10 text-primary">
                  <item.icon size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-foreground/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose prose-invert">
            <h2 className="text-3xl font-bold mb-6">How to Pick the Right Online Casino in 2026</h2>
            <p className="mb-4">
              With hundreds of platforms competing for your attention, choosing where to play has never been more complex. At CasinoRoyale007, we cut through the noise — independently testing every site so you can focus on what actually matters: playing with confidence.
            </p>
            <h3 className="text-2xl font-bold mb-4">The Four Things That Separate Good Casinos from Great Ones</h3>
            <ul className="list-disc pl-6 mb-6 space-y-2 text-foreground/80">
              <li><strong>A Legitimate Licence:</strong> Every site we recommend holds a current licence from a recognised authority. No licence, no listing — full stop.</li>
              <li><strong>Games Worth Playing:</strong> We look for a broad catalogue of slots, table games and live dealer titles from proven software studios, not just quantity.</li>
              <li><strong>Fast, Flexible Payments:</strong> Top-tier casinos process withdrawals quickly and support the methods players actually use — cards, e-wallets and bank transfers.</li>
              <li><strong>Real Support, Not Bots:</strong> Genuine 24/7 assistance across live chat, email and phone separates the professionals from the rest.</li>
            </ul>
            <p>
              We refresh our rankings regularly as offers and operators evolve. Bookmark this page and check back — our team is always working to make sure you have the most current intelligence before you deposit a penny.
            </p>
          </div>
        </div>
      </section>

      <FAQ />
      <CookieConsent />
    </div>
  );
}
