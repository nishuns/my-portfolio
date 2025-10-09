import { Building2, Calendar } from "lucide-react";

interface Experience {
  id: number;
  title: string;
  company: string;
  period: string;
  responsibilities: string[];
}

interface ExperienceProps {
  data: Experience[];
}

const bgColors = [
  'bg-[#D97642]', // Orange
  'bg-[#4CA1A3]', // Cyan
  'bg-[#D4A356]', // Yellow/Gold
];

export default function Experience({ data }: ExperienceProps) {
  return (
    <div className="space-y-0">
      {data.map((exp, index) => (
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
  );
}
