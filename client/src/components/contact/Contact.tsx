import React, { useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import styles from './Contact.module.css';

export default function Contact() {
    const { toast } = useToast();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
        toast({
            title: "Message sent!",
            description: "Thank you for your message. I'll get back to you soon.",
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSocialClick = (platform: string) => {
        console.log(`${platform} clicked`);
    };

    return (
        <div className={styles.container}>
            {/* Contact Info Section */}
            <div className={styles.section} style={{ backgroundColor: '#4B5D7B' }}>
                <h3 className={styles.title}>Contact Information</h3>
                <div className={styles.infoStack}>
                    <div className={styles.infoItem}>
                        <Mail className={styles.icon} />
                        <span className={styles.infoText} data-testid="text-email">
                            hello@portfolio.dev
                        </span>
                    </div>
                    <div className={styles.infoItem}>
                        <Phone className={styles.icon} />
                        <span className={styles.infoText} data-testid="text-phone">
                            +1 (555) 123-4567
                        </span>
                    </div>
                    <div className={styles.infoItem}>
                        <MapPin className={styles.icon} />
                        <span className={styles.infoText} data-testid="text-location">
                            San Francisco, CA
                        </span>
                    </div>
                </div>
            </div>

            {/* Social Media Section */}
            <div className={styles.section} style={{ backgroundColor: '#2D8B8B' }}>
                <h3 className={styles.title}>Follow Me</h3>
                <div className={styles.socialButtons}>
                    <button
                        onClick={() => handleSocialClick("GitHub")}
                        className={styles.socialButton}
                        data-testid="button-social-github"
                        aria-label="GitHub"
                    >
                        <Github className={styles.iconLarge} />
                    </button>
                    <button
                        onClick={() => handleSocialClick("LinkedIn")}
                        className={styles.socialButton}
                        data-testid="button-social-linkedin"
                        aria-label="LinkedIn"
                    >
                        <Linkedin className={styles.iconLarge} />
                    </button>
                    <button
                        onClick={() => handleSocialClick("Twitter")}
                        className={styles.socialButton}
                        data-testid="button-social-twitter"
                        aria-label="Twitter"
                    >
                        <Twitter className={styles.iconLarge} />
                    </button>
                </div>
            </div>

            {/* Contact Form Section */}
            <div className={styles.section} style={{ backgroundColor: '#A45A7B', minHeight: '60vh' }}>
                <h3 className={styles.title}>Get In Touch</h3>
                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.grid}>
                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className={styles.input}
                            data-testid="input-name"
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className={styles.input}
                            data-testid="input-email"
                        />
                    </div>

                    <input
                        type="text"
                        name="subject"
                        placeholder="Subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className={styles.input}
                        data-testid="input-subject"
                    />

                    <textarea
                        name="message"
                        placeholder="Your Message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={6}
                        required
                        className={`${styles.input} ${styles.textarea}`}
                        data-testid="textarea-message"
                    />

                    <button
                        type="submit"
                        className={styles.submitButton}
                        data-testid="button-send-message"
                    >
                        Send Message
                    </button>
                </form>
            </div>
        </div>
    );
}
