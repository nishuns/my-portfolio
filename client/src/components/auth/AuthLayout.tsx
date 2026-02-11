import React from 'react';
import MouseTrail from '@/components/MouseTrail';
import styles from './AuthLayout.module.css';

interface AuthLayoutProps {
    children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
    return (
        <>
            <MouseTrail />
            <div className={styles.container}>
                {children}
            </div>
        </>
    );
}
