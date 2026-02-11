import React, { forwardRef } from 'react';
import styles from './FormInput.module.css';

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
    ({ label, error, className, ...props }, ref) => {
        return (
            <div className={styles.wrapper}>
                {label && (
                    <label htmlFor={props.id} className={styles.label}>
                        {label}
                    </label>
                )}
                <input
                    ref={ref}
                    className={`${styles.input} ${error ? styles.error : ''} ${className || ''}`}
                    {...props}
                />
                {error && <p className={styles.errorMessage}>{error}</p>}
            </div>
        );
    }
);

FormInput.displayName = 'FormInput';

export default FormInput;
