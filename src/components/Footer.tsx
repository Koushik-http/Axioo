import { motion } from "framer-motion";
import { ArrowRight, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="border-t border-border/50 bg-card/30">
      <div className="container py-20">
        <div className="grid lg:grid-cols-2 gap-16 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-4">
              Let's build the <span className="text-gradient">future</span> together.
            </h2>
            <p className="text-muted-foreground text-lg max-w-md">
              Whether you're a founder seeking capital or an LP exploring partnerships, we'd love to hear from you.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex flex-col justify-center gap-6"
          >
            <a
              href="mailto:hello@axioo.vc"
              className="group flex items-center gap-4 text-lg font-medium transition-colors hover:text-primary"
            >
              <Mail className="h-5 w-5 text-primary" />
              hello@axioo.vc
              <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </a>
            <div className="flex items-center gap-4 text-muted-foreground">
              <MapPin className="h-5 w-5 text-primary" />
              San Francisco · London · Singapore
            </div>
          </motion.div>
        </div>

        <div className="border-t border-border/50 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-heading text-lg font-bold text-gradient">AXIOO</span>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Axioo Capital. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
