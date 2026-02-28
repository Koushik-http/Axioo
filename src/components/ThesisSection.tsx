import { motion } from "framer-motion";
import { Zap, Shield, Globe } from "lucide-react";

const pillars = [
  {
    icon: Zap,
    title: "Early Conviction",
    description:
      "We back bold founders at the earliest stages, investing before consensus and supporting vision long before validation.",
  },
  {
    icon: Shield,
    title: "Founder Partnership",
    description:
      "Beyond capital, we provide strategic guidance, operational support, and long-term alignment to help founders navigate growth with confidence.",
  },
  {
    icon: Globe,
    title: "Scalable Ambition",
    description:
      "We invest in companies solving meaningful problems with scalable models designed to expand across markets and industries.",
  },
];

const ThesisSection = () => {
  return (
    <section id="thesis" className="py-28 bg-card/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="font-heading text-4xl lg:text-6xl font-bold mb-4">
            Investment <span className="text-gradient">Thesis</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our approach is rooted in conviction, patience, and an unwavering focus on partnering with founders who reshape industries.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              className="group relative rounded-2xl border border-border/50 bg-background p-8 transition-all hover:border-primary/30 hover:glow-emerald"
            >
              <div className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary">
                <pillar.icon className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-xl font-semibold mb-3">{pillar.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{pillar.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThesisSection;
