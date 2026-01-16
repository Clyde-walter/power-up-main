import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import {
  Phone,
  Mail,
  MapPin,
  AlertTriangle,
  Clock,
  Send,
  Zap,
} from "lucide-react";
import heroImage from "@/assets/hero-electrical.jpg";
import { supabase } from "@/integrations/supabase/client";

const services = [
  "Emergency High-Voltage Repairs",
  "Preventive Maintenance & Testing",
  "Transformer Servicing & Repair",
  "Circuit Breaker & Switchgear Maintenance",
  "Power System Fault Analysis",
  "Cable Fault Location & Repair",
  "Relay Calibration & Protection",
  "Other",
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.functions.invoke('send-contact-email', {
        body: formData,
      });

      if (error) throw error;

      toast.success("Message sent successfully!", {
        description: "We'll get back to you as soon as possible. A confirmation email has been sent to your inbox.",
      });

      setFormData({
        name: "",
        company: "",
        phone: "",
        email: "",
        service: "",
        message: "",
      });
    } catch (error: any) {
      console.error("Error sending message:", error);
      toast.error("Failed to send message", {
        description: "Please try again or call us directly at 0706 860 2159.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <main className="pt-24">
      {/* Hero Section */}
      <section className="relative py-24 bg-navy overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={heroImage} alt="" className="w-full h-full object-cover" />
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
              Contact Us
            </span>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-primary-foreground mt-4 mb-6">
              Get In <span className="text-accent">Touch</span>
            </h1>
            <p className="text-primary-foreground/80 text-xl leading-relaxed">
              Have questions about our services or need emergency assistance?
              We're here to help 24/7.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Emergency Notice */}
      <section className="bg-accent py-6">
        <div className="container-section">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-8 w-8 text-accent-foreground animate-pulse" />
              <span className="font-display text-xl font-bold text-accent-foreground uppercase tracking-wide">
                For High-Voltage Electrical Emergencies, Call Now:
              </span>
            </div>
            <a
              href="tel:07068602159"
              className="font-display text-3xl font-bold text-accent-foreground hover:underline"
            >
              0706 860 2159
            </a>
            <span className="text-accent-foreground/80 font-display font-semibold">
              — 24/7 Response
            </span>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-background">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-4xl font-bold text-foreground mb-8">
                Contact Information
              </h2>

              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-4">
                  <div className="p-4 bg-accent/10 rounded-xl">
                    <Phone className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-foreground mb-1">
                      Phone
                    </h3>
                    <a
                      href="tel:07068602159"
                      className="text-muted-foreground hover:text-accent transition-colors text-lg"
                    >
                      0706 860 2159
                    </a>
                    <p className="text-sm text-muted-foreground mt-1">
                      Available 24/7 for emergencies
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-4 bg-accent/10 rounded-xl">
                    <Mail className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-foreground mb-1">
                      Email
                    </h3>
                    <a
                      href="mailto:darlingtonpowertech@gmail.com"
                      className="text-muted-foreground hover:text-accent transition-colors"
                    >
                      darlingtonpowertech@gmail.com
                    </a>
                    <p className="text-sm text-muted-foreground mt-1">
                      We respond within 24 hours
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-4 bg-accent/10 rounded-xl">
                    <MapPin className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-foreground mb-1">
                      Location
                    </h3>
                    <p className="text-muted-foreground">
                      Located in Danladi Nasidi,
                      <br />
                      Opposite Duse Royal Hotel
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-4 bg-accent/10 rounded-xl">
                    <Clock className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-foreground mb-1">
                      Working Hours
                    </h3>
                    <p className="text-muted-foreground">
                      Regular Hours: Mon - Sat, 8:00 AM - 6:00 PM
                      <br />
                      <span className="text-accent font-semibold">
                        Emergency Services: 24/7
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Trust Badge */}
              <div className="p-6 bg-navy rounded-xl flex items-center gap-4">
                <Zap className="h-12 w-12 text-accent" />
                <div>
                  <h3 className="font-display text-xl font-bold text-primary-foreground">
                    Industrial & Commercial Only
                  </h3>
                  <p className="text-primary-foreground/70">
                    We specialize in high-voltage systems, not residential
                    electrics
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-card rounded-2xl shadow-lg p-8">
                <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                  Send Us a Message
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-foreground mb-2"
                      >
                        Your Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="bg-background"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="company"
                        className="block text-sm font-medium text-foreground mb-2"
                      >
                        Company Name
                      </label>
                      <Input
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Your Company"
                        className="bg-background"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-foreground mb-2"
                      >
                        Phone Number *
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="0700 000 0000"
                        className="bg-background"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-foreground mb-2"
                      >
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@company.com"
                        className="bg-background"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Service Needed
                    </label>
                    <Select
                      value={formData.service}
                      onValueChange={(value) =>
                        setFormData((prev) => ({ ...prev, service: value }))
                      }
                    >
                      <SelectTrigger className="bg-background">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {services.map((service) => (
                          <SelectItem key={service} value={service}>
                            {service}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Describe your electrical issue or service needs..."
                      rows={5}
                      className="bg-background resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="hero"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send className="h-5 w-5 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
