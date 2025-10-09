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
    <div className="space-y-8">
      <h2 className="text-4xl font-light mb-8">Career</h2>

      {mockExperiences.map((exp, index) => (
        <div
          key={exp.id}
          className={`p-8 ${
            index % 3 === 0 
              ? 'bg-orange-500/10' 
              : index % 3 === 1 
              ? 'bg-cyan-500/10' 
              : 'bg-yellow-500/10'
          }`}
          data-testid={`experience-${exp.id}`}
        >
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
            <h3 className="text-2xl font-semibold" data-testid={`text-title-${exp.id}`}>
              {exp.title}
            </h3>
            <div className="flex items-center gap-2 text-white/60">
              <Calendar className="w-4 h-4" />
              <span className="text-sm" data-testid={`text-period-${exp.id}`}>{exp.period}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 mb-4 text-white/80">
            <Building2 className="w-5 h-5" />
            <span className="text-lg" data-testid={`text-company-${exp.id}`}>
              {exp.company}
            </span>
          </div>

          <ul className="space-y-2">
            {exp.responsibilities.map((resp, idx) => (
              <li
                key={idx}
                className="text-white/70 flex items-start gap-3"
                data-testid={`text-responsibility-${exp.id}-${idx}`}
              >
                <span className="text-white/90 mt-1">•</span>
                <span>{resp}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
