import { TypeAnimation } from 'react-type-animation';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Hero = () => {
    return (
        <section id="home" className="section" style={styles.hero}>
            <div className="container" style={styles.container}>
                <div style={styles.content}>
                    <h3 style={styles.subtitle}>Hi, I'm</h3>
                    <h1 style={styles.title} className="text-gradient">Othmane Zouibaa</h1>
                    <h2 style={styles.role}>
                        <TypeAnimation
                            sequence={[
                                'Problem Solver',
                                2000,
                                'Frontend Developer',
                                2000,
                                'Web Archaeologist',
                                2000
                            ]}
                            wrapper="span"
                            speed={50}
                            repeat={Infinity}
                            style={{ color: 'var(--secondary)', borderRight: '2px solid var(--secondary)' }}
                        />
                    </h2>
                    <p style={styles.description}>
                        I craft beautiful, responsive web applications with modern technologies.
                        Passionate about creating seamless user experiences and writing clean, maintainable code.
                    </p>
                    <div style={styles.buttons}>
                        <a href="#contact" className="btn btn-primary">Get In Touch</a>
                        <a href="#projects" className="btn btn-outline">View Projects</a>
                    </div>
                    <div style={styles.socials}>
                        <a href="#" style={styles.socialIcon}><FaGithub /></a>
                        <a href="#" style={styles.socialIcon}><FaLinkedin /></a>
                        <a href="#" style={styles.socialIcon}><FaEnvelope /></a>
                    </div>
                </div>
                <div style={styles.graphic}>
                    <div className="gradient-ring"></div>
                </div>
            </div>
        </section>
    );
};

const styles = {
    hero: {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '80px',
    },
    container: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
    },
    content: {
        flex: 1,
        maxWidth: '600px',
    },
    subtitle: {
        fontSize: '1.5rem',
        color: '#fff',
        marginBottom: '0.5rem',
        fontWeight: '400',
    },
    title: {
        fontSize: '4rem',
        marginBottom: '0.5rem',
        lineHeight: '1.1',
    },
    role: {
        fontSize: '2rem',
        marginBottom: '1.5rem',
        fontWeight: '400',
        height: '3rem', // Fixed height to prevent layout shift
    },
    description: {
        marginBottom: '2.5rem',
        fontSize: '1.1rem',
        color: 'var(--text-gray)',
        maxWidth: '500px',
        lineHeight: '1.8',
    },
    buttons: {
        display: 'flex',
        gap: '1.5rem',
        marginBottom: '3rem',
    },
    socials: {
        display: 'flex',
        gap: '1rem',
    },
    socialIcon: {
        width: '45px',
        height: '45px',
        borderRadius: '50%',
        backgroundColor: '#1e293b',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.2rem',
        color: 'var(--text-light)',
        transition: 'all 0.3s ease',
        border: '1px solid #334155',
    },
    graphic: {
        flex: 1,
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
    }
};

export default Hero;
