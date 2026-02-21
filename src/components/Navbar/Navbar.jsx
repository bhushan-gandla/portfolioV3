import './Navbar.scss';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar__inner container">
        <a href="#" className="navbar__logo">
          Bhushan<span className="navbar__logo-dot">.</span>
        </a>
        <ul className="navbar__links">
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
