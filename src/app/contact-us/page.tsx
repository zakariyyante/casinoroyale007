export const dynamic = "force-dynamic";

export default function ContactUs() {
  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-8">Get in <span className="text-primary">Touch</span></h1>
      <div className="max-w-2xl">
        <p className="text-lg text-foreground/70 mb-8">
          Do you have any inquiries, suggestions, or require support? We are ready to assist you. Contact us via the methods listed below, and our staff will respond to you shortly.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="p-6 rounded-2xl bg-panel border border-border">
            <h3 className="text-xl font-bold mb-2 text-primary">Email Support</h3>
            <p className="text-foreground/60 mb-4">For all general questions and help:</p>
            <a href="mailto:support@realukcasino.com" className="text-lg font-medium hover:text-primary transition-colors">support@realukcasino.com</a>
          </div>
          <div className="p-6 rounded-2xl bg-panel border border-border">
            <h3 className="text-xl font-bold mb-2 text-primary">Business Inquiries</h3>
            <p className="text-foreground/60 mb-4">For advertising and partnership requests:</p>
            <a href="mailto:partners@realukcasino.com" className="text-lg font-medium hover:text-primary transition-colors">partners@realukcasino.com</a>
          </div>
        </div>

        <div className="p-8 rounded-2xl bg-panel border border-border">
          <h3 className="text-2xl font-bold mb-6">Contact Form</h3>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="Full Name" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
              <input type="email" placeholder="Email Address" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
            </div>
            <input type="text" placeholder="Topic" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
            <textarea placeholder="How can we help?" rows={5} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary"></textarea>
            <button type="submit" className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-xl hover:opacity-90 transition-all neon-glow">
              SUBMIT MESSAGE
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
