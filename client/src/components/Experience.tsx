import { Building2, Calendar } from "lucide-react";

interface Experience {
  id: number;
  title: string;
  company: string;
  period: string;
  responsibilities: string[];
}

// TODO: Remove mock data
const mockExperiences: Experience[] = [
  {
    id: 1,
    title: "Senior Full Stack Developer",
    company: "Tech Innovations Inc.",
    period: "2022 - Present",
    responsibilities: [
      "Led development of AI-powered learning platform serving 50K+ users",
      "Architected microservices infrastructure reducing latency by 40%",
      "Mentored team of 5 junior developers in modern web technologies",
    ],
  },
  {
    id: 2,
    title: "Full Stack Developer",
    company: "Digital Solutions Co.",
    period: "2020 - 2022",
    responsibilities: [
      "Built real-time collaboration tools using WebRTC and Socket.io",
      "Developed 3D product visualization using Three.js and WebGL",
      "Optimized application performance improving load times by 60%",
    ],
  },
  {
    id: 3,
    title: "Frontend Developer",
    company: "Startup Ventures",
    period: "2019 - 2020",
    responsibilities: [
      "Created responsive web applications using React and TypeScript",
      "Implemented pixel-perfect UI components from Figma designs",
      "Collaborated with UX team to enhance user experience",
    ],
  },
];

export default function Experience() {
  return (
    <section className="py-24 px-8 md:px-16 lg:px-24 bg-background" id="experience">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Professional Experience
        </h2>
        <p className="text-lg text-muted-foreground mb-12">
          My journey in software development
        </p>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-0.5 bg-border" />

          <div className="space-y-12">
            {mockExperiences.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative pl-8 md:pl-24 ${index !== mockExperiences.length - 1 ? "pb-12" : ""}`}
                data-testid={`experience-${exp.id}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-6 top-0 w-5 h-5 -ml-2.5 md:-ml-2 rounded-full bg-primary border-4 border-background" />

                <div className="space-y-3">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <h3 className="text-2xl font-semibold text-foreground" data-testid={`text-title-${exp.id}`}>
                      {exp.title}
                    </h3>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm" data-testid={`text-period-${exp.id}`}>{exp.period}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-primary">
                    <Building2 className="w-5 h-5" />
                    <span className="text-lg font-medium" data-testid={`text-company-${exp.id}`}>
                      {exp.company}
                    </span>
                  </div>

                  <ul className="space-y-2 mt-4">
                    {exp.responsibilities.map((resp, idx) => (
                      <li
                        key={idx}
                        className="text-muted-foreground flex items-start gap-3"
                        data-testid={`text-responsibility-${exp.id}-${idx}`}
                      >
                        <span className="text-primary mt-2">•</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
