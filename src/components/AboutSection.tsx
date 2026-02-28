import { motion } from "framer-motion";
import { Target, Users, Lightbulb } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-28">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-heading text-4xl lg:text-6xl font-bold mb-6">
              Built on <span className="text-gradient">conviction.</span>
            </h2>

            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Founded in 2026, Axioo is an emerging venture capital and private
              equity firm focused on partnering with ambitious founders building
              scalable, high-impact businesses. We combine disciplined capital
              allocation with long-term strategic support to help companies
              move from early traction to sustainable growth.
            </p>

            <div className="space-y-6">
              {[
                { icon: Target, text: "Focused on high-growth early-stage and growth-stage opportunities" },
                { icon: Users, text: "Founder-first approach with hands-on strategic guidance" },
                { icon: Lightbulb, text: "Long-term capital aligned with visionary entrepreneurs" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.15, duration: 0.5 }}
                  className="flex items-start gap-4"
                >
                  <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <item.icon className="h-4 w-4 text-primary" />
                  </div>
                  <p className="text-secondary-foreground">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/20 via-card to-card border border-border/50 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-grid opacity-30" />
              <div className="relative text-center p-10">
                <div className="font-heading text-8xl font-bold text-gradient mb-4">A</div>
                <div className="text-muted-foreground text-sm uppercase tracking-[0.3em]">
                  Since 2026
                </div>
              </div>

              <div className="absolute -bottom-20 -right-20 w-60 h-60 rounded-full bg-primary/10 blur-3xl animate-pulse-glow" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;