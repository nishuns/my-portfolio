import React from 'react';
import { Code2 } from "lucide-react";
import * as LucideIcons from "lucide-react";
import styles from './Skills.module.css';

interface SkillGroup {
    category: string;
    icon: string;
    skills: string[];
}

interface SkillsProps {
    data: SkillGroup[];
}

const bgColors = [
    '#7B68AB', // Purple
    '#2E7D8F', // Teal
    '#C74E84', // Pink
    '#4A9B6E', // Green
];

const getIcon = (iconName: string) => {
    const Icon = (LucideIcons as any)[iconName];
    return Icon ? <Icon className={styles.icon} /> : <Code2 className={styles.icon} />;
};

export default function Skills({ data }: SkillsProps) {
    return (
        <div className={styles.container}>
            {data.map((skillGroup, index) => (
                <div
                    key={skillGroup.category}
                    className={styles.card}
                    style={{ backgroundColor: bgColors[index % bgColors.length] }}
                    data-testid={`skill-${skillGroup.category.toLowerCase()}`}
                >
                    <div className={styles.header}>
                        {getIcon(skillGroup.icon)}
                        <h3 className={styles.title}>{skillGroup.category}</h3>
                    </div>

                    <div className={styles.grid}>
                        {skillGroup.skills.map((skill) => (
                            <span
                                key={skill}
                                className={styles.skillItem}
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
