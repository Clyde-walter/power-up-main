import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Zap, 
  Shield, 
  Clock, 
  Wrench, 
  AlertTriangle,
  ArrowRight,
  Phone,
  CheckCircle,
  Settings,
  Activity
} from "lucide-react";
import heroImage from "@/assets/hero-electrical.jpg";
import switchgearImage from "@/assets/switchgear.jpg";
import transformerImage from "@/assets/transformer.jpg";
import diagnosticsImage from "@/assets/diagnostics.jpg";

const services = [
  {
    icon: AlertTriangle,
    title: "Emergency Repairs",
    description: "24/7 rapid response for critical high-voltage electrical failures.",
    image: heroImage,
  },
  {
    icon: Settings,
    title: "Transformer Services",
    description: "Complete transformer repair, testing, and maintenance solutions.",
    image: transformerImage,
  },
  {
    icon: Zap,
    title: "Switchgear Maintenance",
    description: "Circuit breaker and switchgear servicing to ensure reliability.",
    image: switchgearImage,
  },
  {
    icon: Activity,
    title: "Fault Diagnostics",
    description: "Advanced diagnostic tools for power system analysis.",
    image: diagnosticsImage,
  },
];

const features = [
  { icon: Shield, title: "Certified Engineers", description: "Industry-certified professionals with extensive training" },
  { icon: Clock, title: "24/7 Availability", description: "Round-the-clock emergency response team" },
  { icon: Wrench, title: "Advanced Tools", description: "State-of-the-art diagnostic and repair equipment" },
  { icon: CheckCircle, title: "Safety First", description: "Rigorous safety protocols and procedures" },
];

export default function Index() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="High-voltage electrical work"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/85 to-navy/75" />
        </div>

        {/* Content */}
        <div className="container-section relative z-10 py-32 pt-40">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 border border-accent/30 rounded-full text-accent font-display font-semibold text-sm uppercase tracking-wider mb-6">
                <Zap className="h-4 w-4" />
                Powering Reliability. Ensuring Safety.
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-6"
            >
              Expert High-Voltage{" "}
              <span className="text-accent">Electrical Repair</span> & Emergency Service
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-primary-foreground/80 mb-10 leading-relaxed"
            >
              24/7 rapid response for industrial and commercial power systems. 
              Trusted by manufacturing plants, utility companies, and government entities.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button variant="hero" size="xl" asChild>
                <Link to="/contact">
                  <Phone className="h-5 w-5 mr-2" />
                  Request Emergency Service
                </Link>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <Link to="/services">
                  Our Services
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-accent rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-background">
        <div className="container-section">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent font-display font-semibold text-sm uppercase tracking-wider">
              What We Do
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-4 mb-6">
              Core Services
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive high-voltage electrical solutions for industrial and commercial facilities
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-accent rounded-lg">
                      <service.icon className="h-5 w-5 text-accent-foreground" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-primary-foreground">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-primary-foreground/70 text-sm">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button variant="navy" size="lg" asChild>
              <Link to="/services">
                View All Services
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-navy">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-accent font-display font-semibold text-sm uppercase tracking-wider">
                Why Choose Us
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mt-4 mb-6">
                Trusted Expertise in{" "}
                <span className="text-accent">High-Voltage</span> Solutions
              </h2>
              <p className="text-primary-foreground/70 text-lg mb-8 leading-relaxed">
                With years of experience in industrial electrical systems, our team of certified engineers 
                delivers reliable solutions that minimize downtime and maximize safety.
              </p>

              <div className="grid sm:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="p-3 bg-accent/20 rounded-lg shrink-0">
                      <feature.icon className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-primary-foreground mb-1">
                        {feature.title}
                      </h3>
                      <p className="text-primary-foreground/60 text-sm">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src={diagnosticsImage}
                alt="Expert technician at work"
                className="w-full rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-8 -left-8 bg-accent rounded-2xl p-6 shadow-glow">
                <div className="text-accent-foreground">
                  <span className="font-display text-5xl font-bold">24/7</span>
                  <p className="font-display font-semibold uppercase tracking-wider mt-1">
                    Emergency Response
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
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
                <AlertTriangle className="h-10 w-10 text-accent-foreground" />
              </div>
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-accent-foreground">
                  High-Voltage Emergency?
                </h2>
                <p className="text-accent-foreground/80 text-lg mt-1">
                  Our emergency response team is available 24/7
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
