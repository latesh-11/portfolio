import { Shield } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-8">
    <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2 text-muted-foreground text-sm">
        <Shield className="w-4 h-4 text-primary" />
        <span className="font-mono">Latesh Sharma</span>
        <span className="mx-2">·</span>
        <span>DevSecOps Engineer</span>
      </div>
      <p className="text-xs text-muted-foreground">
        © {new Date().getFullYear()} All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
