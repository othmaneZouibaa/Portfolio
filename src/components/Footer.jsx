import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaHeart } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer style={styles.footer}>
            <div className="container">
                <div style={styles.topSection}>
                    {/* Brand Column */}
                    <div style={styles.column}>
                        <h2 style={styles.brand}>Othmane Zouibaa</h2>
                        <p style={styles.description}>
                            Full-Stack Developer crafting beautiful web experiences with modern technologies.
                        </p>
                        <div style={styles.socials}>
                            <a href="#" style={styles.socialIcon}><FaGithub /></a>
                            <a href="#" style={styles.socialIcon}><FaLinkedin /></a>
                            <a href="#" style={styles.socialIcon}><FaTwitter /></a>
                            <a href="#" style={styles.socialIcon}><FaEnvelope /></a>
                        </div>
                    </div>

                    {/* Quick Links Column */}
                    <div style={styles.column}>
                        <h3 style={styles.heading}>Quick Links</h3>
                        <ul style={styles.linkList}>
                            <li><a href="#home" style={styles.link}>Home</a></li>
                            <li><a href="#about" style={styles.link}>About</a></li>
                            <li><a href="#skills" style={styles.link}>Skills</a></li>
                            <li><a href="#projects" style={styles.link}>Projects</a></li>
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div style={styles.column}>
                        <h3 style={styles.heading}>Contact</h3>
                        <ul style={styles.contactList}>
                            <li style={styles.contactItem}>othmane@example.com</li>
                            <li style={styles.contactItem}>+1 (234) 567-890</li>
                            <li style={styles.contactItem}>Casablanca, Morocco</li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div style={styles.bottomBar}>
                    <p style={styles.copyright}>&copy; 2026 Othmane Zouibaa. All rights reserved.</p>
                    <div style={styles.madeWith}>
                        Made with <FaHeart style={{ color: 'red', margin: '0 5px' }} />
                        <span style={styles.badge}>React</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const styles = {
    footer: {
        backgroundColor: 'var(--bg-dark)',
        padding: '4rem 0 2rem',
        borderTop: '1px solid var(--text-gray)',
        marginTop: 'auto',
    },
    topSection: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '3rem',
        marginBottom: '3rem',
    },
    column: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
    },
    brand: {
        fontSize: '1.5rem',
        fontWeight: 'bold',
        color: 'var(--primary)', // Cyan/Green match
        marginBottom: '0.5rem',
    },
    description: {
        color: 'var(--text-gray)',
        lineHeight: '1.6',
        maxWidth: '300px',
    },
    socials: {
        display: 'flex',
        gap: '1rem',
        marginTop: '0.5rem',
    },
    socialIcon: {
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        backgroundColor: 'rgba(255, 255, 255, 0.1)', // Dark circle bg
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--text-light)',
        transition: 'all 0.3s ease',
        fontSize: '1.2rem',
    },
    heading: {
        fontSize: '1.2rem',
        fontWeight: 'bold',
        color: 'var(--text-light)',
        marginBottom: '0.5rem',
    },
    linkList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.8rem',
    },
    link: {
        color: 'var(--text-gray)',
        transition: 'color 0.3s ease',
        cursor: 'pointer',
    },
    contactList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.8rem',
        color: 'var(--text-gray)',
    },
    contactItem: {
        color: 'var(--text-gray)',
    },
    bottomBar: {
        borderTop: '1px solid rgba(148, 163, 184, 0.2)',
        paddingTop: '2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
    },
    copyright: {
        color: 'var(--text-gray)',
        fontSize: '0.9rem',
    },
    madeWith: {
        display: 'flex',
        alignItems: 'center',
        color: 'var(--text-light)',
        fontSize: '0.9rem',
    },
    badge: {
        backgroundColor: 'var(--text-light)',
        color: 'var(--bg-dark)',
        padding: '0.2rem 0.6rem',
        borderRadius: '4px',
        fontWeight: 'bold',
        marginLeft: '0.5rem',
        fontSize: '0.8rem',
    }
};

export default Footer;
