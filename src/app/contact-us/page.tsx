export const dynamic = "force-dynamic";

export default function ContactUs() {
  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-8">Entre em <span className="text-primary">Contacto</span></h1>
      <div className="max-w-2xl">
        <p className="text-lg text-foreground/70 mb-8">
          Tem perguntas, sugestões ou precisa de ajuda? A nossa equipa está aqui para si. Contacte-nos através dos canais abaixo e responderemos o mais brevemente possível.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="p-6 rounded-2xl bg-panel border border-border">
            <h3 className="text-xl font-bold mb-2 text-primary">Suporte Geral</h3>
            <p className="text-foreground/60 mb-4">Para todas as dúvidas e assistência:</p>
            <a href="mailto:support@casinoescolha.com" className="text-lg font-medium hover:text-primary transition-colors">support@casinoescolha.com</a>
          </div>
          <div className="p-6 rounded-2xl bg-panel border border-border">
            <h3 className="text-xl font-bold mb-2 text-primary">Parcerias</h3>
            <p className="text-foreground/60 mb-4">Para pedidos de marketing e negócios:</p>
            <a href="mailto:parcerias@casinoescolha.com" className="text-lg font-medium hover:text-primary transition-colors">parcerias@casinoescolha.com</a>
          </div>
        </div>

        <div className="p-8 rounded-2xl bg-panel border border-border">
          <h3 className="text-2xl font-bold mb-6">Formulário de Contacto</h3>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="O Seu Nome" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
              <input type="email" placeholder="Endereço de Email" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
            </div>
            <input type="text" placeholder="Assunto" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
            <textarea placeholder="Como podemos ajudá-lo..." rows={5} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary"></textarea>
            <button type="submit" className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-xl hover:opacity-90 transition-all neon-glow">
              ENVIAR MENSAGEM
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
