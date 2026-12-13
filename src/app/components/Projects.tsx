import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

const projects = [
  {
    title: "Thermos – Thermal Source Intelligence Platform",
    description: "An in-progress AI-based fire and thermal hotspot detection platform using satellite imagery. The project also progresses through SIH Internal Hackathon selection.",
    techStack: ["AI", "Satellite Imagery", "Thermal Detection"],
    icon: "Thermos",
  },
  {
    title: "AarogyaBot – AI Health Screening Chatbot",
    description: "A voice-based AI chatbot for rural patient screening that supports ASHA workers with offline accessibility.",
    techStack: ["AI", "Voice Interface", "Health Screening", "Offline Accessibility"],
    icon: "AarogyaBot",
  },
  {
    title: "Waste Management Detector",
    description: "A waste classification system that identifies wet, dry, recyclable, and hazardous waste to support improved waste management.",
    techStack: ["Waste Classification", "Detector"],
    icon: "Waste",
  },
  {
    title: "Pennywise – Personal Expense Tracker",
    description: "A full-stack expense tracking application for managing personal finances with React.js, Spring Boot, and MongoDB.",
    techStack: ["React.js", "Spring Boot", "MongoDB"],
    icon: "Pennywise",
  },
];

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="projects" className="py-20 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl mb-12 text-center">
            Featured <span className="text-primary">Projects</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Card className="h-full bg-card border-border hover:border-primary transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">
                  <CardHeader>
                    <div className="text-5xl mb-4">{project.icon}</div>
                    <CardTitle className="group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <Badge key={tech} variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
