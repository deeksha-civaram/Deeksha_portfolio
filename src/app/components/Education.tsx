import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { GraduationCap } from "lucide-react";

export function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <section id="education" className="py-20 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl mb-12 text-center">
            <span className="text-primary">Education</span>
          </h2>

          <div className="space-y-5">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="bg-card border border-border rounded-lg p-6 md:p-8 hover:border-primary transition-all hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="flex items-start gap-4 md:gap-6">
                <div className="p-3 md:p-4 rounded-lg bg-primary/10 shrink-0">
                  <GraduationCap className="h-7 w-7 md:h-8 md:w-8 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div>
                      <h3 className="text-xl md:text-2xl">B.Tech – Integrated BTech in Artificial Intelligence</h3>
                      <p className="text-lg text-primary">Anurag University, Hyderabad</p>
                    </div>
                    <span className="text-sm text-muted-foreground shrink-0">2024-2028</span>
                  </div>
                  <p className="mt-3 text-muted-foreground">CGPA - 8.12</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="bg-card border border-border rounded-lg p-6 md:p-8 hover:border-primary transition-all"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl md:text-2xl">Sri Chaitanya Junior Kalasala, Hyderabad</h3>
                  <p className="text-primary">Intermediate - MPC</p>
                  <p className="mt-3 text-muted-foreground">CGPA - 7.69</p>
                </div>
                <span className="text-sm text-muted-foreground shrink-0">2022-2024</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="bg-card border border-border rounded-lg p-6 md:p-8 hover:border-primary transition-all"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl md:text-2xl">St Ann’s High School, Hyderabad</h3>
                  <p className="mt-3 text-muted-foreground">CGPA - 9.3</p>
                </div>
                <span className="text-sm text-muted-foreground shrink-0">2012-2022</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
