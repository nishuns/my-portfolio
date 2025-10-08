import { Card, CardContent, CardHeader } from "@/components/ui/card";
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
    icon: <Code2 className="w-8 h-8 text-primary" />,
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Three.js", "WebGL"],
  },
  {
    category: "Backend",
    icon: <Database className="w-8 h-8 text-primary" />,
    skills: ["Node.js", "Express", "Python", "Django", "PostgreSQL", "MongoDB"],
  },
  {
    category: "Design",
    icon: <Palette className="w-8 h-8 text-primary" />,
    skills: ["Figma", "UI/UX", "Responsive Design", "Animation", "Prototyping"],
  },
  {
    category: "Tools & DevOps",
    icon: <Wrench className="w-8 h-8 text-primary" />,
    skills: ["Git", "Docker", "AWS", "CI/CD", "Jest", "WebRTC"],
  },
];

export default function Skills() {
  return (
    <section className="py-24 px-8 md:px-16 lg:px-24 bg-card" id="skills">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Skills & Technologies
        </h2>
        <p className="text-lg text-muted-foreground mb-12">
          Tools and technologies I work with
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockSkills.map((skillGroup) => (
            <Card key={skillGroup.category} className="hover-elevate" data-testid={`card-skill-${skillGroup.category.toLowerCase()}`}>
              <CardHeader className="gap-3">
                <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
                  {skillGroup.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  {skillGroup.category}
                </h3>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-sm text-muted-foreground"
                      data-testid={`text-skill-${skill.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
