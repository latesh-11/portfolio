import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase } from "lucide-react";

const responsibilities = [
  "AWS infrastructure automation and management across production environments",
  "Kubernetes workload orchestration, scaling, and monitoring",
  "CI/CD pipeline security integration with vulnerability scanning",
  "Infrastructure as code implementations using Terraform & CloudFormation",
  "Monitoring and alerting setup with Prometheus, Grafana, and CloudWatch",
];

const Experience = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-mono text-primary tracking-widest uppercase mb-3">
            Career
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground">
            Work <span className="gradient-text">Experience</span>
          </h3>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <div className="glass p-8 md:p-10 relative overflow-hidden">
            {/* Left accent */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-glow-secondary rounded-full" />

            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex-shrink-0 flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-foreground">
                  Associate DevSecOps Engineer
                </h4>
                <p className="text-primary font-mono text-sm">KainSkep</p>
                <p className="text-muted-foreground text-sm mt-1">2023 – Present</p>
              </div>
            </div>

            <ul className="space-y-3 pl-4">
              {responsibilities.map((r, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  className="flex items-start gap-3 text-muted-foreground text-sm leading-relaxed"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-2" />
                  {r}
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
