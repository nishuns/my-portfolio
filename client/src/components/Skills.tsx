import { Code2, Database, Palette, Wrench } from "lucide-react";
import * as LucideIcons from "lucide-react";

interface SkillGroup {
  category: string;
  icon: string;
  skills: string[];
}

interface SkillsProps {
  data: SkillGroup[];
}

const bgColors = [
  'bg-[#7B68AB]', // Purple
  'bg-[#2E7D8F]', // Teal
  'bg-[#C74E84]', // Pink
  'bg-[#4A9B6E]', // Green
];

const getIcon = (iconName: string) => {
  const Icon = (LucideIcons as any)[iconName];
  return Icon ? <Icon className="w-10 h-10" /> : <Code2 className="w-10 h-10" />;
};

export default function Skills({ data }: SkillsProps) {
  return (
    <div className="space-y-0">
      {data.map((skillGroup, index) => (
        <div
          key={skillGroup.category}
          className={`min-h-[50vh] p-12 flex flex-col justify-center ${bgColors[index % bgColors.length]}`}
          data-testid={`skill-${skillGroup.category.toLowerCase()}`}
        >
          <div className="flex items-center gap-4 mb-6 text-white/90">
            {getIcon(skillGroup.icon)}
            <h3 className="text-3xl md:text-4xl font-light">{skillGroup.category}</h3>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {skillGroup.skills.map((skill) => (
              <span
                key={skill}
                className="text-white/80 text-lg"
                data-testid={`text-skill-${skill.toLowerCase().replace(/\s+/g, '-')}`}
              >
                • {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
