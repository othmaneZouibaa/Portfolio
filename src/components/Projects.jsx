import React from 'react';

const Projects = () => {
    const projects = [
        {
            title: 'E-Commerce Platform',
            description: 'A full-featured e-commerce platform with shopping cart, payment integration, and admin dashboard.',
            image: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
            tags: ['React', 'Node.js', 'MongoDB', 'Stripe']
        },
        {
            title: 'Task Management App',
            description: 'Collaborative task management application with real-time updates and team collaboration features.',
            image: 'https://images.unsplash.com/photo-1540350394557-8d14678e7f91?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
            tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind']
        },
        {
            title: 'Social Media Dashboard',
            description: 'Analytics dashboard for managing multiple social media accounts with insights and scheduling.',
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
            tags: ['React', 'Express', 'Chart.js', 'Firebase']
        },
        {
            title: 'Weather Forecast App',
            description: 'Real-time weather application with location-based forecasts and interactive weather maps.',
            image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
            tags: ['React', 'OpenWeather API', 'Leaflet', 'CSS3']
        },
        {
            title: 'Portfolio CMS',
            description: 'Content management system for portfolio websites with drag-and-drop builder and templates.',
            image: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
            tags: ['Vue.js', 'Node.js', 'MongoDB', 'AWS S3']
        },
        {
            title: 'Fitness Tracker',
            description: 'Mobile-responsive fitness tracking app with workout plans, progress monitoring, and nutrition tips.',
            image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
            tags: ['React Native', 'Firebase', 'Redux', 'Chart.js']
        },
    ];

    return (
        <section id="projects" className="section">
            <div className="container">
                <h2 className="section-title">Featured Projects</h2>
                <div style={styles.grid}>
                    {projects.map((project, index) => (
                        <div key={index} style={styles.card} className="card-hover">
                            <div style={styles.imageContainer}>
                                <img src={project.image} alt={project.title} style={styles.image} />
                            </div>
                            <div style={styles.info}>
                                <h3 style={styles.title}>{project.title}</h3>
                                <p style={styles.description}>{project.description}</p>
                                <div style={styles.tags}>
                                    {project.tags.map((tag, tagIndex) => (
                                        <span key={tagIndex} style={styles.tag}>{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const styles = {
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '2.5rem',
    },
    card: {
        backgroundColor: 'var(--bg-card)',
        borderRadius: '16px',
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 20px rgba(0,0,0,0.2)', // Stronger shadow
        border: '1px solid var(--text-gray)', // Subtle border
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
    },
    imageContainer: {
        height: '220px',
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transition: 'transform 0.5s ease',
    },
    info: {
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
    },
    title: {
        fontSize: '1.5rem',
        marginBottom: '0.75rem',
        color: 'var(--text-light)', // Make title text-light for better visibility
        fontWeight: 'bold',
    },
    description: {
        marginBottom: '1.5rem',
        fontSize: '1rem',
        color: 'var(--text-gray)',
        lineHeight: '1.6',
        flex: 1, // Pushes tags to bottom
    },
    tags: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.5rem',
    },
    tag: {
        padding: '0.4rem 1rem',
        borderRadius: '50px',
        border: '1px solid var(--primary)',
        color: 'var(--primary)',
        fontSize: '0.85rem',
        fontWeight: '500',
        backgroundColor: 'rgba(6, 182, 212, 0.05)', // Subtle tint
    }
};

export default Projects;
