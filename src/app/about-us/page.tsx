export const dynamic = "force-dynamic";

export default function AboutUs() {
  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-8">About <span className="text-primary">CasinoRoyale007</span></h1>
      <div className="max-w-3xl prose prose-invert">
        <p className="text-lg text-foreground/70 mb-6">
          CasinoRoyale007 is your premier destination for reliable and up-to-date information on the digital casino industry. Our goal is to provide every visitor with a safe, transparent and exciting gaming experience.
        </p>
        <h2 className="text-2xl font-bold mb-4">Our Professional Expertise</h2>
        <p className="mb-6">
          With extensive experience in the iGaming sector, our team of specialists meticulously evaluates and validates the integrity of every platform we feature. We prioritise essential factors such as player safety, game variety and withdrawal speeds over superficial promotions.
        </p>
        <h2 className="text-2xl font-bold mb-4">Our Core Values</h2>
        <p className="mb-6">
          Transparency is the foundation of our work. We are fully open about our affiliate relationships to ensure our reviews remain unbiased and focused on the player experience. We are also passionate advocates of responsible gambling and collaborate with leading organisations to encourage safe practices.
        </p>
      </div>
    </div>
  );
}
