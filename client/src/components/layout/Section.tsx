import React from 'react';
import styles from './Section.module.css';

interface SectionProps {
    id: string;
    title: string;
    bg: string;
    image: string;
    scrollY: number;
    index: number;
    onClick: () => void;
}

export default function Section({ id, title, bg, image, scrollY, index, onClick }: SectionProps) {
    const sectionOffset = index * window.innerHeight;
    const parallaxOffset = (scrollY - sectionOffset) * -0.2;

    return (
        <div
            id={`section-${id}`}
            onClick={onClick}
            className={`${styles.section} ${bg}`}
            data-testid={`section-${id}`}
        >
            <div
                className={styles.backgroundImage}
                style={{
                    transform: `translateY(${parallaxOffset}px)`,
                }}
            >
                <video
                    src={image}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-black/30" />
            </div>

            <div className={styles.content}>
                <h2 className={styles.title}>
                    {title}
                </h2>
            </div>
            <div className={`${styles.overlay} ${bg}`}></div>
        </div>
    );
}
