import React from 'react';
import styles from './FormContainer.module.css';

interface FormContainerProps {
    children: React.ReactNode;
    className?: string;
}

export default function FormContainer({ children, className }: FormContainerProps) {
    return (
        <div className={`${styles.container} ${className || ''}`}>
            {children}
        </div>
    );
}
