import React, { useState } from 'react';
import { FaBars, FaTimes, FaSun, FaMoon } from 'react-icons/fa';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [theme, setTheme] = useState('dark');

    React.useEffect(() => {
        const savedTheme = localStorage.getItem('theme') || 'dark';
        setTheme(savedTheme);
        document.documentElement.setAttribute('data-theme', savedTheme);
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
    };

    const toggleMenu = () => setIsOpen(!isOpen);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav style={styles.nav}>
            <div className="container" style={styles.container}>
                <h1 style={styles.logo}>OZ<span style={{ color: 'var(--secondary)' }}>.</span></h1>

                <div style={styles.desktopMenu}>
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} style={styles.link}>{link.name}</a>
                    ))}
                </div>

                <div style={styles.icons}>
                    <div className="theme-toggle" onClick={toggleTheme} title="Toggle Theme">
                        <div className="toggle-thumb">
                            {theme === 'dark' ? <FaMoon /> : <FaSun />}
                        </div>
                    </div>
                    <div style={styles.mobileIcon} onClick={toggleMenu}>
                        {isOpen ? <FaTimes /> : <FaBars />}
                    </div>
                </div>

                {isOpen && (
                    <div style={styles.mobileMenu}>
                        {navLinks.map((link) => (
                            <a key={link.name} href={link.href} style={styles.mobileLink} onClick={toggleMenu}>{link.name}</a>
                        ))}
                    </div>
                )}
            </div>
        </nav>
    );
};

const styles = {
    nav: {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        backgroundColor: 'var(--bg-navbar)',
        backdropFilter: 'blur(10px)',
        padding: '1.5rem 0',
        zIndex: 1000,
        transition: 'background-color 0.3s ease',
    },
    container: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    logo: {
        fontSize: '2rem',
        fontWeight: 'bold',
        color: 'var(--primary)',
        width: '100px', // Fixed width to help centering
    },
    desktopMenu: {
        display: 'flex',
        gap: '2.5rem',
        '@media (max-width: 768px)': {
            display: 'none',
        },
    },
    link: {
        fontSize: '1.1rem',
        fontWeight: '500',
        color: 'var(--text-light)',
        transition: 'color 0.3s ease',
    },
    icons: {
        display: 'flex',
        alignItems: 'center',
        gap: '1.5rem',
        width: '100px', // Fixed width to balance logo
        justifyContent: 'flex-end',
    },
    themeIcon: {
        fontSize: '1.5rem',
        cursor: 'pointer',
        color: 'var(--text-light)',
        display: 'flex',
        alignItems: 'center',
        transition: 'transform 0.3s ease',
    },
    mobileIcon: {
        display: 'none',
        cursor: 'pointer',
        fontSize: '1.5rem',
    },
    mobileMenu: {
        position: 'absolute',
        top: '100%',
        left: 0,
        width: '100%',
        backgroundColor: 'var(--bg-dark)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '2rem 0',
        gap: '1.5rem',
        borderBottom: '1px solid #334155',
    },
    mobileLink: {
        fontSize: '1.2rem',
    }
};

export default Navbar;
