import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  demoUrl?: string;
  codeUrl?: string;
}

// TODO: Remove mock data
const mockProjects: Project[] = [
  {
    id: 1,
    title: "AI Learning Platform",
    description: "Interactive learning ecosystem with adaptive AI-powered content delivery and real-time progress tracking.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop",
    technologies: ["React", "Node.js", "TensorFlow", "MongoDB"],
    demoUrl: "#",
    codeUrl: "#",
  },
  {
    id: 2,
    title: "3D Product Visualizer",
    description: "Immersive 3D product showcase with WebGL rendering and interactive customization features.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop",
    technologies: ["Three.js", "React", "TypeScript", "WebGL"],
    demoUrl: "#",
    codeUrl: "#",
  },
  {
    id: 3,
    title: "Real-time Collaboration Tool",
    description: "Seamless team collaboration platform with live editing, video conferencing, and project management.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
    technologies: ["WebRTC", "Socket.io", "React", "Express"],
    demoUrl: "#",
    codeUrl: "#",
  },
  {
    id: 4,
    title: "E-commerce Analytics Dashboard",
    description: "Comprehensive analytics platform with real-time data visualization and predictive insights.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    technologies: ["React", "D3.js", "Python", "PostgreSQL"],
    demoUrl: "#",
    codeUrl: "#",
  },
];

export default function Projects() {
  const handleViewDemo = (projectId: number) => {
    console.log(`View demo for project ${projectId}`);
    // TODO: Navigate to demo URL
  };

  const handleViewCode = (projectId: number) => {
    console.log(`View code for project ${projectId}`);
    // TODO: Navigate to code repository
  };

  return (
    <section className="py-24 px-8 md:px-16 lg:px-24 bg-background" id="projects">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Featured Projects
        </h2>
        <p className="text-lg text-muted-foreground mb-12">
          Showcasing my recent work and technical expertise
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {mockProjects.map((project) => (
            <Card key={project.id} className="overflow-hidden hover-elevate" data-testid={`card-project-${project.id}`}>
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <CardHeader className="gap-2">
                <h3 className="text-2xl font-semibold text-foreground">
                  {project.title}
                </h3>
                <p className="text-muted-foreground">
                  {project.description}
                </p>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" data-testid={`badge-tech-${tech.toLowerCase()}`}>
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="gap-3 flex-wrap">
                {project.demoUrl && (
                  <Button
                    variant="default"
                    onClick={() => handleViewDemo(project.id)}
                    data-testid={`button-demo-${project.id}`}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Demo
                  </Button>
                )}
                {project.codeUrl && (
                  <Button
                    variant="outline"
                    onClick={() => handleViewCode(project.id)}
                    data-testid={`button-code-${project.id}`}
                  >
                    <Github className="w-4 h-4 mr-2" />
                    View Code
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
