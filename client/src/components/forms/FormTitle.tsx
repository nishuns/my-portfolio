import React from 'react';
import styles from './FormTitle.module.css';

interface FormTitleProps {
    title: string;
    subtitle?: string;
}

export default function FormTitle({ title, subtitle }: FormTitleProps) {
    return (
        <div className={styles.container}>
            <h1 className={styles.title}>{title}</h1>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
    );
}
