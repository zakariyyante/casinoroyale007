"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "What is our method for rating online casinos?",
    answer: "Our evaluation procedure is comprehensive and objective. We assess casinos by looking at their licensing, safety protocols, selection of games, bonus terms, speed of withdrawals, and the quality of their customer service. We only include platforms that satisfy our rigorous criteria.",
  },
  {
    question: "Is it safe to play at these online casinos?",
    answer: "Yes, every casino featured on our platform is completely licensed and overseen by regulatory bodies. This guarantees that they follow strict rules concerning player safety, fairness in gaming, and responsible betting.",
  },
  {
    question: "How do I find the most suitable casino bonus?",
    answer: "The ideal bonus varies based on how you like to play. Some users look for significant deposit matches, while others prefer bonus spins or minimal wagering conditions. We provide the essential details for each offer to assist you in making a knowledgeable decision.",
  },
  {
    question: "Is mobile gaming supported?",
    answer: "Definitely. Contemporary online casinos are designed specifically for mobile users. Most provide a smooth experience via your phone's browser, and many also offer specialized applications for both iOS and Android.",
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
