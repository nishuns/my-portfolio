import React from 'react';
import { Github, Linkedin, Mail, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import FontSwitcher from "@/components/FontSwitcher";
import styles from './Hero.module.css';

interface HeroProps {
    portfolioConfig: any; // Type this properly if possible, but 'any' is safe for now given the context
}

export default function Hero({ portfolioConfig }: HeroProps) {
    const handleResumeClick = () => {
        console.log("View Resume clicked");
    };

    return (
        <div className={styles.container}>
            <video
                src=""
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-10 grayscale"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-transparent z-10" />

            <div className={`${styles.content} relative z-20`}>
                <h1 className={styles.tagline}>
                    {portfolioConfig.personal.tagline.split('. ').map((line: string, i: number) => (
                        <span key={i}>
                            {line}.
                            {i < portfolioConfig.personal.tagline.split('. ').length - 1 && <br />}
                        </span>
                    ))}
                </h1>

                <p className={styles.bio}>
                    {portfolioConfig.personal.bio}
                </p>

                <div className={styles.socialLinks}>
                    <a
                        href={portfolioConfig.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.socialIcon}
                        aria-label="GitHub"
                    >
                        <Github className="w-5 h-5" />
                    </a>
                    <a
                        href={portfolioConfig.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.socialIcon}
                        aria-label="LinkedIn"
                    >
                        <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                        href={portfolioConfig.social.email}
                        className={styles.socialIcon}
                        aria-label="Email"
                    >
                        <Mail className="w-5 h-5" />
                    </a>
                    <a
                        href={portfolioConfig.social.portfolio}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.socialIcon}
                        aria-label="Portfolio"
                    >
                        <Globe className="w-5 h-5" />
                    </a>
                </div>

                <Button
                    variant="outline"
                    onClick={handleResumeClick}
                    className="shadow-lg"
                >
                    View Resume
                </Button>
            </div>

            <div className={styles.fontSwitcher}>
                <FontSwitcher />
            </div>
        </div>
    );
}
