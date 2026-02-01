
const Contact = () => {
    return (
        <section id="contact" className="section" style={{ backgroundColor: 'var(--surface-color)', paddingBottom: '2rem' }}>
            <div className="container" style={{ textAlign: 'center' }}>
                <h2 className="heading">Get In Touch</h2>
                <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
                    Feel free to reach out for collaborations or just a friendly hello!
                </p>

                <div className="contact-info" style={{
                    display: 'flex',
                    justifyContent: 'center',
                    flexWrap: 'wrap',
                    gap: '2rem',
                    marginBottom: '4rem'
                }}>
                    <a href="mailto:illakshmi2705@gmail.com" className="contact-card" style={{
                        padding: '2rem',
                        backgroundColor: 'var(--bg-color)',
                        borderRadius: '12px',
                        textDecoration: 'none',
                        minWidth: '250px',
                        border: '1px solid var(--border-color)'
                    }}>
                        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📧</div>
                        <h3 style={{ marginBottom: '0.5rem' }}>Email Me</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>illakshmi2705@gmail.com</p>
                    </a>

                    <a href="tel:+918300842411" className="contact-card" style={{
                        padding: '2rem',
                        backgroundColor: 'var(--bg-color)',
                        borderRadius: '12px',
                        textDecoration: 'none',
                        minWidth: '250px',
                        border: '1px solid var(--border-color)'
                    }}>
                        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📞</div>
                        <h3 style={{ marginBottom: '0.5rem' }}>Call Me</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>+91 8300842411</p>
                    </a>
                </div>

                <footer style={{
                    marginTop: '4rem',
                    paddingTop: '2rem',
                    borderTop: '1px solid var(--border-color)',
                    color: 'var(--text-secondary)',
                    fontSize: '0.9rem'
                }}>
                    <p>© {new Date().getFullYear()} Lakshmi I L. All Rights Reserved.</p>
                    <div style={{ marginTop: '1rem' }}>
                        <a href="https://linkedin.com/in/lakshmi2705" target="_blank" rel="noreferrer" style={{ margin: '0 0.5rem' }}>LinkedIn</a>
                        <a href="https://github.com/lakshmi474" target="_blank" rel="noreferrer" style={{ margin: '0 0.5rem' }}>GitHub</a>
                    </div>
                </footer>
            </div>
        </section>
    );
};

export default Contact;
