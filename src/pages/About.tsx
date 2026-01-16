import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Shield,
  Award,
  Users,
  Target,
  CheckCircle,
  ArrowRight,
  Zap,
  Clock,
  Phone,
} from "lucide-react";
import heroImage from "@/assets/hero-electrical.jpg";
import diagnosticsImage from "@/assets/diagnostics.jpg";

const values = [
  {
    icon: Shield,
    title: "Safety First",
    description: "Every job starts and ends with rigorous safety protocols. We never compromise on safety procedures, no matter the urgency.",
  },
  {
    icon: Award,
    title: "Technical Excellence",
    description: "Our engineers undergo continuous training and certification to stay at the forefront of high-voltage electrical technology.",
  },
  {
    icon: Target,
    title: "Reliability",
    description: "We understand that power outages cost money. Our focus is on delivering lasting solutions that keep your systems running.",
  },
  {
    icon: Clock,
    title: "24/7 Response",
    description: "Electrical emergencies don't wait for business hours. Our rapid response team is always ready to deploy.",
  },
];

const certifications = [
  "ISO 9001 Quality Management",
  "OSHA Safety Certified",
  "Licensed High-Voltage Specialists",
  "Equipment Manufacturer Trained",
];

const stats = [
  { value: "24/7", label: "Emergency Response" },
  { value: "100%", label: "Safety Record" },
  { value: "Industrial", label: "Grade Equipment" },
  { value: "Expert", label: "Certified Team" },
];

export default function About() {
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
              About Us
            </span>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-primary-foreground mt-4 mb-6">
              Powering <span className="text-accent">Reliability</span>. Ensuring Safety.
            </h1>
            <p className="text-primary-foreground/80 text-xl leading-relaxed">
              Darlington Power Tech is a leading provider of high-voltage electrical repair, 
              maintenance, and emergency services for industrial and commercial facilities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-background">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-accent font-display font-semibold text-sm uppercase tracking-wider">
                Our Mission
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-4 mb-6">
                Keeping Industrial Power{" "}
                <span className="text-accent">Running Safely</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                At Darlington Power Tech, we understand that reliable electrical systems are the backbone 
                of modern industry. When high-voltage systems fail, the consequences can be severe — 
                from costly production shutdowns to safety hazards.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                That's why we've built a team of highly trained electrical engineers and technicians 
                dedicated to providing rapid, reliable, and safe solutions for all your high-voltage 
                electrical needs. Our commitment to safety, technical excellence, and customer service 
                has made us the trusted partner for industrial facilities across the region.
              </p>
              <Button variant="navy" size="lg" asChild>
                <Link to="/contact">
                  Work With Us
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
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
              {/* Stats Overlay */}
              <div className="absolute -bottom-8 left-8 right-8 bg-card rounded-xl shadow-lg p-6 grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="font-display text-2xl font-bold text-accent">
                      {stat.value}
                    </div>
                    <div className="text-muted-foreground text-sm">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-muted">
        <div className="container-section">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent font-display font-semibold text-sm uppercase tracking-wider">
              Our Values
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-4 mb-6">
              What Drives Us
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our core values guide every project we undertake and every service we provide
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="p-4 bg-accent/10 rounded-xl w-fit mb-6">
                  <value.icon className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-24 bg-navy">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-accent font-display font-semibold text-sm uppercase tracking-wider">
                Our Expertise
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mt-4 mb-6">
                Certified Professionals You Can <span className="text-accent">Trust</span>
              </h2>
              <p className="text-primary-foreground/70 text-lg leading-relaxed mb-8">
                Our team comprises industry-certified engineers and technicians with extensive 
                experience in high-voltage electrical systems. We maintain the highest standards 
                of training and certification to ensure safe, effective service delivery.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {certifications.map((cert) => (
                  <div key={cert} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                    <span className="text-primary-foreground font-medium">{cert}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-4 p-6 bg-navy-light/50 rounded-xl">
                <Users className="h-12 w-12 text-accent" />
                <div>
                  <h3 className="font-display text-xl font-bold text-primary-foreground">
                    Expert Team
                  </h3>
                  <p className="text-primary-foreground/70">
                    Certified engineers ready to tackle any challenge
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src={heroImage}
                alt="Our team at work"
                className="w-full rounded-2xl shadow-2xl"
              />
              <div className="absolute -top-6 -right-6 bg-accent rounded-2xl p-6 shadow-glow">
                <div className="flex items-center gap-4 text-accent-foreground">
                  <Zap className="h-10 w-10" />
                  <div>
                    <span className="font-display text-3xl font-bold">100%</span>
                    <p className="font-display font-semibold uppercase tracking-wider">
                      Safety Record
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
                  Ready to Work Together?
                </h2>
                <p className="text-accent-foreground/80 text-lg mt-1">
                  Contact us today for a consultation
                </p>
              </div>
            </div>
            <Button variant="navy" size="xl" asChild>
              <Link to="/contact">
                Get In Touch
                <ArrowRight className="h-5 w-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
