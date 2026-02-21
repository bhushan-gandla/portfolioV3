import './Contact.scss';

const Contact = () => {
  return (
    <section className="contact section" id="contact">
      <div className="container">
        <p className="section-label">Get in Touch</p>
        <h2 className="contact__heading">
          Let's connect.
        </h2>
        <p className="contact__description">
          I'm always open to discussing frontend architecture, platform engineering,
          or opportunities to collaborate on impactful work. Feel free to reach out.
        </p>
        <div className="contact__links">
          <a
            href="mailto:hello@bhushan.dev"
            className="contact__link"
          >
            <span className="contact__link-label">Email</span>
            <span className="contact__link-value">hello@bhushan.dev</span>
          </a>
          <a
            href="https://linkedin.com/in/bhushan"
            target="_blank"
            rel="noopener noreferrer"
            className="contact__link"
          >
            <span className="contact__link-label">LinkedIn</span>
            <span className="contact__link-value">linkedin.com/in/bhushan</span>
          </a>
          <a
            href="https://github.com/bhushan-gandla"
            target="_blank"
            rel="noopener noreferrer"
            className="contact__link"
          >
            <span className="contact__link-label">GitHub</span>
            <span className="contact__link-value">github.com/bhushan-gandla</span>
          </a>
        </div>
        <div className="contact__footer">
          <p>Designed & built by Bhushan</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
