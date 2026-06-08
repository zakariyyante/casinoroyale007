"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Qual é o nosso método para avaliar cassinos online?",
    answer: "O nosso processo de avaliação é abrangente e objetivo. Analisamos os cassinos com base no seu licenciamento, protocolos de segurança, seleção de jogos, condições dos bónus, velocidade dos levantamentos e qualidade do serviço ao cliente. Apenas incluímos plataformas que satisfazem os nossos critérios rigorosos.",
  },
  {
    question: "É seguro jogar nestes cassinos online?",
    answer: "Sim, todos os cassinos apresentados na nossa plataforma estão completamente licenciados e supervisionados por entidades reguladoras. Isso garante que seguem regras rigorosas relativas à segurança dos jogadores, equidade no jogo e apostas responsáveis.",
  },
  {
    question: "Como encontro o bónus de cassino mais adequado para mim?",
    answer: "O bónus ideal varia consoante o seu estilo de jogo. Alguns utilizadores procuram correspondências de depósito significativas, enquanto outros preferem rodadas bónus ou condições de apostas mínimas. Fornecemos os detalhes essenciais de cada oferta para o ajudar a tomar uma decisão informada.",
  },
  {
    question: "Os cassinos são compatíveis com dispositivos móveis?",
    answer: "Definitivamente. Os cassinos online modernos são desenvolvidos especificamente para utilizadores móveis. A maioria oferece uma experiência fluida através do browser do seu telemóvel, e muitos disponibilizam também aplicações especializadas para iOS e Android.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-panel/30 py-16">
      <div className="container mx-auto px-4">
        <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">
          Perguntas <span className="text-primary">Frequentes</span>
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
