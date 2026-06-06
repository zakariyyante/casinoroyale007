export const dynamic = "force-dynamic";

export default function AboutUs() {
  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-8">About <span className="text-primary">realukcasino</span></h1>
      <div className="max-w-3xl prose prose-invert">
        <p className="text-lg text-foreground/70 mb-6">
          realukcasino serves as your premier source for reliable and up-to-date information regarding the online casino industry. Our mission is to ensure a safe, clear, and exciting gaming experience for every player.
        </p>
        <h2 className="text-2xl font-bold mb-4">Our Expertise</h2>
        <p className="mb-6">
          Drawing on years of experience in the iGaming field, our professional team rigorously evaluates and confirms the quality of every site we recommend. We focus on critical elements such as user security, game diversity, and payout efficiency rather than just flashy bonuses.
        </p>
        <h2 className="text-2xl font-bold mb-4">Our Commitment</h2>
        <p className="mb-6">
          Integrity is at the heart of everything we do. We are completely open about our affiliate partnerships to guarantee that our reviews remain unbiased and focused on the player's best interests. Furthermore, we are strong advocates for responsible gambling and work closely with leading bodies to promote safe play.
        </p>
      </div>
    </div>
  );
}
