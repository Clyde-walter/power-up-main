import { Link } from "react-router-dom";
import { Zap, Phone, Mail, MapPin } from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const services = [
  "Emergency Repairs",
  "Transformer Services",
  "Switchgear Maintenance",
  "Fault Diagnostics",
  "Cable Repair",
  "Relay Calibration",
];

export function Footer() {
  return (
    <footer className="bg-navy text-primary-foreground">
      {/* Emergency CTA Bar */}
      <div className="bg-accent py-4">
        <div className="container-section flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Phone className="h-6 w-6 text-accent-foreground animate-pulse" />
            <span className="font-display text-lg font-bold text-accent-foreground uppercase tracking-wide">
              24/7 Emergency Response
            </span>
          </div>
          <a 
            href="tel:07068602159" 
            className="font-display text-2xl font-bold text-accent-foreground hover:underline"
          >
            0706 860 2159
          </a>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-section py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3">
              <Zap className="h-10 w-10 text-accent" />
              <div className="flex flex-col">
                <span className="font-display text-xl font-bold tracking-wide">
                  DARLINGTON
                </span>
                <span className="font-display text-sm font-medium text-accent tracking-widest">
                  POWER TECH
                </span>
              </div>
            </Link>
            <p className="text-primary-foreground/70 leading-relaxed">
              Powering Reliability. Ensuring Safety. Your trusted partner for high-voltage electrical systems repair, maintenance, and emergency services.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wider mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wider mb-6">
              Our Services
            </h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wider mb-6">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-accent mt-1" />
                <div>
                  <a 
                    href="tel:07068602159" 
                    className="text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    0706 860 2159
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-accent mt-1" />
                <a 
                  href="mailto:darlingtonpowertech@gmail.com" 
                  className="text-primary-foreground/70 hover:text-accent transition-colors break-all"
                >
                  darlingtonpowertech@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent mt-1" />
                <span className="text-primary-foreground/70">
                  Located in Danladi Nasidi,<br />
                  Opposite Duse Royal Hotel
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-navy-light/20 py-6">
        <div className="container-section flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/50 text-sm">
            © {new Date().getFullYear()} Darlington Power Tech. All rights reserved.
          </p>
          <p className="text-primary-foreground/50 text-sm">
            High-Voltage Electrical Specialists
          </p>
        </div>
      </div>
    </footer>
  );
}
