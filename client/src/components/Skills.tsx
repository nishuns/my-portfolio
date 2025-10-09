import { Code2, Database, Palette, Wrench } from "lucide-react";

interface Skill {
  category: string;
  icon: React.ReactNode;
  skills: string[];
}

// TODO: Remove mock data
const mockSkills: Skill[] = [
  {
    category: "Frontend",
    icon: <Code2 className="w-8 h-8" />,
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Three.js", "WebGL"],
  },
  {
    category: "Backend",
    icon: <Database className="w-8 h-8" />,
    skills: ["Node.js", "Express", "Python", "Django", "PostgreSQL", "MongoDB"],
  },
  {
    category: "Design",
    icon: <Palette className="w-8 h-8" />,
    skills: ["Figma", "UI/UX", "Responsive Design", "Animation", "Prototyping"],
  },
  {
    category: "Tools & DevOps",
    icon: <Wrench className="w-8 h-8" />,
    skills: ["Git", "Docker", "AWS", "CI/CD", "Jest", "WebRTC"],
  },
];

export default function Skills() {
  return (
    <div className="space-y-8">
      <h2 className="text-4xl font-light mb-8">Skills</h2>
      
      {mockSkills.map((skillGroup, index) => (
        <div
          key={skillGroup.category}
          className={`p-8 ${
            index % 4 === 0 
              ? 'bg-blue-500/10' 
              : index % 4 === 1 
              ? 'bg-purple-500/10' 
              : index % 4 === 2 
              ? 'bg-pink-500/10' 
              : 'bg-green-500/10'
          }`}
          data-testid={`skill-${skillGroup.category.toLowerCase()}`}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="text-white/80">
              {skillGroup.icon}
            </div>
            <h3 className="text-2xl font-semibold">{skillGroup.category}</h3>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {skillGroup.skills.map((skill) => (
              <span
                key={skill}
                className="text-white/70"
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
