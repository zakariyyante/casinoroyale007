export const dynamic = "force-dynamic";

export default function ResponsibleGambling() {
  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-8">Promoting <span className="text-primary">Safe Gaming</span></h1>
      <div className="max-w-4xl prose prose-invert">
        <p className="text-lg text-foreground/70 mb-8">
          At BestUKCasinosHub, we are dedicated to fostering a secure and responsible gaming environment. We believe that gambling should always remain a fun leisure activity and never be viewed as a financial solution or an escape from personal challenges.
        </p>

        <h2 className="text-2xl font-bold mb-4">Best Practices for Secure Play</h2>
        <ul className="list-disc pl-6 mb-8 space-y-2">
          <li>Define a clear budget and stick to it without exception.</li>
          <li>Wager only the funds that you are prepared to lose.</li>
          <li>Avoid chasing losses by increasing your bets.</li>
          <li>Take regular breaks to maintain a healthy perspective.</li>
          <li>Never gamble while under emotional stress or pressure.</li>
        </ul>

        <h2 className="text-2xl font-bold mb-4">Spotting the Warning Signs</h2>
        <p className="mb-6">
          If you feel your gaming habits are becoming difficult to manage, consider the following:
        </p>
        <ul className="list-disc pl-6 mb-8 space-y-2">
          <li>Are you using gaming as a way to avoid boredom or unhappiness?</li>
          <li>Do you feel an immediate urge to play again after a loss?</li>
          <li>Do you continue playing until all your allocated funds are gone?</li>
          <li>Have you ever hidden the extent of your gaming activities from others?</li>
        </ul>

        <h2 className="text-2xl font-bold mb-4">Where to Find Help</h2>
        <p className="mb-6">
          If you need professional support, please contact these specialized organizations:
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
