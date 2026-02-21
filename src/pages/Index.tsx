import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, ArrowRight, Shield, Clock, CreditCard, Train, MapPin, Users } from "lucide-react";
import { useState } from "react";
import { INDIAN_STATIONS, POPULAR_ROUTES, formatPrice, searchTrains } from "@/lib/auth";
import heroImage from "@/assets/bg1.jpg";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const Index = () => {
  const navigate = useNavigate();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // navigate to booking page which will display available trains
    navigate(`/booking?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${date}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Indian Express Train" className="w-full h-full object-cover" />
          {/* removed the blue gradient overlay to keep the hero image fully visible */}
        </div>

        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/20 text-accent text-sm font-medium mb-6 backdrop-blur-sm border border-accent/30">
              <Train className="w-4 h-4" />
              India's Trusted Rail Booking Platform
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary-foreground leading-tight mb-4">
              Your Journey,{" "}
              <span className="text-gradient">Simplified.</span>
            </h1>
            <p className="text-lg text-primary-foreground/70 mb-8 max-w-xl">
              Book train tickets across 8,000+ routes in India. Fast, secure, and hassle-free.
            </p>
          </motion.div>

          {/* Search Form */}
          <motion.form
            onSubmit={handleSearch}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="glass-card rounded-2xl p-4 md:p-6 max-w-4xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs font-semibold text-foreground/60 mb-1.5 uppercase tracking-wider">From</label>
                <select
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg bg-secondary text-foreground text-sm border border-border focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all"
                  required
                >
                  <option value="">Select Origin</option>
                  {INDIAN_STATIONS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-foreground/60 mb-1.5 uppercase tracking-wider">To</label>
                <select
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg bg-secondary text-foreground text-sm border border-border focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all"
                  required
                >
                  <option value="">Select Destination</option>
                  {INDIAN_STATIONS.filter((s) => s !== from).map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-foreground/60 mb-1.5 uppercase tracking-wider">Travel Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full px-3 py-2.5 rounded-lg bg-secondary text-foreground text-sm border border-border focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all"
                  required
                />
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full gradient-orange text-accent-foreground font-semibold py-2.5 px-6 rounded-lg shadow-orange hover:opacity-90 transition-all flex items-center justify-center gap-2"
                >
                  <Search className="w-4 h-4" />
                  Search Trains
                </button>
              </div>
            </div>
          </motion.form>
        </div>
      </section>

      {/* Stats */}
      <section className="py-4 -mt-6 relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Train, label: "Trains Daily", value: "12,000+" },
              { icon: MapPin, label: "Stations", value: "7,500+" },
              { icon: Users, label: "Happy Travellers", value: "50L+" },
              { icon: Shield, label: "Secure Bookings", value: "100%" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-card rounded-xl p-4 shadow-premium text-center"
              >
                <stat.icon className="w-6 h-6 text-accent mx-auto mb-2" />
                <div className="text-xl font-bold text-foreground">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl font-bold text-foreground mb-2">Popular Routes</h2>
            <p className="text-muted-foreground">Most booked train routes across India</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {POPULAR_ROUTES.map((route, i) => (
              <motion.div
                key={`${route.from}-${route.to}`}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-card rounded-xl p-5 shadow-premium hover:shadow-lg transition-all group cursor-pointer border border-border/50"
                onClick={() => navigate(`/booking?from=${encodeURIComponent(route.from)}&to=${encodeURIComponent(route.to)}`)}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-foreground">{route.from}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-accent group-hover:translate-x-1 transition-transform" />
                  <div className="flex-1 text-right">
                    <div className="text-sm font-semibold text-foreground">{route.to}</div>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {route.duration}</span>
                  <span>{route.trains} trains</span>
                  <span className="font-semibold text-accent">From {formatPrice(route.price)}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-foreground mb-2">Why Yellow Flash?</h2>
            <p className="text-muted-foreground">Trusted by millions of Indian travellers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: "Secure Payments", desc: "100% safe transactions with end-to-end encryption" },
              { icon: Clock, title: "Instant Confirmation", desc: "Get your e-ticket confirmed in seconds" },
              { icon: CreditCard, title: "Easy Refunds", desc: "Hassle-free cancellation and quick refund processing" },
            ].map((f, i) => (
              <motion.div
                key={f.title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-card rounded-xl p-6 shadow-premium text-center"
              >
                <div className="w-12 h-12 rounded-xl gradient-orange flex items-center justify-center mx-auto mb-4 shadow-orange">
                  <f.icon className="w-6 h-6 text-accent-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="gradient-navy rounded-2xl p-8 md:p-12 text-center"
          >
            <h2 className="text-3xl font-bold text-primary-foreground mb-3">Ready to Book Your Next Journey?</h2>
            <p className="text-primary-foreground/60 mb-6 max-w-md mx-auto">Create an account and start booking train tickets in under 2 minutes.</p>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 gradient-orange text-accent-foreground font-semibold px-8 py-3 rounded-lg shadow-orange hover:opacity-90 transition-all"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
