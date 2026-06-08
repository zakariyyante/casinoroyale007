export const dynamic = "force-dynamic";

export default function ResponsibleGambling() {
  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-8">Promoção do <span className="text-primary">Jogo Seguro</span></h1>
      <div className="max-w-4xl prose prose-invert">
        <p className="text-lg text-foreground/70 mb-8">
          No CasinoEscolha, estamos dedicados a promover um ambiente de jogo seguro e responsável. Acreditamos que o jogo deve ser sempre uma atividade de lazer divertida e nunca ser encarado como uma solução financeira ou uma fuga aos desafios pessoais.
        </p>

        <h2 className="text-2xl font-bold mb-4">Boas Práticas para um Jogo Seguro</h2>
        <ul className="list-disc pl-6 mb-8 space-y-2">
          <li>Defina um orçamento claro e cumpra-o sem exceção.</li>
          <li>Aposte apenas os fundos que está preparado para perder.</li>
          <li>Evite tentar recuperar perdas aumentando as suas apostas.</li>
          <li>Faça pausas regulares para manter uma perspetiva saudável.</li>
          <li>Nunca jogue sob stress emocional ou pressão.</li>
        </ul>

        <h2 className="text-2xl font-bold mb-4">Identificar os Sinais de Alerta</h2>
        <p className="mb-6">
          Se sentir que os seus hábitos de jogo estão a tornar-se difíceis de gerir, considere o seguinte:
        </p>
        <ul className="list-disc pl-6 mb-8 space-y-2">
          <li>Está a usar o jogo como forma de evitar o tédio ou a infelicidade?</li>
          <li>Sente uma necessidade imediata de jogar novamente após uma perda?</li>
          <li>Continua a jogar até que todos os seus fundos disponíveis se esgotem?</li>
          <li>Alguma vez escondeu a extensão das suas atividades de jogo a outras pessoas?</li>
        </ul>

        <h2 className="text-2xl font-bold mb-4">Onde Encontrar Ajuda</h2>
        <p className="mb-6">
          Se precisar de apoio profissional, contacte estas organizações especializadas:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 rounded-2xl bg-panel border border-border text-center flex flex-col items-center gap-4">
            <img src="/gamble-aware-logo.svg" alt="BeGambleAware" className="h-12 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all" />
            <h3 className="font-bold">BeGambleAware</h3>
            <a href="https://www.begambleaware.org" target="_blank" className="text-primary hover:underline mt-auto">Visitar Site</a>
          </div>
          <div className="p-6 rounded-2xl bg-panel border border-border text-center flex flex-col items-center gap-4">
            <img src="/gamcare.png" alt="GamCare" className="h-12 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all" />
            <h3 className="font-bold">GamCare</h3>
            <a href="https://www.gamcare.org.uk" target="_blank" className="text-primary hover:underline mt-auto">Visitar Site</a>
          </div>
          <div className="p-6 rounded-2xl bg-panel border border-border text-center flex flex-col items-center gap-4">
            <img src="/gamstop-vector-logo.svg" alt="GAMSTOP" className="h-12 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all" />
            <h3 className="font-bold">GAMSTOP</h3>
            <a href="https://www.gamstop.co.uk" target="_blank" className="text-primary hover:underline mt-auto">Visitar Site</a>
          </div>
        </div>
      </div>
    </div>
  );
}
