export const dynamic = "force-dynamic";

export default function ContactUs() {
  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-8">Connect with <span className="text-primary">Us</span></h1>
      <div className="max-w-2xl">
        <p className="text-lg text-foreground/70 mb-8">
          Have questions, feedback, or need assistance? Our team is here to help. Reach out through the channels below, and we'll get back to you as soon as possible.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="p-6 rounded-2xl bg-panel border border-border">
            <h3 className="text-xl font-bold mb-2 text-primary">General Support</h3>
            <p className="text-foreground/60 mb-4">For all inquiries and help:</p>
            <a href="mailto:support@bestukcasinoshub.com" className="text-lg font-medium hover:text-primary transition-colors">support@bestukcasinoshub.com</a>
          </div>
          <div className="p-6 rounded-2xl bg-panel border border-border">
            <h3 className="text-xl font-bold mb-2 text-primary">Partnerships</h3>
            <p className="text-foreground/60 mb-4">For marketing and business requests:</p>
            <a href="mailto:partners@bestukcasinoshub.com" className="text-lg font-medium hover:text-primary transition-colors">partners@bestukcasinoshub.com</a>
          </div>
        </div>

        <div className="p-8 rounded-2xl bg-panel border border-border">
          <h3 className="text-2xl font-bold mb-6">Inquiry Form</h3>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="Your Name" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
              <input type="email" placeholder="Email Address" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
            </div>
            <input type="text" placeholder="Subject" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
            <textarea placeholder="Tell us how we can assist you..." rows={5} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary"></textarea>
            <button type="submit" className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-xl hover:opacity-90 transition-all neon-glow">
              SEND MESSAGE
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
