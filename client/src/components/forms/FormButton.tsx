import React from 'react';
import styles from './FormButton.module.css';

interface FormButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary';
    isLoading?: boolean;
}

export default function FormButton({
    children,
    variant = 'primary',
    isLoading = false,
    className,
    disabled,
    ...props
}: FormButtonProps) {
    return (
        <button
            className={`${styles.button} ${styles[variant]} ${className || ''}`}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading ? 'Loading...' : children}
        </button>
    );
}
