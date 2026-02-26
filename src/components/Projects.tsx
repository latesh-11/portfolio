import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Activity, Cloud, Cpu } from "lucide-react";

const projects = [
  {
    icon: Shield,
    title: "Secure CI/CD Platform",
    problem: "Artifact governance lacked visibility into supply chain risks and security vulnerabilities across deployment pipelines.",
    outcome: "Reduced artifact security risk exposure with full SBOM coverage and automated vulnerability gates.",
    tags: ["Jenkins", "AWS CodePipeline", "JFrog", "Trivy", "SonarQube"],
  },
  {
    icon: Activity,
    title: "Medical Data Analysis Platform",
    problem: "Healthcare analytics needed elastic scaling for unpredictable workloads with strict compliance requirements.",
    outcome: "Achieved auto-scaling data processing with KEDA, handling 3x load spikes without manual intervention.",
    tags: ["EKS", "KEDA", "Lambda", "API Gateway", "Terraform"],
  },
  {
    icon: Cloud,
    title: "Azure to AWS Migration",
    problem: "Legacy Azure-hosted containerized apps needed migration to AWS with zero-downtime and automated infrastructure.",
    outcome: "Migrated 10+ workloads to ECS Fargate with fully automated Terraform infrastructure and CI/CD.",
    tags: ["ECS Fargate", "Terraform", "GitHub Actions", "RDS"],
  },
  {
    icon: Cpu,
    title: "IoT Device Modernization",
    problem: "Healthcare IoT fleet running outdated OS with no secure update mechanism, creating compliance gaps.",
    outcome: "Established secure OTA update pipeline, improving fleet reliability and security compliance.",
    tags: ["IoT", "Security", "Linux", "Automation"],
  },
];

const Projects = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-mono text-primary tracking-widest uppercase mb-3">
            Portfolio
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground">
            Featured <span className="gradient-text">Projects</span>
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 * i }}
              className="glass p-8 group hover:glow-md transition-all duration-500 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-glow-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <p.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-3">{p.title}</h4>

                <div className="mb-3">
                  <span className="text-xs font-mono text-primary/70 uppercase tracking-wider">Problem</span>
                  <p className="text-muted-foreground text-sm leading-relaxed mt-1">{p.problem}</p>
                </div>

                <div className="mb-5">
                  <span className="text-xs font-mono text-primary/70 uppercase tracking-wider">Outcome</span>
                  <p className="text-foreground/90 text-sm leading-relaxed mt-1 font-medium">{p.outcome}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs font-mono rounded bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
