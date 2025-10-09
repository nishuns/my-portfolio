import { Building2, Calendar, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

interface Experience {
  id: number;
  title: string;
  company: string;
  period: string;
  responsibilities: string[];
}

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

const bgColors = [
  'bg-[#D97642]',
  'bg-[#4CA1A3]',
  'bg-[#D4A356]',
];

export default function CareerPage() {
  return (
    <div className="min-h-screen bg-[#1a1f2e] text-white">
      <div className="p-8">
        <Link href="/">
          <button className="flex items-center gap-2 text-white/70 hover:text-white mb-8" data-testid="button-back">
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </button>
        </Link>
      </div>

      <div className="space-y-0">
        {mockExperiences.map((exp, index) => (
          <div
            key={exp.id}
            className={`min-h-[50vh] p-12 flex flex-col justify-center ${bgColors[index % bgColors.length]}`}
            data-testid={`experience-${exp.id}`}
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
              <h3 className="text-3xl md:text-4xl font-light text-white" data-testid={`text-title-${exp.id}`}>
                {exp.title}
              </h3>
              <div className="flex items-center gap-2 text-white/70">
                <Calendar className="w-5 h-5" />
                <span className="text-sm" data-testid={`text-period-${exp.id}`}>{exp.period}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 mb-6 text-white/90">
              <Building2 className="w-6 h-6" />
              <span className="text-xl" data-testid={`text-company-${exp.id}`}>
                {exp.company}
              </span>
            </div>

            <ul className="space-y-3">
              {exp.responsibilities.map((resp, idx) => (
                <li
                  key={idx}
                  className="text-white/80 flex items-start gap-3 text-lg"
                  data-testid={`text-responsibility-${exp.id}-${idx}`}
                >
                  <span className="text-white mt-1">•</span>
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
