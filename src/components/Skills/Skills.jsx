import './Skills.scss';

const skillCategories = [
  {
    title: 'Frontend Architecture',
    items: [
      'React', 'TypeScript', 'Next.js', 'Design Systems',
      'Micro-Frontends', 'Component Libraries', 'State Management',
    ],
  },
  {
    title: 'Platform & DX',
    items: [
      'Build Systems', 'CI/CD Pipelines', 'Developer Tooling',
      'Monorepo Management', 'Performance Optimization', 'Testing Strategies',
    ],
  },
  {
    title: 'Leadership & Strategy',
    items: [
      'Technical Decision Making', 'Accessibility (a11y)',
      'AI-Assisted Development', 'Cross-Team Collaboration',
      'Org-Wide Standards', 'Frontend as a Product',
    ],
  },
];

const Skills = () => {
  return (
    <section className="skills section" id="skills">
      <div className="container">
        <p className="section-label">Skills & Expertise</p>
        <h2 className="skills__heading">
          Building systems that<br />
          enable teams to ship.
        </h2>
        <div className="skills__grid">
          {skillCategories.map((category) => (
            <div key={category.title} className="skills__category">
              <h3 className="skills__category-title">{category.title}</h3>
              <ul className="skills__list">
                {category.items.map((item) => (
                  <li key={item} className="skills__item">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
