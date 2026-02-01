
const Skills = () => {
    const skills = [
        { category: "Languages", items: ["Python", "Java", "C"] },
        { category: "Frontend", items: ["HTML", "CSS", "React.js"] },
        { category: "Backend", items: ["Node.js", "Express.js"] },
        { category: "Database", items: ["MongoDB", "MySQL"] },
        { category: "Tools", items: ["Colab", "Jupyter Notebook", "VS Code"] }
    ];

    return (
        <section id="skills" className="section">
            <div className="container">
                <h2 className="heading">Skills</h2>
                <div className="skills-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '2rem'
                }}>
                    {skills.map((skillGroup) => (
                        <div key={skillGroup.category} className="skill-card" style={{
                            backgroundColor: 'var(--surface-color)',
                            padding: '2rem',
                            borderRadius: '12px',
                            border: '1px solid var(--border-color)',
                            transition: 'var(--transition-fast)'
                        }}>
                            <h3 style={{
                                marginBottom: '1rem',
                                color: 'var(--secondary-color)',
                                fontSize: '1.3rem'
                            }}>
                                {skillGroup.category}
                            </h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                {skillGroup.items.map((item) => (
                                    <span key={item} style={{
                                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                        padding: '0.4rem 0.8rem',
                                        borderRadius: '4px',
                                        fontSize: '0.9rem',
                                        border: '1px solid var(--border-color)'
                                    }}>
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
