import React from 'react';
import { Building2, Calendar } from "lucide-react";
import styles from './Experience.module.css';

interface ExperienceItem {
    id: number;
    title: string;
    company: string;
    period: string;
    responsibilities: string[];
}

interface ExperienceProps {
    data: ExperienceItem[];
}

const bgColors = [
    '#D97642', // Orange
    '#4CA1A3', // Cyan
    '#D4A356', // Yellow/Gold
];

export default function Experience({ data }: ExperienceProps) {
    return (
        <div className={styles.container}>
            {data.map((exp, index) => (
                <div
                    key={exp.id}
                    className={styles.card}
                    style={{ backgroundColor: bgColors[index % bgColors.length] }}
                    data-testid={`experience-${exp.id}`}
                >
                    <div className={styles.header}>
                        <h3 className={styles.title} data-testid={`text-title-${exp.id}`}>
                            {exp.title}
                        </h3>
                        <div className={styles.period}>
                            <Calendar className={styles.icon} />
                            <span data-testid={`text-period-${exp.id}`}>{exp.period}</span>
                        </div>
                    </div>

                    <div className={styles.company}>
                        <Building2 className={styles.iconLarge} />
                        <span data-testid={`text-company-${exp.id}`}>
                            {exp.company}
                        </span>
                    </div>

                    <ul className={styles.list}>
                        {exp.responsibilities.map((resp, idx) => (
                            <li
                                key={idx}
                                className={styles.listItem}
                                data-testid={`text-responsibility-${exp.id}-${idx}`}
                            >
                                <span className={styles.bullet}>•</span>
                                <span>{resp}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
}
