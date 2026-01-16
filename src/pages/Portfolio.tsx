import { motion } from "framer-motion";
import { useState } from "react";
import { Play, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import heroImage from "@/assets/hero-electrical.jpg";
import switchgearImage from "@/assets/switchgear.jpg";
import transformerImage from "@/assets/transformer.jpg";
import diagnosticsImage from "@/assets/diagnostics.jpg";

interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  category: string;
  image: string;
  type: "image" | "video";
  videoUrl?: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "Industrial Transformer Installation",
    description: "Complete installation and commissioning of a 500KVA power transformer for a manufacturing facility.",
    category: "Transformer Services",
    image: transformerImage,
    type: "image",
  },
  {
    id: 2,
    title: "High-Voltage Switchgear Maintenance",
    description: "Comprehensive maintenance and testing of 33KV switchgear panels at a power substation.",
    category: "Switchgear",
    image: switchgearImage,
    type: "image",
  },
  {
    id: 3,
    title: "Power System Diagnostics",
    description: "Advanced diagnostic testing and fault analysis for a commercial power distribution system.",
    category: "Diagnostics",
    image: diagnosticsImage,
    type: "image",
  },
  {
    id: 4,
    title: "Emergency Repair Operations",
    description: "24/7 emergency response for critical power system failures in industrial facilities.",
    category: "Emergency Services",
    image: heroImage,
    type: "image",
  },
  {
    id: 5,
    title: "Substation Upgrade Project",
    description: "Complete modernization of an aging power substation with new protection systems.",
    category: "Substation",
    image: switchgearImage,
    type: "image",
  },
  {
    id: 6,
    title: "Cable Fault Location",
    description: "Precision cable fault location and repair using advanced testing equipment.",
    category: "Cable Services",
    image: diagnosticsImage,
    type: "image",
  },
];

const categories = ["All", ...Array.from(new Set(portfolioItems.map((item) => item.category)))];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredItems =
    selectedCategory === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedCategory);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1));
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
              Our Work
            </span>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-primary-foreground mt-4 mb-6">
              Project <span className="text-accent">Portfolio</span>
            </h1>
            <p className="text-primary-foreground/80 text-xl leading-relaxed">
              Explore our completed projects showcasing expertise in high-voltage
              electrical systems, transformer services, and power infrastructure.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-muted border-b border-border">
        <div className="container-section">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "hero" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className="transition-all"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-24 bg-background">
        <div className="container-section">
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="group cursor-pointer"
                onClick={() => openLightbox(index)}
              >
                <div className="relative overflow-hidden rounded-xl shadow-lg aspect-[4/3]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  
                  {item.type === "video" && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 bg-accent/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="h-8 w-8 text-accent-foreground ml-1" />
                      </div>
                    </div>
                  )}

                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="text-accent text-sm font-semibold uppercase tracking-wider">
                      {item.category}
                    </span>
                    <h3 className="font-display text-xl font-bold text-primary-foreground mt-2">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredItems.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Dialog */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-5xl p-0 bg-navy border-navy-light overflow-hidden">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-50 p-2 bg-navy-light/80 rounded-full hover:bg-navy-light transition-colors"
          >
            <X className="h-6 w-6 text-primary-foreground" />
          </button>

          {filteredItems[currentIndex] && (
            <div className="relative">
              <div className="aspect-video relative">
                {filteredItems[currentIndex].type === "video" && filteredItems[currentIndex].videoUrl ? (
                  <iframe
                    src={filteredItems[currentIndex].videoUrl}
                    className="w-full h-full"
                    allow="autoplay; fullscreen"
                    allowFullScreen
                  />
                ) : (
                  <img
                    src={filteredItems[currentIndex].image}
                    alt={filteredItems[currentIndex].title}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goToPrevious();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-navy-light/80 rounded-full hover:bg-navy-light transition-colors"
              >
                <ChevronLeft className="h-6 w-6 text-primary-foreground" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goToNext();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-navy-light/80 rounded-full hover:bg-navy-light transition-colors"
              >
                <ChevronRight className="h-6 w-6 text-primary-foreground" />
              </button>

              {/* Info Panel */}
              <div className="p-6 bg-navy-dark">
                <span className="text-accent text-sm font-semibold uppercase tracking-wider">
                  {filteredItems[currentIndex].category}
                </span>
                <h3 className="font-display text-2xl font-bold text-primary-foreground mt-2 mb-3">
                  {filteredItems[currentIndex].title}
                </h3>
                <p className="text-primary-foreground/70">
                  {filteredItems[currentIndex].description}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* CTA Section */}
      <section className="py-16 bg-accent">
        <div className="container-section text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-accent-foreground mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-accent-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your high-voltage electrical needs and get a customized solution.
          </p>
          <Button
            variant="navy"
            size="lg"
            onClick={() => (window.location.href = "/contact")}
          >
            Get in Touch
          </Button>
        </div>
      </section>
    </main>
  );
}
