import { motion } from "framer-motion";

const stats = [
  { value: "$2.4B+", label: "Assets Under Management" },
  { value: "120+", label: "Portfolio Companies" },
  { value: "18", label: "Unicorns Created" },
  { value: "35+", label: "Countries Reached" },
];

const StatsSection = () => {
  return (
    <section className="border-y border-border/50 bg-card/50 backdrop-blur-sm">
      <div className="container py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x divide-border/50">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="text-center px-4"
            >
              <div className="font-heading text-4xl lg:text-5xl font-bold text-gradient mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground tracking-wide uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
