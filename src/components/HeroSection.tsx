import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import heroImage from "@/assets/hero-shoes.jpg";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Premium shoes and sandals collection"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-xl"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-block text-sm font-body font-semibold tracking-widest uppercase text-accent mb-4"
          >
            Spring/Summer 2026
          </motion.span>

          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight text-primary-foreground mb-6">
            Walk in
            <br />
            <span className="text-accent">Style</span>
          </h1>

          <p className="text-lg font-body text-secondary/80 mb-8 max-w-md">
            Discover our curated collection of premium shoes and sandals,
            handcrafted for comfort and elegance.
          </p>

          <div className="flex gap-4">
            <Button variant="hero" size="lg" asChild>
              <a href="#products">Shop Now</a>
            </Button>
            <Button variant="heroOutline" size="lg" asChild>
              <a href="#new">New Arrivals</a>
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary-foreground/60"
      >
        <ArrowDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
