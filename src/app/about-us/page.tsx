export const dynamic = "force-dynamic";

export default function AboutUs() {
  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-8">Sobre o <span className="text-primary">CasinoEscolha</span></h1>
      <div className="max-w-3xl prose prose-invert">
        <p className="text-lg text-foreground/70 mb-6">
          O CasinoEscolha é o seu principal destino para informações fiáveis e atualizadas sobre o setor dos cassinos digitais. O nosso objetivo é proporcionar uma experiência de jogo segura, transparente e emocionante a cada visitante.
        </p>
        <h2 className="text-2xl font-bold mb-4">A Nossa Experiência Profissional</h2>
        <p className="mb-6">
          Com vasta experiência no setor do iGaming, a nossa equipa de especialistas avalia e valida meticulosamente a integridade de cada plataforma que apresentamos. Priorizamos fatores essenciais como a segurança dos jogadores, a variedade de jogos e a velocidade dos levantamentos em detrimento de promoções superficiais.
        </p>
        <h2 className="text-2xl font-bold mb-4">Os Nossos Valores Fundamentais</h2>
        <p className="mb-6">
          A transparência é a base do nosso trabalho. Somos totalmente abertos acerca das nossas relações de afiliado para garantir que as nossas avaliações permanecem imparciais e centradas na experiência do jogador. Além disso, somos defensores apaixonados do jogo responsável e colaboramos com as principais organizações para incentivar práticas seguras.
        </p>
      </div>
    </div>
  );
}
