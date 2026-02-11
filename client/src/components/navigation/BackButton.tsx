import React from 'react';
import { ArrowLeft } from 'lucide-react';
import styles from './BackButton.module.css';

interface BackButtonProps {
    onClick: () => void;
    label?: string;
}

export default function BackButton({ onClick, label = 'Back to Home' }: BackButtonProps) {
    return (
        <button onClick={onClick} className={styles.button}>
            <ArrowLeft className={styles.icon} />
            <span>{label}</span>
        </button>
    );
}
