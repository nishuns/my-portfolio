import { ExternalLink, Github } from "lucide-react";

interface Project {
  id: number;
  title: string;
  description: string;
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

export default function Projects() {
  const handleViewDemo = (projectId: number) => {
    console.log(`View demo for project ${projectId}`);
  };

  const handleViewCode = (projectId: number) => {
    console.log(`View code for project ${projectId}`);
  };

  return (
    <div className="space-y-8">
      <h2 className="text-4xl font-light mb-8">Projects</h2>
      
      {mockProjects.map((project, index) => (
        <div
          key={project.id}
          className={`p-8 ${
            index % 3 === 0 
              ? 'bg-white/5' 
              : index % 3 === 1 
              ? 'bg-white/10' 
              : 'bg-white/15'
          }`}
          data-testid={`project-${project.id}`}
        >
          <h3 className="text-2xl font-semibold mb-3">{project.title}</h3>
          <p className="text-white/70 mb-4">{project.description}</p>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-white/20 text-white/90 text-sm rounded-md"
                data-testid={`badge-tech-${tech.toLowerCase()}`}
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex gap-3">
            {project.demoUrl && (
              <button
                onClick={() => handleViewDemo(project.id)}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 transition-colors rounded-md"
                data-testid={`button-demo-${project.id}`}
              >
                <ExternalLink className="w-4 h-4" />
                View Demo
              </button>
            )}
            {project.codeUrl && (
              <button
                onClick={() => handleViewCode(project.id)}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 transition-colors rounded-md"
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
  );
}
