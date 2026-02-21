import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, CheckCircle, Send } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email is required";
    if (form.message.trim().length < 10) e.message = "Message must be at least 10 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const inputClass = (field: string) =>
    `w-full px-4 py-3 rounded-lg bg-secondary text-foreground text-sm border transition-all outline-none ${errors[field] ? "border-destructive focus:ring-destructive" : "border-border focus:ring-accent"
    } focus:ring-2`;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1 py-12 px-4">
        <div className="container mx-auto max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
            <h1 className="text-3xl font-bold text-foreground mb-2">Get in Touch</h1>
            <p className="text-muted-foreground">We'd love to hear from you. Reach out anytime.</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Contact Info */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-2 space-y-4">
              {[
                { icon: Phone, label: "Phone", value: "1800-111-2345 (Toll Free)", sub: "139 (Railway Enquiry)" },
                { icon: Mail, label: "Email", value: "support@yellowflash.in", sub: "care@yellowflash.in" },
                { icon: MapPin, label: "Address", value: "Rail Bhawan, Raisina Road", sub: "New Delhi – 110001" },
                { icon: Clock, label: "Working Hours", value: "24/7 Customer Support", sub: "365 days a year" },
              ].map((item) => (
                <div key={item.label} className="bg-card rounded-xl p-4 shadow-premium border border-border/50 flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg gradient-orange flex items-center justify-center shrink-0 shadow-orange">
                    <item.icon className="w-5 h-5 text-accent-foreground" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{item.label}</div>
                    <div className="text-sm font-medium text-foreground">{item.value}</div>
                    <div className="text-xs text-muted-foreground">{item.sub}</div>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Form */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-3">
              <div className="bg-card rounded-2xl shadow-premium p-6 md:p-8 border border-border/50">
                {submitted ? (
                  <div className="text-center py-8">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}>
                      <CheckCircle className="w-16 h-16 text-success mx-auto mb-4" />
                    </motion.div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Message Sent!</h3>
                    <p className="text-muted-foreground">We'll get back to you within 24 hours.</p>
                    <button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", message: "" }); }} className="mt-4 text-accent font-semibold hover:underline text-sm">
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">Your Name</label>
                      <input type="text" placeholder="prakash ramu" className={inputClass("name")} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                      {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">Email Address</label>
                      <input type="email" placeholder="prakash@email.com" className={inputClass("email")} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                      {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">Message</label>
                      <textarea rows={5} placeholder="How can we help you?" className={inputClass("message")} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                      {errors.message && <p className="text-xs text-destructive mt-1">{errors.message}</p>}
                    </div>
                    <button type="submit" className="w-full gradient-orange text-accent-foreground font-semibold py-3 rounded-lg shadow-orange hover:opacity-90 transition-all flex items-center justify-center gap-2">
                      <Send className="w-4 h-4" /> Send Message
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Contact;
