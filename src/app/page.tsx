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
        headText={landingPage?.headText || "Premier Online Casino Platforms — June 2026"} 
        headParagraph={landingPage?.headParagraph || "Explore top-tier online casinos featuring high-value bonuses."} 
      />

      <section id="brands" className="bg-background py-8">
        <BrandList partners={brands} isMobile={isMobile} />
      </section>

      {/* Unique UI Section - Why Choose Us */}
      <section className="py-20 bg-panel/20 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold md:text-5xl mb-4">Why Rely on <span className="text-primary">realukcasino</span>?</h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">We provide transparent, data-driven reviews to help you identify the safest and most rewarding gaming sites available.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "Regulated & Safe", desc: "Every casino we recommend is strictly monitored and secure for all users." },
              { icon: Zap, title: "Quick Cashouts", desc: "We focus on platforms that provide rapid or same-day payment processing." },
              { icon: Award, title: "Unique Promotions", desc: "Gain access to exclusive deals and rewards that aren't available elsewhere." },
              { icon: Users, title: "Community Insights", desc: "Authentic testimonials from actual players to help inform your decision." }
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
            <h2 className="text-3xl font-bold mb-6">Your Essential Guide to Top Online Casinos</h2>
            <p className="mb-4">
              Finding the perfect online casino can be a challenge with so many options out there. At realukcasino, we simplify this process by providing thorough reviews and the latest news on the top platforms in the industry.
            </p>
            <h3 className="text-2xl font-bold mb-4">Key Features of a Great Online Casino</h3>
            <ul className="list-disc pl-6 mb-6 space-y-2 text-foreground/80">
              <li><strong>Regulatory Approval:</strong> Always confirm that the casino possesses a legitimate and recognized operating license.</li>
              <li><strong>Variety of Games:</strong> Seek out a broad range of slots, table games, and live dealer experiences from leading developers such as NetEnt and Microgaming.</li>
              <li><strong>Secure Banking:</strong> The finest casinos provide various safe payment methods, including credit cards, digital wallets like PayPal, and direct bank transfers.</li>
              <li><strong>Reliable Support:</strong> Round-the-clock assistance via live chat, email, or telephone is essential for a smooth gaming experience.</li>
            </ul>
            <p>
              Our expert team regularly checks the market to ensure our advice stays current and helpful for our visitors. Whether you're an experienced gambler or just starting out, we're dedicated to helping you play in a safe and responsible manner.
            </p>
          </div>
        </div>
      </section>

      <FAQ />
      <CookieConsent />
    </div>
  );
}
