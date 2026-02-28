import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl"
    >
      <div className="container flex h-20 items-center justify-between">
        <a href="/" className="font-heading text-2xl font-bold tracking-tight">
          <span className="text-gradient">AXIOO</span>
        </a>
        <div className="hidden md:flex items-center gap-10">
          {["Portfolio", "Thesis", "About", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {item}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="hidden sm:inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:glow-emerald hover:scale-105"
        >
          Get in Touch <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </motion.nav>
  );
};

export default Navbar;
