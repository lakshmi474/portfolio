
const Achievements = () => {
    const papers = [
        { title: "Farm Voice Bot", venue: "KPR Institute of Engineering and Technology, Coimbatore" },
        { title: "Early Prediction of Diabetes", venue: "Impulzi in Kongu Engineering college, Erode" },
        { title: "AI In Health care", venue: "Coimbatore Institute of Engineering and Technology, Coimbatore" },
        { title: "e-vault using Blockchain Technology", venue: "Government college of Engineering, Erode" }
    ];

    const certifications = [
        "Oracle APEX Cloud Developer Professional",
        "NPTEL Certification on 'Learning Analytics Tools'"
    ];

    const memberships = [
        "Student Representative (2024)",
        "IEEE Executive Member",
        "CSI Member"
    ];

    return (
        <section id="achievements" className="section">
            <div className="container">
                <h2 className="heading">Achievements & Research</h2>

                <div className="achievements-content" style={{ display: 'grid', gap: '3rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>

                    <div className="papers">
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--secondary-color)' }}>
                            <span style={{ marginRight: '0.5rem' }}>📄</span> Paper Presentations
                        </h3>
                        <ul style={{ paddingLeft: '1rem' }}>
                            {papers.map((paper, idx) => (
                                <li key={idx} style={{ marginBottom: '1rem', position: 'relative' }}>
                                    <h4 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{paper.title}</h4>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{paper.venue}</p>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="certs-memberships">
                        <div style={{ marginBottom: '3rem' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--primary-color)' }}>
                                <span style={{ marginRight: '0.5rem' }}>🏆</span> Certifications
                            </h3>
                            <ul>
                                {certifications.map((cert, idx) => (
                                    <li key={idx} style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center' }}>
                                        <span style={{ marginRight: '0.5rem', color: 'var(--primary-color)' }}>✓</span>
                                        {cert}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                                <span style={{ marginRight: '0.5rem' }}>👥</span> Memberships
                            </h3>
                            <ul>
                                {memberships.map((mem, idx) => (
                                    <li key={idx} style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center' }}>
                                        <span style={{ marginRight: '0.5rem', color: 'var(--secondary-color)' }}>•</span>
                                        {mem}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Achievements;
