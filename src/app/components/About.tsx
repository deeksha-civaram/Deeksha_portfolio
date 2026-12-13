import { motion, useInView } from "motion/react";
import { useRef } from "react";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  return (
    <section id="about" className="py-20 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 50 }} animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }} transition={{ duration: 0.6 }}>
          <h2 className="text-4xl md:text-5xl mb-8 text-center">About <span className="text-primary">Me</span></h2>
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>I am a B.Tech Artificial Intelligence undergraduate at Anurag University, with a strong interest in software engineering and building practical AI-powered and cloud-based solutions.</p>
            <p>My technical foundation includes Java, Python, C, JavaScript, React.js, Node.js, Express.js, Spring Boot, MongoDB and MySQL. I enjoy applying programming, data structures and algorithms to solve real-world problems through hands-on projects.</p>
            <p>Alongside academics and project development, I take part in student leadership, technical communities and event coordination. These experiences continue to strengthen my communication, teamwork, problem-solving and collaboration skills.</p>
            <p className="text-foreground">I am actively seeking opportunities to learn, contribute and grow in software engineering and AI-focused roles.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}