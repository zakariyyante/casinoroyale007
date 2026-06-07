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
        headText={landingPage?.headText || "Top-Rated UK Online Casinos — June 2026"} 
        headParagraph={landingPage?.headParagraph || "Discover elite online gaming destinations with exceptional bonus offers."} 
      />

      <section id="brands" className="bg-background py-8">
        <BrandList partners={brands} isMobile={isMobile} />
      </section>

      {/* Unique UI Section - Why Choose Us */}
      <section className="py-20 bg-panel/20 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold md:text-5xl mb-4">Why Trust <span className="text-primary">BestUKCasinosHub</span>?</h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">We deliver objective, expert-led evaluations to ensure you find the most secure and lucrative gaming platforms available today.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "Fully Regulated", desc: "Our featured casinos maintain strict compliance with industry safety standards." },
              { icon: Zap, title: "Rapid Payouts", desc: "We prioritize sites that offer efficient and lightning-fast withdrawal processes." },
              { icon: Award, title: "Elite Rewards", desc: "Unlock specialized promotions and high-tier bonuses curated for our community." },
              { icon: Users, title: "Player Feedback", desc: "Real experiences from actual users to provide you with a transparent view." }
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

      {/* Large Content Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose prose-invert">
            <h2 className="text-3xl font-bold mb-6">Your Definitive Resource for Premium Online Gaming</h2>
            <p className="mb-4">
              Navigating the vast landscape of digital casinos can be overwhelming. At BestUKCasinosHub, we streamline your search by offering comprehensive insights and up-to-the-minute details on the industry's leading platforms.
            </p>
            <h3 className="text-2xl font-bold mb-4">What Defines a Top-Tier Online Casino?</h3>
            <ul className="list-disc pl-6 mb-6 space-y-2 text-foreground/80">
              <li><strong>Licensing & Compliance:</strong> Always verify that a platform operates under a recognized and valid gaming authority.</li>
              <li><strong>Extensive Game Library:</strong> Look for a diverse selection of slots, classic table games, and immersive live dealer options from premier software providers.</li>
              <li><strong>Secure Financial Transactions:</strong> The best sites offer a variety of protected payment methods, including major cards, e-wallets, and direct transfers.</li>
              <li><strong>Dedicated Customer Care:</strong> Access to 24/7 support through multiple channels is vital for a seamless user experience.</li>
            </ul>
            <p>
              Our dedicated team constantly monitors the market to ensure our recommendations remain accurate and beneficial. Whether you are a veteran player or a newcomer, we are committed to promoting a safe and responsible gaming environment.
            </p>
          </div>
        </div>
      </section>

      <FAQ />
      <CookieConsent />
    </div>
  );
}
