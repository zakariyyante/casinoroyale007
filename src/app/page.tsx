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
        headText={landingPage?.headText || "Os Melhores Cassinos Online do Reino Unido — Junho 2026"} 
        headParagraph={landingPage?.headParagraph || "Descubra destinos de jogo online de elite com ofertas de bónus excecionais."} 
      />

      <section id="brands" className="bg-background py-8">
        <BrandList partners={brands} isMobile={isMobile} />
      </section>

      {/* Unique UI Section - Why Choose Us */}
      <section className="py-20 bg-panel/20 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold md:text-5xl mb-4">Porque Confiar no <span className="text-primary">CasinoEscolha</span>?</h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">Fornecemos avaliações objetivas e lideradas por especialistas para garantir que encontra as plataformas de jogo mais seguras e rentáveis disponíveis hoje.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "Totalmente Regulamentado", desc: "Os cassinos que apresentamos mantêm uma conformidade rigorosa com os padrões de segurança do setor." },
              { icon: Zap, title: "Pagamentos Rápidos", desc: "Priorizamos sites que oferecem processos de levantamento eficientes e ultrarrápidos." },
              { icon: Award, title: "Recompensas de Elite", desc: "Desbloqueie promoções especializadas e bónus de alto nível criados para a nossa comunidade." },
              { icon: Users, title: "Opinião dos Jogadores", desc: "Experiências reais de utilizadores para lhe proporcionar uma visão transparente e honesta." }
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
            <h2 className="text-3xl font-bold mb-6">O Seu Guia Definitivo para o Jogo Online Premium</h2>
            <p className="mb-4">
              Navegar no vasto universo dos cassinos digitais pode ser avassalador. No CasinoEscolha, simplificamos a sua pesquisa ao oferecer informações abrangentes e detalhes atualizados sobre as plataformas líderes do setor.
            </p>
            <h3 className="text-2xl font-bold mb-4">O Que Define um Cassino Online de Topo?</h3>
            <ul className="list-disc pl-6 mb-6 space-y-2 text-foreground/80">
              <li><strong>Licenciamento e Conformidade:</strong> Verifique sempre se uma plataforma opera sob uma autoridade de jogo reconhecida e válida.</li>
              <li><strong>Biblioteca de Jogos Extensa:</strong> Procure uma seleção diversificada de slots, jogos de mesa clássicos e opções de dealer ao vivo dos melhores fornecedores de software.</li>
              <li><strong>Transações Financeiras Seguras:</strong> Os melhores sites oferecem uma variedade de métodos de pagamento protegidos, incluindo cartões principais, carteiras eletrónicas e transferências diretas.</li>
              <li><strong>Apoio ao Cliente Dedicado:</strong> O acesso a suporte 24/7 através de múltiplos canais é fundamental para uma experiência de utilizador sem problemas.</li>
            </ul>
            <p>
              A nossa equipa dedicada monitoriza constantemente o mercado para garantir que as nossas recomendações permanecem precisas e benéficas. Seja um jogador experiente ou um novato, estamos comprometidos a promover um ambiente de jogo seguro e responsável.
            </p>
          </div>
        </div>
      </section>

      <FAQ />
      <CookieConsent />
    </div>
  );
}
