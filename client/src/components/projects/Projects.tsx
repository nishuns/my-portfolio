import React from 'react';
import { ExternalLink, Github } from "lucide-react";
import styles from './Projects.module.css';

interface Project {
    id: number;
    title: string;
    description: string;
    technologies: string[];
    demoUrl?: string;
    codeUrl?: string;
}

interface ProjectsProps {
    data: Project[];
}

const bgColors = [
    '#2a2d35', // Dark gray
    '#5B9BD5', // Blue
    '#3D5A80', // Navy
];

export default function Projects({ data }: ProjectsProps) {
    const handleViewDemo = (projectId: number) => {
        console.log(`View demo for project ${projectId}`);
    };

    const handleViewCode = (projectId: number) => {
        console.log(`View code for project ${projectId}`);
    };

    return (
        <div className={styles.container}>
            {data.map((project, index) => (
                <div
                    key={project.id}
                    className={styles.card}
                    style={{ backgroundColor: bgColors[index % bgColors.length] }}
                    data-testid={`project-${project.id}`}
                >
                    <div className={styles.number}>0{index + 1}</div>

                    <h3 className={styles.title}>{project.title}</h3>
                    <p className={styles.description}>{project.description}</p>

                    <div className={styles.techStack}>
                        {project.technologies.map((tech) => (
                            <span
                                key={tech}
                                className={styles.techBadge}
                                data-testid={`badge-tech-${tech.toLowerCase()}`}
                            >
                                {tech}
                            </span>
                        ))}
                    </div>

                    <div className={styles.actions}>
                        {project.demoUrl && (
                            <button
                                onClick={() => handleViewDemo(project.id)}
                                className={styles.button}
                                data-testid={`button-demo-${project.id}`}
                            >
                                <ExternalLink className={styles.icon} />
                                View Demo
                            </button>
                        )}
                        {project.codeUrl && (
                            <button
                                onClick={() => handleViewCode(project.id)}
                                className={`${styles.button} ${styles.buttonSecondary}`}
                                data-testid={`button-code-${project.id}`}
                            >
                                <Github className={styles.icon} />
                                View Code
                            </button>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}
