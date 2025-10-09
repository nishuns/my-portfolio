import { Code2, Database, Palette, Wrench, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

interface Skill {
  category: string;
  icon: React.ReactNode;
  skills: string[];
}

const mockSkills: Skill[] = [
  {
    category: "Frontend",
    icon: <Code2 className="w-10 h-10" />,
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Three.js", "WebGL"],
  },
  {
    category: "Backend",
    icon: <Database className="w-10 h-10" />,
    skills: ["Node.js", "Express", "Python", "Django", "PostgreSQL", "MongoDB"],
  },
  {
    category: "Design",
    icon: <Palette className="w-10 h-10" />,
    skills: ["Figma", "UI/UX", "Responsive Design", "Animation", "Prototyping"],
  },
  {
    category: "Tools & DevOps",
    icon: <Wrench className="w-10 h-10" />,
    skills: ["Git", "Docker", "AWS", "CI/CD", "Jest", "WebRTC"],
  },
];

const bgColors = [
  'bg-[#7B68AB]',
  'bg-[#2E7D8F]',
  'bg-[#C74E84]',
  'bg-[#4A9B6E]',
];

export default function SkillsPage() {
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
        {mockSkills.map((skillGroup, index) => (
          <div
            key={skillGroup.category}
            className={`min-h-[50vh] p-12 flex flex-col justify-center ${bgColors[index % bgColors.length]}`}
            data-testid={`skill-${skillGroup.category.toLowerCase()}`}
          >
            <div className="flex items-center gap-4 mb-6 text-white/90">
              {skillGroup.icon}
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
    </div>
  );
}
