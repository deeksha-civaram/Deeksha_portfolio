import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="about" className="py-20 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl mb-8 text-center">
            About <span className="text-primary">Me</span>
          </h2>

          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              I am a motivated software engineering student pursuing a B.Tech in Artificial Intelligence at
              Anurag University, Hyderabad. I work across programming, Python, HTML, CSS, Java, Data Structures,
              and Algorithms, with a strong interest in building real-world AI and cloud-based solutions.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              My project experience includes thermal source intelligence, AI-assisted health screening,
              waste classification, and a full-stack expense tracker. I enjoy translating technical concepts
              into practical applications and actively seeking opportunities that involve product-based companies.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-foreground"
            >
              Beyond software development, I value <span className="text-primary">leadership</span>,{" "}
              <span className="text-primary">communication</span>,{" "}
              <span className="text-primary">event management</span>, and{" "}
              <span className="text-primary">team coordination</span>. I have contributed to IEEE CIS,
              IEEE WIE, AI DAO, ISTE, and NSS initiatives.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
