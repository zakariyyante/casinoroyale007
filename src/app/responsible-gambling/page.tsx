export const dynamic = "force-dynamic";

export default function ResponsibleGambling() {
  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-8">Safe & Responsible <span className="text-primary">Play</span></h1>
      <div className="max-w-4xl prose prose-invert">
        <p className="text-lg text-foreground/70 mb-8">
          At realukcasino, we are firmly committed to promoting secure and responsible betting practices. We maintain that gambling should always be an enjoyable leisure activity and never used as a way to generate income or as a means of escaping life's difficulties.
        </p>

        <h2 className="text-2xl font-bold mb-4">Guidelines for Secure Betting</h2>
        <ul className="list-disc pl-6 mb-8 space-y-2">
          <li>Establish a spending limit and adhere to it strictly.</li>
          <li>Only wager funds that you can afford to lose completely.</li>
          <li>Avoid the temptation to recover lost money by betting more.</li>
          <li>Ensure you take frequent breaks from gaming.</li>
          <li>Refrain from gambling when feeling emotional or under pressure.</li>
        </ul>

        <h2 className="text-2xl font-bold mb-4">Identifying Warning Signs</h2>
        <p className="mb-6">
          If you suspect that your gambling habits are becoming unmanageable, consider these points:
        </p>
        <ul className="list-disc pl-6 mb-8 space-y-2">
          <li>Do you use gambling as a distraction from a tedious or unhappy lifestyle?</li>
          <li>When your funds run out, do you feel a sense of loss and an urgent need to gamble again?</li>
          <li>Do you continue to bet until your very last penny is spent?</li>
          <li>Have you ever been dishonest about the time or money you've devoted to gambling?</li>
        </ul>

        <h2 className="text-2xl font-bold mb-4">Professional Assistance</h2>
        <p className="mb-6">
          If you require help, please reach out to any of these professional organizations:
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
