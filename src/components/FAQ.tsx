"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "What goes into a CasinoRoyale007 review?",
    answer: "We don't just skim the surface. Every casino we cover is tested hands-on — we check the licence validity, run through the games lobby, test withdrawals, read the bonus T&Cs in full and contact customer support ourselves. If a site doesn't hold up, it doesn't make our list.",
  },
  {
    question: "Can I trust the casinos you recommend?",
    answer: "Every operator on this site holds a valid licence from a recognised gambling authority. That means they are legally required to protect player funds, run fair games and offer responsible gambling tools. We re-verify compliance on a rolling basis, not just at launch.",
  },
  {
    question: "Which bonus should I go for?",
    answer: "It depends on how you play. High-volume players tend to get more value from deposit match bonuses, while casual players often find free spins offers simpler to clear. Our listings highlight the key terms — wagering requirements, expiry dates and game restrictions — so you can compare like for like before committing.",
  },
  {
    question: "Do these casinos work on mobile?",
    answer: "Yes, every site we feature runs smoothly on mobile. We specifically test on both iOS and Android during our review process. Whether you prefer playing through a browser or a dedicated app, the experience should be just as polished as desktop.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-panel/30 py-16">
      <div className="container mx-auto px-4">
        <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">
          Frequently Asked <span className="text-primary">Questions</span>
        </h2>
        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl border border-border bg-panel transition-all"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between p-5 text-left font-semibold hover:bg-primary/5"
              >
                <span>{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp size={20} className="text-primary" />
                ) : (
                  <ChevronDown size={20} className="text-foreground/40" />
                )}
              </button>
              <div
                className={cn(
                  "overflow-hidden transition-all duration-300 ease-in-out",
                  openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                )}
              >
                <div className="border-t border-border p-5 text-foreground/70">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
