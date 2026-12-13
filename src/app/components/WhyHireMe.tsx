import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Crown, Megaphone, BadgeCheck, Cpu, Users } from "lucide-react";

const leadership = [
  {
    icon: Crown,
    title: "Chair, IEEE CIS",
    description: "IEEE CIS (2025-26)",
  },
  {
    icon: Megaphone,
    title: "Marketing Head",
    description: "Cothing Cuts (2025)",
  },
  {
    icon: BadgeCheck,
    title: "PR & Branding Lead",
    description: "IEEE WIE",
  },
  {
    icon: Cpu,
    title: "Technical Member",
    description: "AI DAO",
  },
  {
    icon: Users,
    title: "Student Member",
    description: "ISTE",
  },
  {
    icon: Users,
    title: "NSS Volunteer",
    description: "National Service Scheme",
  },
];

export function WhyHireMe() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="why-hire-me" className="py-20 px-6 bg-card/30" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl mb-12 text-center">
Leadership & <span className="text-primary">Positions of Responsibility</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {leadership.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  whileHover={{ y: -5 }}
                  className="bg-card border border-border rounded-lg p-6 hover:border-primary transition-all hover:shadow-lg hover:shadow-primary/10"
                >
                  <div className="p-3 rounded-lg bg-primary/10 w-fit mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl mb-2">{reason.title}</h3>
                  <p className="text-muted-foreground">{reason.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
