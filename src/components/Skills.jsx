import React from 'react';
import { FaReact, FaHtml5, FaCss3Alt, FaNodeJs, FaPython, FaGitAlt, FaDocker, FaDatabase } from 'react-icons/fa';
import { SiJavascript, SiTypescript, SiNextdotjs, SiTailwindcss, SiExpress, SiPostgresql, SiMongodb } from 'react-icons/si';

const Skills = () => {
    const skillsData = [
        {
            category: 'Frontend',
            skills: [
                { name: 'React', icon: <FaReact />, level: 90 },
                { name: 'TypeScript', icon: <SiTypescript />, level: 85 },
                { name: 'Next.js', icon: <SiNextdotjs />, level: 80 },
                { name: 'Tailwind CSS', icon: <SiTailwindcss />, level: 88 },
            ]
        },
        {
            category: 'Backend',
            skills: [
                { name: 'Node.js', icon: <FaNodeJs />, level: 85 },
                { name: 'Express', icon: <SiExpress />, level: 82 },
                { name: 'Python', icon: <FaPython />, level: 75 },
                { name: 'PostgreSQL', icon: <SiPostgresql />, level: 80 },
            ]
        },
        {
            category: 'Tools & Database',
            skills: [
                { name: 'Git', icon: <FaGitAlt />, level: 88 },
                { name: 'Docker', icon: <FaDocker />, level: 75 },
                { name: 'MongoDB', icon: <SiMongodb />, level: 82 },
                { name: 'SQL', icon: <FaDatabase />, level: 85 },
            ]
        },
    ];

    return (
        <section id="skills" className="section" style={{ backgroundColor: 'var(--bg-card)' }}>
            <div className="container">
                <h2 className="section-title">Skills & Technologies</h2>
                <div style={styles.grid}>
                    {skillsData.map((category, index) => (
                        <div key={index} style={styles.card}>
                            <h3 style={styles.categoryTitle}>{category.category}</h3>
                            <div style={styles.skillList}>
                                {category.skills.map((skill, idx) => (
                                    <div key={idx} style={styles.skillItem}>
                                        <div style={styles.skillInfo}>
                                            <div style={styles.skillName}>
                                                <span style={styles.icon}>{skill.icon}</span>
                                                {skill.name}
                                            </div>
                                            <span style={styles.percentage}>{skill.level}%</span>
                                        </div>
                                        <div style={styles.progressBarBg}>
                                            <div style={{ ...styles.progressBarFill, width: `${skill.level}%` }}></div>
                                        </div>
                                    </div>
                                ))}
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
        gap: '2rem',
    },
    card: {
        backgroundColor: 'var(--bg-dark)',
        padding: '2rem',
        borderRadius: '16px',
        border: '1px solid var(--text-gray)',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    },
    categoryTitle: {
        fontSize: '1.5rem',
        fontWeight: 'bold',
        color: 'var(--primary)',
        marginBottom: '2rem',
        textAlign: 'center',
        background: 'linear-gradient(to right, var(--primary), var(--secondary))',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
    },
    skillList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
    },
    skillItem: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
    },
    skillInfo: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        color: 'var(--text-light)',
        fontWeight: '500',
    },
    skillName: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.8rem',
    },
    icon: {
        fontSize: '1.2rem',
        color: 'var(--primary)',
        display: 'flex',
    },
    percentage: {
        color: 'var(--secondary)',
        fontWeight: 'bold',
        fontSize: '0.9rem',
    },
    progressBarBg: {
        width: '100%',
        height: '8px',
        backgroundColor: 'rgba(148, 163, 184, 0.2)',
        borderRadius: '4px',
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: 'var(--secondary)',
        borderRadius: '4px',
        transition: 'width 1s ease-in-out',
    }
};

export default Skills;
