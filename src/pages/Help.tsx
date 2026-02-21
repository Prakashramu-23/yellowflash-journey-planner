import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle, XCircle, RefreshCw, Headphones } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const faqs = [
  { q: "How do I book a train ticket on Yellow Flash?", a: "Register or login, then go to the Booking page. Select your origin, destination, travel date, passengers, and seat class. Click 'Confirm Booking' and your e-ticket will be generated instantly." },
  { q: "What payment methods are accepted?", a: "We accept UPI, Net Banking, Credit Cards, Debit Cards, and popular wallets like Paytm, PhonePe, and Google Pay." },
  { q: "Can I book tickets for someone else?", a: "Yes, you can book tickets for family and friends. Simply enter their details while booking." },
  { q: "How do I check my PNR status?", a: "After booking, you'll receive a PNR number. You can check the status on our PNR Status page or call 139." },
  { q: "What if my train is cancelled?", a: "In case of train cancellation by railways, you'll receive a full refund automatically within 5-7 business days." },
  { q: "Is Tatkal booking available?", a: "Yes, Tatkal booking opens at 10:00 AM for AC classes and 11:00 AM for non-AC classes, one day before the journey." },
];

const FAQItem = ({ faq, isOpen, onToggle }: { faq: typeof faqs[0]; isOpen: boolean; onToggle: () => void }) => (
  <div className="bg-card rounded-xl border border-border/50 overflow-hidden shadow-sm">
    <button onClick={onToggle} className="w-full flex items-center justify-between p-4 text-left hover:bg-secondary/50 transition-colors">
      <span className="font-medium text-foreground text-sm pr-4">{faq.q}</span>
      <ChevronDown className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
          <div className="px-4 pb-4 text-sm text-muted-foreground leading-relaxed">{faq.a}</div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const Help = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const sections = [
    {
      icon: XCircle,
      title: "Cancellation Policy",
      items: [
        "Cancellation is allowed up to 4 hours before departure",
        "Tatkal tickets: Flat ₹60 (SL) or ₹120 (AC) deduction",
        "General tickets: Charges vary from ₹60 to ₹240 based on class",
        "E-tickets cancelled after chart preparation get full refund if train is cancelled",
        "No cancellation charges if railways cancel the train",
      ],
    },
    {
      icon: RefreshCw,
      title: "Refund Policy",
      items: [
        "Refunds are processed within 5-7 business days",
        "Amount credited to original payment method",
        "For UPI/wallet payments, refund is instant (up to 24 hours)",
        "Partial refund for partially confirmed tickets",
        "TDR (Ticket Deposit Receipt) can be filed for special cases",
      ],
    },
    {
      icon: Headphones,
      title: "Customer Support",
      items: [
        "24/7 helpline: 1800-111-2345 (Toll Free)",
        "Railway enquiry: 139",
        "Email: support@yellowflash.in",
        "Live chat available 8 AM – 10 PM IST",
        "Average response time: Under 30 minutes",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1 py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
            <h1 className="text-3xl font-bold text-foreground mb-2">Help & Services</h1>
            <p className="text-muted-foreground">Everything you need to know about Yellow Flash</p>
          </motion.div>

          {/* FAQs */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <HelpCircle className="w-5 h-5 text-accent" />
              <h2 className="text-xl font-bold text-foreground">Frequently Asked Questions</h2>
            </div>
            <div className="space-y-2">
              {faqs.map((faq, i) => (
                <FAQItem key={i} faq={faq} isOpen={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? null : i)} />
              ))}
            </div>
          </motion.div>

          {/* Info Sections */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sections.map((section, i) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="bg-card rounded-xl shadow-premium border border-border/50 p-6"
              >
                <div className="w-10 h-10 rounded-lg gradient-orange flex items-center justify-center mb-4 shadow-orange">
                  <section.icon className="w-5 h-5 text-accent-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-3">{section.title}</h3>
                <ul className="space-y-2">
                  {section.items.map((item, j) => (
                    <li key={j} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-accent mt-2 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Help;
