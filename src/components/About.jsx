import React from 'react';
import { FaCode, FaLaptopCode, FaRocket } from 'react-icons/fa';

const About = () => {
    return (
        <section id="about" className="section">
            <div className="container">
                <h2 className="section-title">About Me</h2>
                <div style={styles.content}>
                    <p style={styles.text}>
                        I am a passionate Full-Stack Web Developer with a strong foundation in both frontend and
                        backend technologies. I love transforming complex problems into simple, elegant solutions
                        through clean code and thoughtful design.
                    </p>
                    <p style={styles.text}>
                        With experience in modern web technologies, I specialize in building responsive, user-friendly
                        applications that deliver exceptional user experiences. I'm constantly learning and staying up-
                        to-date with the latest industry trends and best practices.
                    </p>
                    <p style={styles.text}>
                        When I'm not coding, you can find me exploring new technologies, contributing to open-source
                        projects, or sharing my knowledge with the developer community.
                    </p>
                </div>

                <div style={styles.grid}>
                    <div style={styles.card}>
                        <FaCode style={styles.icon} />
                        <h3 style={styles.cardTitle}>Clean Code</h3>
                        <p style={styles.cardText}>
                            Writing maintainable, scalable, and efficient code that follows best practices.
                        </p>
                    </div>
                    <div style={styles.card}>
                        <FaLaptopCode style={styles.icon} />
                        <h3 style={styles.cardTitle}>Responsive Design</h3>
                        <p style={styles.cardText}>
                            Creating beautiful interfaces that work seamlessly across all devices.
                        </p>
                    </div>
                    <div style={styles.card}>
                        <FaRocket style={styles.icon} />
                        <h3 style={styles.cardTitle}>Performance</h3>
                        <p style={styles.cardText}>
                            Optimizing applications for speed and delivering outstanding user experiences.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

const styles = {
    content: {
        maxWidth: '800px',
        margin: '0 auto 4rem',
        textAlign: 'center',
    },
    text: {
        fontSize: '1.1rem',
        color: 'var(--text-gray)',
        marginBottom: '1rem',
        lineHeight: '1.8',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
    },
    card: {
        backgroundColor: 'var(--bg-card)',
        padding: '2rem',
        borderRadius: '16px',
        textAlign: 'center',
        border: '1px solid var(--text-gray)',
        transition: 'transform 0.3s ease',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
    },
    icon: {
        fontSize: '3rem',
        color: 'var(--primary)',
        marginBottom: '0.5rem',
    },
    cardTitle: {
        fontSize: '1.5rem',
        fontWeight: 'bold',
        color: 'var(--text-light)',
    },
    cardText: {
        color: 'var(--text-gray)',
        lineHeight: '1.6',
    }
};

export default About;
