import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Cloud, ShieldCheck, Server, Workflow } from "lucide-react";

const highlights = [
  { icon: Cloud, label: "Cloud Architecture", desc: "AWS infrastructure at scale" },
  { icon: ShieldCheck, label: "Security-First", desc: "DevSecOps best practices" },
  { icon: Server, label: "Container Orchestration", desc: "Kubernetes & Docker" },
  { icon: Workflow, label: "CI/CD Automation", desc: "End-to-end pipeline design" },
];

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-sm font-mono text-primary tracking-widest uppercase mb-3">
            About Me
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
            Engineering Secure Cloud <span className="gradient-text">Infrastructure</span>
          </h3>
          <p className="text-muted-foreground text-lg leading-relaxed">
            DevSecOps engineer with ~3 years of hands-on experience in AWS infrastructure,
            Kubernetes orchestration, CI/CD automation, cloud security, infrastructure as code,
            container management, and observability systems. I specialize in building scalable
            production systems with security-first DevOps practices that enable teams to ship
            faster and safer.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((h, i) => (
            <motion.div
              key={h.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 * i }}
              className="glass p-6 text-center hover:glow-sm transition-all duration-300 group"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <h.icon className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold text-foreground mb-1">{h.label}</h4>
              <p className="text-sm text-muted-foreground">{h.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
