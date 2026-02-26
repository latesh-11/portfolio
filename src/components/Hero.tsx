import { motion } from "framer-motion";
import { ArrowRight, Mail, Shield, Cloud, Container } from "lucide-react";
import { useState, useEffect } from "react";
import heroBg from "@/assets/hero-bg.jpg";

const typingPhrases = [
  "Securing Cloud Infrastructure at Scale",
  "Automating DevSecOps Pipelines",
  "Building Production-Grade Systems",
];

const Hero = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = typingPhrases[phraseIndex];
    const speed = isDeleting ? 30 : 60;

    if (!isDeleting && text === current) {
      setTimeout(() => setIsDeleting(true), 2000);
      return;
    }
    if (isDeleting && text === "") {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % typingPhrases.length);
      return;
    }

    const timer = setTimeout(() => {
      setText(isDeleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
    }, speed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, phraseIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      </div>

      {/* Animated grid overlay */}
      <div className="absolute inset-0 animated-grid opacity-20" />

      {/* Floating security icons */}
      {[
        { Icon: Shield, left: "10%", top: "20%", delay: 0 },
        { Icon: Cloud, left: "85%", top: "25%", delay: 1.2 },
        { Icon: Container, left: "75%", top: "65%", delay: 2.4 },
        { Icon: Shield, left: "15%", top: "70%", delay: 0.8 },
        { Icon: Cloud, left: "50%", top: "15%", delay: 1.8 },
      ].map((item, i) => (
        <motion.div
          key={i}
          className="absolute text-primary/20 animate-float"
          style={{ left: item.left, top: item.top, animationDelay: `${item.delay}s` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 + item.delay * 0.3 }}
        >
          <item.Icon className="w-8 h-8 md:w-10 md:h-10" />
        </motion.div>
      ))}

      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-muted-foreground mb-8">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Available for new opportunities
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6 relative"
        >
          {/* Glow behind name */}
          <span className="absolute inset-0 blur-3xl bg-gradient-to-r from-primary/20 to-glow-secondary/20 rounded-full scale-150 -z-10" />
          <span className="text-foreground">Latesh</span>{" "}
          <span className="gradient-text">Sharma</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-4 font-mono"
        >
          DevSecOps Engineer | AWS | Kubernetes | CI/CD | Cloud Security
        </motion.p>

        {/* Typing animation tagline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="h-12 flex items-center justify-center mb-10"
        >
          <p className="text-base md:text-lg text-primary/90 font-mono">
            {text}
            <span className="inline-block w-0.5 h-5 bg-primary ml-1 animate-pulse" />
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-all glow-sm hover:glow-md"
          >
            View Projects <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg glass text-foreground font-semibold hover:bg-card/80 transition-all"
          >
            <Mail className="w-4 h-4" /> Let's Connect
          </a>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
