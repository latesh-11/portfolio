import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Compass, ShieldCheck, FileCode, Search, Lock } from "lucide-react";

const explorations = [
  { icon: ShieldCheck, label: "Advanced Kubernetes Security", desc: "Runtime security & network policies" },
  { icon: FileCode, label: "Policy-as-Code", desc: "OPA / Kyverno for cluster governance" },
  { icon: Search, label: "Cloud Threat Detection", desc: "GuardDuty, Security Hub, SIEM integration" },
  { icon: Lock, label: "Infrastructure Compliance Automation", desc: "CIS benchmarks & automated auditing" },
];

const CurrentlyExploring = () => {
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
            Growth
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground">
            Currently <span className="gradient-text">Exploring</span>
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {explorations.map((e, i) => (
            <motion.div
              key={e.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 * i }}
              className="glass p-6 text-center hover:glow-sm transition-all duration-300 group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-glow-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-10 h-10 mx-auto mb-3 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <e.icon className="w-5 h-5 text-primary" />
              </div>
              <h4 className="font-semibold text-foreground text-sm mb-1">{e.label}</h4>
              <p className="text-xs text-muted-foreground">{e.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CurrentlyExploring;
