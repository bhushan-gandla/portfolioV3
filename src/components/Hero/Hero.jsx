import './Hero.scss';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero__inner container">
        <p className="hero__greeting">Hey, I'm</p>
        <h1 className="hero__name">Bhushan</h1>
        <p className="hero__title">Frontend Platform Leader</p>
        <p className="hero__description">
          9+ years designing and scaling frontend systems across enterprise and 
          consumer products. I treat frontend as a product and platform — bridging 
          design, backend, and infrastructure to create durable systems with 
          compounding leverage.
        </p>
        <div className="hero__cta">
          <a href="#projects" className="hero__btn hero__btn--primary">
            View Work
          </a>
          <a href="#contact" className="hero__btn hero__btn--secondary">
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
