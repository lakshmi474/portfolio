
const Hero = () => {
    return (
        <section id="home" className="hero-section" style={{
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            paddingTop: '60px' // Offset for fixed navbar
        }}>
            <div className="container">
                <h2 style={{
                    fontSize: '1.2rem',
                    color: 'var(--primary-color)',
                    marginBottom: '1rem',
                    fontWeight: 600,
                    letterSpacing: '2px',
                    textTransform: 'uppercase'
                }}>
                    Hello, It's Me
                </h2>
                <h1 style={{
                    fontSize: 'clamp(3rem, 5vw, 5rem)',
                    fontFamily: 'var(--font-heading)',
                    marginBottom: '1rem',
                    lineHeight: 1.1
                }}>
                    LAKSHMI I L
                </h1>
                <h3 style={{
                    fontSize: '1.5rem',
                    color: 'var(--text-secondary)',
                    marginBottom: '2rem'
                }}>
                    B.Tech Information Technology
                </h3>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '3rem' }}>
                    <a href="#projects" style={{
                        padding: '0.8rem 2rem',
                        backgroundColor: 'var(--primary-color)',
                        color: 'white',
                        borderRadius: '50px',
                        fontWeight: 600,
                        boxShadow: '0 4px 14px 0 rgba(99, 102, 241, 0.39)'
                    }}>
                        View Projects
                    </a>
                    <a href="#contact" style={{
                        padding: '0.8rem 2rem',
                        border: '2px solid var(--border-color)',
                        borderRadius: '50px',
                        fontWeight: 600
                    }}>
                        Contact Me
                    </a>
                </div>

                <div className="social-links" style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
                    <a href="https://linkedin.com/in/lakshmi2705" target="_blank" rel="noreferrer" style={{ fontSize: '1.5rem' }}>
                        <i className="fab fa-linkedin"></i> LinkedIn
                    </a>
                    <a href="https://github.com/lakshmi474" target="_blank" rel="noreferrer" style={{ fontSize: '1.5rem' }}>
                        <i className="fab fa-github"></i> GitHub
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
