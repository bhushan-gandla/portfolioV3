import './Projects.scss';

const projects = [
  {
    number: '01',
    title: 'Enterprise Design System',
    description:
      'Led the creation of a scalable design system serving 12+ product teams, reducing UI inconsistencies by 80% and accelerating feature delivery across the organization.',
    tags: ['React', 'TypeScript', 'Storybook', 'Figma'],
  },
  {
    number: '02',
    title: 'Frontend Platform',
    description:
      'Architected a shared frontend platform with micro-frontend support, enabling autonomous team deployments while maintaining consistent performance and accessibility standards.',
    tags: ['Next.js', 'Module Federation', 'CI/CD', 'Monorepo'],
  },
  {
    number: '03',
    title: 'Performance Optimization',
    description:
      'Drove a cross-team performance initiative that improved Core Web Vitals across 8 products, achieving a 40% reduction in LCP and significant improvements in user engagement.',
    tags: ['Web Vitals', 'Lighthouse', 'Bundle Analysis', 'CDN'],
  },
  {
    number: '04',
    title: 'AI-Assisted Dev Workflows',
    description:
      'Pioneered AI-assisted development practices across teams, integrating intelligent code review, automated testing suggestions, and documentation generation into the development pipeline.',
    tags: ['AI/ML', 'Developer Tooling', 'Automation', 'DX'],
  },
];

const Projects = () => {
  return (
    <section className="projects section" id="projects">
      <div className="container">
        <p className="section-label">Selected Work</p>
        <h2 className="projects__heading">
          Things I've built<br />
          and shipped.
        </h2>
        <div className="projects__list">
          {projects.map((project) => (
            <article key={project.number} className="projects__card">
              <span className="projects__card-number">{project.number}</span>
              <div className="projects__card-content">
                <h3 className="projects__card-title">{project.title}</h3>
                <p className="projects__card-description">
                  {project.description}
                </p>
                <div className="projects__card-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="projects__tag">{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
