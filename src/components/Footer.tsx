import { Link } from "react-router-dom";
import { Train, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="gradient-navy text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg gradient-orange flex items-center justify-center">
                <Train className="w-5 h-5 text-accent-foreground" />
              </div>
              <span className="text-xl font-bold">
                Yellow<span className="text-gradient">Flash</span>
              </span>
            </div>
            <p className="text-primary-foreground/60 text-sm leading-relaxed">
              India's trusted platform for seamless train ticket booking. Travel smarter, book faster.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-primary-foreground/40">Quick Links</h3>
            <ul className="space-y-2.5">
              {[
                { to: "/", label: "Home" },
                { to: "/booking", label: "Book Tickets" },
                { to: "/help", label: "Help & Services" },
                { to: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-primary-foreground/60 hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-primary-foreground/40">Services</h3>
            <ul className="space-y-2.5 text-sm text-primary-foreground/60">
              <li>Ticket Booking</li>
              <li>PNR Status</li>
              <li>Train Schedule</li>
              <li>Seat Availability</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-primary-foreground/40">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2.5 text-sm text-primary-foreground/60">
                <Phone className="w-4 h-4 text-accent" />
                1800-111-2345 (Toll Free)
              </li>
              <li className="flex items-center gap-2.5 text-sm text-primary-foreground/60">
                <Mail className="w-4 h-4 text-accent" />
                support@yellowflash.in
              </li>
              <li className="flex items-start gap-2.5 text-sm text-primary-foreground/60">
                <MapPin className="w-4 h-4 text-accent mt-0.5" />
                Rail Bhawan, New Delhi – 110001
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-primary-foreground/10 text-center text-sm text-primary-foreground/40">
          © {new Date().getFullYear()} Yellow Flash. All rights reserved. | Made with ❤️ in India
        </div>
      </div>
    </footer>
  );
};

export default Footer;
