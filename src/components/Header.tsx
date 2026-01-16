import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-navy/95 backdrop-blur-md border-b border-navy-light/20">
      <nav className="container-section flex items-center justify-between py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <Zap className="h-10 w-10 text-accent transition-transform group-hover:scale-110" />
            <div className="absolute inset-0 bg-accent/20 blur-xl rounded-full" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-xl font-bold text-primary-foreground tracking-wide">
              DARLINGTON
            </span>
            <span className="font-display text-sm font-medium text-accent tracking-widest">
              POWER TECH
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className={`font-display text-sm font-semibold uppercase tracking-wider transition-colors hover:text-accent ${
                location.pathname === item.href
                  ? "text-accent"
                  : "text-primary-foreground/80"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden lg:flex items-center gap-4">
          <a href="tel:07068602159" className="flex items-center gap-2 text-accent font-display font-semibold">
            <Phone className="h-4 w-4" />
            <span>0706 860 2159</span>
          </a>
          <Button variant="emergency" size="lg" asChild>
            <Link to="/contact">Emergency Service</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 text-primary-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-navy border-t border-navy-light/20"
          >
            <div className="container-section py-6 space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block font-display text-lg font-semibold uppercase tracking-wider transition-colors ${
                    location.pathname === item.href
                      ? "text-accent"
                      : "text-primary-foreground/80 hover:text-accent"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-navy-light/20 space-y-4">
                <a href="tel:07068602159" className="flex items-center gap-2 text-accent font-display font-semibold">
                  <Phone className="h-5 w-5" />
                  <span>0706 860 2159</span>
                </a>
                <Button variant="emergency" className="w-full" asChild>
                  <Link to="/contact">Emergency Service</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
