
const Projects = () => {
    const projects = [
        {
            title: "SmartEats (MERN Stack)",
            description: "Built a responsive Food Delivery web app in React with easy-to-navigate UI and reusable components. Designed for seamless access and usability.",
            link: "https://github.com/lakshmi474/smart-eats"
        },
        {
            title: "AI Based Farm Voice Bot",
            description: "Built an AI voice assistant to bridge communication between farmers and consumers, enabling direct product delivery conversations and breaking language barriers with real-time translation.",
            link: "https://github.com/lakshmi474/Form-voice-Bot"
        },
        {
            title: "MEDICART",
            description: "Developed a modern online pharmacy web application using React with lazy loading and scroll-based animations for enhanced user experience. Implemented medicine browsing, prescription-based ordering, cart, and checkout features.",
            link: "#"
        }
    ];

    return (
        <section id="projects" className="section" style={{ backgroundColor: 'var(--surface-color)' }}>
            <div className="container">
                <h2 className="heading">Projects</h2>
                <div className="projects-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {projects.map((project, index) => (
                        <div key={index} className="project-card" style={{
                            backgroundColor: 'var(--bg-color)',
                            padding: '2rem',
                            borderRadius: '16px',
                            border: '1px solid var(--border-color)',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between'
                        }}>
                            <div>
                                <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>{project.title}</h3>
                                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>{project.description}</p>
                            </div>
                            <a href={project.link} target="_blank" rel="noreferrer" style={{
                                display: 'inline-block',
                                marginTop: 'auto',
                                color: 'var(--text-primary)',
                                fontWeight: 600,
                                borderBottom: '1px solid var(--secondary-color)',
                                width: 'fit-content'
                            }}>
                                View on GitHub &rarr;
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
