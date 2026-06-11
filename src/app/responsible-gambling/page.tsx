export const dynamic = "force-dynamic";

export default function ResponsibleGambling() {
  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-8">Promoting <span className="text-primary">Safe Gambling</span></h1>
      <div className="max-w-4xl prose prose-invert">
        <p className="text-lg text-foreground/70 mb-8">
          At CasinoRoyale007, we are dedicated to promoting a safe and responsible gambling environment. We believe gambling should always be an enjoyable leisure activity and should never be seen as a financial solution or an escape from personal challenges.
        </p>

        <h2 className="text-2xl font-bold mb-4">Best Practices for Safe Gambling</h2>
        <ul className="list-disc pl-6 mb-8 space-y-2">
          <li>Set a clear budget and stick to it without exception.</li>
          <li>Only bet funds you are prepared to lose.</li>
          <li>Avoid trying to recover losses by increasing your bets.</li>
          <li>Take regular breaks to maintain a healthy perspective.</li>
          <li>Never gamble under emotional stress or pressure.</li>
        </ul>

        <h2 className="text-2xl font-bold mb-4">Identifying Warning Signs</h2>
        <p className="mb-6">
          If you feel your gambling habits are becoming difficult to manage, consider the following:
        </p>
        <ul className="list-disc pl-6 mb-8 space-y-2">
          <li>Are you using gambling as a way to avoid boredom or unhappiness?</li>
          <li>Do you feel an immediate urge to play again after a loss?</li>
          <li>Do you continue gambling until all your available funds are gone?</li>
          <li>Have you ever hidden the extent of your gambling activities from others?</li>
        </ul>

        <h2 className="text-2xl font-bold mb-4">Where to Find Help</h2>
        <p className="mb-6">
          If you need professional support, please contact these specialist organisations:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 rounded-2xl bg-panel border border-border text-center flex flex-col items-center gap-4">
            <img src="/gamble-aware-logo.svg" alt="BeGambleAware" className="h-12 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all" />
            <h3 className="font-bold">BeGambleAware</h3>
            <a href="https://www.begambleaware.org" target="_blank" className="text-primary hover:underline mt-auto">Visit Site</a>
          </div>
          <div className="p-6 rounded-2xl bg-panel border border-border text-center flex flex-col items-center gap-4">
            <img src="/gamcare.png" alt="GamCare" className="h-12 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all" />
            <h3 className="font-bold">GamCare</h3>
            <a href="https://www.gamcare.org.uk" target="_blank" className="text-primary hover:underline mt-auto">Visit Site</a>
          </div>
          <div className="p-6 rounded-2xl bg-panel border border-border text-center flex flex-col items-center gap-4">
            <img src="/gamstop-vector-logo.svg" alt="GAMSTOP" className="h-12 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all" />
            <h3 className="font-bold">GAMSTOP</h3>
            <a href="https://www.gamstop.co.uk" target="_blank" className="text-primary hover:underline mt-auto">Visit Site</a>
          </div>
        </div>
      </div>
    </div>
  );
}
