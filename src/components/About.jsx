
const About = () => {
    return (
        <section id="about" className="section" style={{ backgroundColor: 'var(--surface-color)' }}>
            <div className="container">
                <h2 className="heading">About Me</h2>
                <p style={{
                    fontSize: '1.2rem',
                    maxWidth: '800px',
                    marginBottom: '3rem',
                    color: 'var(--text-secondary)'
                }}>
                    Focused on building practical applications using my knowledge into real-world use cases to contribute for the growth and success of the organization and for myself.
                </p>

                <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--primary-color)' }}>Education</h3>
                <div className="timeline">
                    <div className="timeline-item" style={{ marginBottom: '2rem', borderLeft: '2px solid var(--primary-color)', paddingLeft: '1.5rem' }}>
                        <h4 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Kongu Engineering College</h4>
                        <p style={{ color: 'var(--text-secondary)' }}>Perundurai, Tamil Nadu</p>
                        <p style={{ fontWeight: 500 }}>B.Tech - Information Technology</p>
                        <p className="highlight" style={{ color: 'var(--secondary-color)' }}>CGPA: 8.11</p>
                        <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>2023 - 2027</span>
                    </div>

                    <div className="timeline-item" style={{ marginBottom: '2rem', borderLeft: '2px solid var(--border-color)', paddingLeft: '1.5rem' }}>
                        <h4 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Kendriya Vidyalaya, Karaikudi</h4>
                        <p style={{ color: 'var(--text-secondary)' }}>HSC</p>
                        <p>Percentage: 80.2%</p>
                        <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>2022 - 2023</span>
                    </div>

                    <div className="timeline-item" style={{ marginBottom: '2rem', borderLeft: '2px solid var(--border-color)', paddingLeft: '1.5rem' }}>
                        <h4 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Kendriya Vidyalaya, Karaikudi</h4>
                        <p style={{ color: 'var(--text-secondary)' }}>SSLC</p>
                        <p>Percentage: 84%</p>
                        <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>2020 - 2021</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
