import React from 'react';
import { Phone, Mail, MapPin } from "lucide-react";
import styles from './About.module.css';

interface AboutProps {
    portfolioConfig: any;
    title: string;
}

export default function About({ portfolioConfig, title }: AboutProps) {
    return (
        <div className={styles.container}>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.subtitle}>{portfolioConfig.personal.title}</p>

            <p className={styles.bio}>
                {portfolioConfig.personal.detailedBio}
            </p>

            <h2 className={styles.sectionTitle}>Contact Information</h2>
            <div className={styles.contactInfo}>
                <div className={styles.contactItem}>
                    <Phone className={styles.icon} />
                    <span className={styles.contactText}>{portfolioConfig.personal.phone}</span>
                </div>
                <div className={styles.contactItem}>
                    <Mail className={styles.icon} />
                    <span className={styles.contactText}>{portfolioConfig.personal.email}</span>
                </div>
                <div className={styles.contactItem}>
                    <MapPin className={styles.icon} />
                    <span className={styles.contactText}>{portfolioConfig.personal.location}</span>
                </div>
            </div>

            <h2 className={styles.sectionTitle}>Professional Focus</h2>
            <p className={styles.focusText}>
                {portfolioConfig.personal.professionalFocus}
            </p>
        </div>
    );
}
