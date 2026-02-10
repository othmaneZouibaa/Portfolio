import React from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
    return (
        <section id="contact" className="section" style={{ backgroundColor: 'var(--bg-card)' }}>
            <div className="container">
                <h2 className="section-title">Contact Me</h2>
                <div style={styles.wrapper}>
                    <div style={styles.info}>
                        <h3 style={styles.subtitle}>Get in Touch</h3>
                        <div style={styles.item}>
                            <FaEnvelope style={styles.icon} />
                            <span>email@example.com</span>
                        </div>
                        <div style={styles.item}>
                            <FaPhone style={styles.icon} />
                            <span>+123 456 7890</span>
                        </div>
                        <div style={styles.item}>
                            <FaMapMarkerAlt style={styles.icon} />
                            <span>Casablanca, Morocco</span>
                        </div>
                    </div>
                    <form style={styles.form}>
                        <input type="text" placeholder="Your Name" className="form-input" />
                        <input type="email" placeholder="Your Email" className="form-input" />
                        <textarea placeholder="Your Message" rows="5" className="form-textarea"></textarea>
                        <button type="submit" className="btn btn-primary">Send Message</button>
                    </form>
                </div>
            </div>
        </section>
    );
};

const styles = {
    wrapper: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
    },
    info: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
    },
    subtitle: {
        fontSize: '1.5rem',
        marginBottom: '1rem',
    },
    item: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        fontSize: '1.1rem',
    },
    icon: {
        color: 'var(--primary)',
        fontSize: '1.5rem',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
    },
};

export default Contact;
