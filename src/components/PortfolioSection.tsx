import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const companies = [
  { name: "NeuralPath AI", sector: "Artificial Intelligence", stage: "Series B", year: "2024" },
  { name: "GreenVolt Energy", sector: "Clean Energy", stage: "Series A", year: "2023" },
  { name: "MedSync Health", sector: "Digital Health", stage: "Series C", year: "2023" },
  { name: "QuantumLeap", sector: "Quantum Computing", stage: "Seed", year: "2024" },
  { name: "Orbitex Space", sector: "Aerospace", stage: "Series B", year: "2022" },
  { name: "CyberHaven", sector: "Cybersecurity", stage: "Series A", year: "2024" },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="py-28">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="font-heading text-4xl lg:text-6xl font-bold mb-4">
            Our <span className="text-gradient">Portfolio</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl">
            We back exceptional teams building category-defining companies across high-growth sectors.
          </p>
        </motion.div>

        <div className="space-y-1">
          {companies.map((company, i) => (
            <motion.a
              key={company.name}
              href="#"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group flex items-center justify-between py-6 px-4 rounded-lg border border-transparent transition-all hover:border-primary/20 hover:bg-card/80"
            >
              <div className="flex items-center gap-8">
                <span className="font-heading text-xl lg:text-2xl font-semibold group-hover:text-primary transition-colors">
                  {company.name}
                </span>
                <span className="hidden sm:inline-block text-sm text-muted-foreground border border-border rounded-full px-3 py-1">
                  {company.sector}
                </span>
              </div>
              <div className="flex items-center gap-6">
                <span className="hidden md:block text-sm text-muted-foreground">{company.stage}</span>
                <span className="hidden md:block text-sm text-muted-foreground">{company.year}</span>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
