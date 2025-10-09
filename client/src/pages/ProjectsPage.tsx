import { ExternalLink, Github, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  demoUrl?: string;
  codeUrl?: string;
}

const mockProjects: Project[] = [
  {
    id: 1,
    title: "AI Learning Platform",
    description: "Interactive learning ecosystem with adaptive AI-powered content delivery and real-time progress tracking.",
    technologies: ["React", "Node.js", "TensorFlow", "MongoDB"],
    demoUrl: "#",
    codeUrl: "#",
  },
  {
    id: 2,
    title: "3D Product Visualizer",
    description: "Immersive 3D product showcase with WebGL rendering and interactive customization features.",
    technologies: ["Three.js", "React", "TypeScript", "WebGL"],
    demoUrl: "#",
    codeUrl: "#",
  },
  {
    id: 3,
    title: "Real-time Collaboration Tool",
    description: "Seamless team collaboration platform with live editing, video conferencing, and project management.",
    technologies: ["WebRTC", "Socket.io", "React", "Express"],
    demoUrl: "#",
    codeUrl: "#",
  },
];

const bgColors = [
  'bg-[#2a2d35]',
  'bg-[#5B9BD5]',
  'bg-[#3D5A80]',
];

export default function ProjectsPage() {
  const handleViewDemo = (projectId: number) => {
    console.log(`View demo for project ${projectId}`);
  };

  const handleViewCode = (projectId: number) => {
    console.log(`View code for project ${projectId}`);
  };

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
        {mockProjects.map((project, index) => (
          <div
            key={project.id}
            className={`min-h-[60vh] p-12 flex flex-col justify-center ${bgColors[index % bgColors.length]}`}
            data-testid={`project-${project.id}`}
          >
            <div className="text-xs text-white/40 mb-4">0{index + 1}</div>
            
            <h3 className="text-4xl md:text-5xl font-light mb-6 text-white">{project.title}</h3>
            <p className="text-white/70 mb-6 text-lg max-w-2xl">{project.description}</p>
            
            <div className="flex flex-wrap gap-3 mb-8">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-white/20 text-white text-sm rounded-md"
                  data-testid={`badge-tech-${tech.toLowerCase()}`}
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              {project.demoUrl && (
                <button
                  onClick={() => handleViewDemo(project.id)}
                  className="flex items-center gap-2 px-6 py-3 bg-white/20 hover:bg-white/30 transition-colors rounded-md text-white"
                  data-testid={`button-demo-${project.id}`}
                >
                  <ExternalLink className="w-4 h-4" />
                  View Demo
                </button>
              )}
              {project.codeUrl && (
                <button
                  onClick={() => handleViewCode(project.id)}
                  className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 transition-colors rounded-md text-white"
                  data-testid={`button-code-${project.id}`}
                >
                  <Github className="w-4 h-4" />
                  View Code
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
