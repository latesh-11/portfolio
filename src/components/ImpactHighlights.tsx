import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Rocket, Timer, ShieldCheck, Server } from "lucide-react";

const metrics = [
  {
    icon: Server,
    value: "50+",
    label: "Production Workloads",
    desc: "Deployed & managed on AWS",
  },
  {
    icon: Timer,
    value: "40%",
    label: "Faster Deployments",
    desc: "Via CI/CD automation",
  },
  {
    icon: ShieldCheck,
    value: "100%",
    label: "Artifact Scanning",
    desc: "SBOM & vulnerability coverage",
  },
  {
    icon: Rocket,
    value: "10+",
    label: "Workloads Migrated",
    desc: "Azure → AWS containerized apps",
  },
];

const ImpactHighlights = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-mono text-primary tracking-widest uppercase mb-3">
            Results
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground">
            Impact <span className="gradient-text">Highlights</span>
          </h3>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="glass p-6 text-center hover:glow-sm transition-all duration-300 group"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <m.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="text-3xl md:text-4xl font-black gradient-text mb-1">
                {m.value}
              </div>
              <h4 className="font-semibold text-foreground text-sm mb-1">{m.label}</h4>
              <p className="text-xs text-muted-foreground">{m.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactHighlights;
