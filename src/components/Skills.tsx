import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Layers, Wrench, BarChart3, BrainCircuit } from "lucide-react";

const tiers = [
  {
    icon: Star,
    title: "Core Expertise",
    subtitle: "What I architect & lead",
    color: "from-primary to-glow-secondary",
    borderColor: "border-primary/30",
    skills: [
      "AWS Cloud Architecture",
      "Kubernetes & Container Platforms",
      "CI/CD Automation & Security",
      "Infrastructure as Code",
      "DevSecOps Implementation",
    ],
  },
  {
    icon: BarChart3,
    title: "Observability & Platform Reliability",
    subtitle: "Production monitoring & logging",
    color: "from-amber-400 to-orange-500",
    borderColor: "border-amber-400/30",
    skills: [
      "Prometheus & Grafana metrics stack",
      "CloudWatch monitoring & alerting",
      "Loki centralized log aggregation",
      "Production alerting pipelines",
      "Container workload observability",
    ],
  },
  {
    icon: BrainCircuit,
    title: "MLOps & Data Platforms",
    subtitle: "ML infrastructure & data automation",
    color: "from-violet-400 to-purple-500",
    borderColor: "border-violet-400/30",
    skills: [
      "SageMaker ML infrastructure",
      "AWS Glue ETL pipelines",
      "MLflow experiment tracking",
      "DVC dataset versioning",
      "Airflow workflow orchestration",
      "Bedrock GenAI platform integration",
    ],
  },
  {
    icon: Wrench,
    title: "Supporting Stack",
    subtitle: "Daily tools & ecosystem",
    color: "from-muted-foreground to-accent",
    borderColor: "border-muted-foreground/20",
    skills: [
      "Docker & Helm",
      "Git, Bash & Linux",
      "Terraform & CloudFormation",
      "JFrog, Trivy & SonarQube",
      "GitHub Actions & CodePipeline",
    ],
  },
];

const platformExposure = [
  "ECS Fargate", "Lambda", "API Gateway", "CloudFront", "Route53",
  "KEDA", "Azure (Migration)", "CodeBuild", "Secrets Manager",
  "Dependency Track", "S3", "RDS", "IAM & VPC",
];

const Skills = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-mono text-primary tracking-widest uppercase mb-3">
            Tech Stack
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground">
            Skills & <span className="gradient-text">Technologies</span>
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.12 * i }}
              className={`glass p-8 hover:glow-sm transition-all duration-300 border ${tier.borderColor} relative overflow-hidden group`}
            >
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${tier.color} opacity-60 group-hover:opacity-100 transition-opacity`} />

              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <tier.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg">{tier.title}</h4>
                  <p className="text-xs text-muted-foreground">{tier.subtitle}</p>
                </div>
              </div>

              <ul className="mt-5 space-y-2">
                {tier.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-start gap-2 text-sm text-secondary-foreground"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Platforms I've Worked On */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 max-w-6xl mx-auto"
        >
          <div className="glass p-8 relative overflow-hidden group">
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/40 to-glow-secondary/40" />
            <div className="flex items-center gap-3 mb-5">
              <Layers className="w-5 h-5 text-muted-foreground" />
              <div>
                <h4 className="font-bold text-foreground text-lg">Platforms I've Worked On</h4>
                <p className="text-xs text-muted-foreground">Production exposure — not mastery claims</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {platformExposure.map((p) => (
                <span
                  key={p}
                  className="px-3 py-1.5 text-xs font-mono rounded-md bg-secondary text-muted-foreground hover:text-secondary-foreground transition-colors duration-200"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
