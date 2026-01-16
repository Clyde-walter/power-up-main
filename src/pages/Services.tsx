import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  AlertTriangle,
  Wrench,
  Zap,
  Settings,
  Activity,
  Cable,
  Gauge,
  Shield,
  Phone,
  ArrowRight,
  CheckCircle,
  Sun,
  Home,
  Lightbulb,
} from "lucide-react";
import heroImage from "@/assets/hero-electrical.jpg";
import switchgearImage from "@/assets/switchgear.jpg";
import transformerImage from "@/assets/transformer.jpg";
import diagnosticsImage from "@/assets/diagnostics.jpg";

const services = [
  {
    icon: AlertTriangle,
    title: "Emergency High-Voltage Repairs",
    description: "When critical electrical systems fail, every minute counts. Our emergency response team is available 24/7 to diagnose and repair high-voltage electrical failures. We deploy rapidly equipped mobile units to your facility, minimizing downtime and preventing costly production losses.",
    benefits: [
      "24/7 availability",
      "Rapid deployment teams",
      "Fully equipped mobile units",
      "Minimal downtime solutions"
    ],
    image: heroImage,
  },
  {
    icon: Wrench,
    title: "Preventive Maintenance & Testing",
    description: "Prevent unexpected failures with our comprehensive preventive maintenance programs. Regular testing and inspection of your electrical infrastructure ensures optimal performance and extends equipment lifespan while maintaining compliance with industry standards.",
    benefits: [
      "Scheduled maintenance plans",
      "Thermal imaging inspections",
      "Insulation resistance testing",
      "Compliance documentation"
    ],
    image: diagnosticsImage,
  },
  {
    icon: Settings,
    title: "Transformer Servicing & Repair",
    description: "Complete transformer solutions from routine maintenance to major repairs and refurbishment. Our engineers handle oil testing, core repairs, winding replacement, and complete transformer overhauls for all types and sizes of power transformers.",
    benefits: [
      "Oil analysis & treatment",
      "Core & winding repairs",
      "Complete refurbishment",
      "Load & ratio testing"
    ],
    image: transformerImage,
  },
  {
    icon: Zap,
    title: "Circuit Breaker & Switchgear Maintenance",
    description: "Keep your switchgear operating reliably with expert circuit breaker maintenance and repair. We service all major brands and types, from air circuit breakers to SF6 and vacuum breakers, ensuring proper coordination and protection.",
    benefits: [
      "Contact resistance testing",
      "Timing analysis",
      "SF6 gas management",
      "Trip unit calibration"
    ],
    image: switchgearImage,
  },
  {
    icon: Activity,
    title: "Power System Fault Analysis & Diagnostics",
    description: "Identify the root cause of electrical issues with our advanced diagnostic services. Using state-of-the-art testing equipment, we perform comprehensive power system studies including short circuit analysis, coordination studies, and power quality assessments.",
    benefits: [
      "Short circuit analysis",
      "Coordination studies",
      "Power quality monitoring",
      "Root cause investigation"
    ],
    image: diagnosticsImage,
  },
  {
    icon: Cable,
    title: "Cable Fault Location & Repair",
    description: "Quickly locate and repair underground and overhead cable faults with precision. Our cable fault location services use time-domain reflectometry and other advanced techniques to pinpoint fault locations, minimizing excavation and repair time.",
    benefits: [
      "TDR fault location",
      "Cable testing & certification",
      "Splicing & termination",
      "Cable replacement"
    ],
    image: switchgearImage,
  },
  {
    icon: Gauge,
    title: "Relay Calibration & Protection System Services",
    description: "Ensure your electrical protection systems operate correctly when needed. We provide relay testing, calibration, and coordination services for electromechanical, solid-state, and microprocessor-based relays to maintain proper system protection.",
    benefits: [
      "Relay testing & calibration",
      "Protection coordination",
      "System upgrades",
      "Setting calculations"
    ],
    image: diagnosticsImage,
  },
  {
    icon: Sun,
    title: "Solar Installations & Inverter",
    description: "Professional solar panel installations and inverter systems for residential and commercial properties. We provide complete solar solutions from consultation to installation, helping you harness clean energy and reduce electricity costs.",
    benefits: [
      "Solar panel installation",
      "Inverter setup & configuration",
      "Battery backup systems",
      "System monitoring & maintenance"
    ],
    image: transformerImage,
  },
  {
    icon: Home,
    title: "Public Installation & House Wiring",
    description: "Complete electrical wiring services for residential and public buildings. From new construction to rewiring projects, we ensure safe, code-compliant installations that meet all safety standards and regulations.",
    benefits: [
      "New construction wiring",
      "Rewiring & upgrades",
      "Panel installation",
      "Safety inspections & compliance"
    ],
    image: switchgearImage,
  },
  {
    icon: Lightbulb,
    title: "Fitting & Maintenance",
    description: "Comprehensive electrical fitting services and ongoing maintenance for all types of installations. We handle everything from light fixture installations to scheduled maintenance programs, keeping your electrical systems running smoothly.",
    benefits: [
      "Light fixture installation",
      "Electrical outlet fitting",
      "Scheduled maintenance programs",
      "Troubleshooting & repairs"
    ],
    image: heroImage,
  },
];

export default function Services() {
  return (
    <main className="pt-24">
      {/* Hero Section */}
      <section className="relative py-24 bg-navy overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src={heroImage}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/90" />
        
        <div className="container-section relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="text-accent font-display font-semibold text-sm uppercase tracking-wider">
              Our Services
            </span>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-primary-foreground mt-4 mb-6">
              High-Voltage <span className="text-accent">Electrical Services</span>
            </h1>
            <p className="text-primary-foreground/80 text-xl leading-relaxed">
              Comprehensive electrical solutions for industrial and commercial power systems. 
              From emergency repairs to preventive maintenance, we keep your operations running safely and efficiently.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24 bg-background">
        <div className="container-section space-y-24">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:grid-flow-dense" : ""
              }`}
            >
              <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-accent rounded-xl">
                    <service.icon className="h-8 w-8 text-accent-foreground" />
                  </div>
                  <h2 className="font-display text-3xl font-bold text-foreground">
                    {service.title}
                  </h2>
                </div>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  {service.description}
                </p>
                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  {service.benefits.map((benefit) => (
                    <div key={benefit} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                      <span className="text-foreground font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>
                <Button variant="navy" size="lg" asChild>
                  <Link to="/contact">
                    Request This Service
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </div>
              <div className={`relative ${index % 2 === 1 ? "lg:col-start-1" : ""}`}>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full rounded-2xl shadow-lg"
                />
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent rounded-xl flex items-center justify-center shadow-glow">
                  <Shield className="h-10 w-10 text-accent-foreground" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="py-16 bg-accent relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ 
            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, currentColor 10px, currentColor 11px)'
          }} />
        </div>
        <div className="container-section relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="p-4 bg-accent-foreground/20 rounded-full animate-pulse">
                <Phone className="h-10 w-10 text-accent-foreground" />
              </div>
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-accent-foreground">
                  Need Emergency Service?
                </h2>
                <p className="text-accent-foreground/80 text-lg mt-1">
                  Our team is available 24/7 for high-voltage emergencies
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a 
                href="tel:07068602159" 
                className="font-display text-3xl md:text-4xl font-bold text-accent-foreground hover:underline"
              >
                0706 860 2159
              </a>
              <Button variant="navy" size="xl" asChild>
                <Link to="/contact">Contact Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
