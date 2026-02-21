import { useEffect, useRef } from 'react';
import './Hero.scss';

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return;
      const scrollY = window.scrollY;
      const elements = heroRef.current.querySelectorAll('.hero__element');
      elements.forEach((el) => {
        const speed = parseFloat(el.dataset.speed || 0);
        const rotate = parseFloat(el.dataset.rotate || 0);
        const scale = parseFloat(el.dataset.scale || 0);
        const y = scrollY * speed;
        const r = scrollY * rotate;
        const s = 1 + scrollY * scale;
        el.style.transform = `translate3d(0, ${y}px, 0) rotate(${r}deg) scale(${s})`;
        el.style.opacity = Math.max(0, 1 - scrollY * 0.0015);
      });

      // Parallax the text
      const text = heroRef.current.querySelector('.hero__content');
      if (text) {
        text.style.transform = `translate3d(0, ${scrollY * 0.25}px, 0)`;
        text.style.opacity = Math.max(0, 1 - scrollY * 0.002);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      {/* Floating UI Elements */}
      <div className="hero__elements">
        {/* Toggle Switch */}
        <div className="hero__element" data-speed="-0.3" data-rotate="0.02" data-scale="-0.0003" style={{ top: '15%', left: '8%' }}>
          <div className="ui-toggle">
            <div className="ui-toggle__track">
              <div className="ui-toggle__thumb" />
            </div>
          </div>
        </div>

        {/* Checkbox */}
        <div className="hero__element" data-speed="-0.5" data-rotate="-0.03" data-scale="-0.0002" style={{ top: '22%', right: '10%' }}>
          <div className="ui-checkbox">
            <div className="ui-checkbox__box">
              <svg viewBox="0 0 12 10" fill="none">
                <path d="M1 5L4.5 8.5L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="ui-checkbox__label">Ship it</span>
          </div>
        </div>

        {/* Mini Card */}
        <div className="hero__element" data-speed="-0.15" data-rotate="0.01" data-scale="-0.0001" style={{ top: '60%', left: '5%' }}>
          <div className="ui-card">
            <div className="ui-card__header">
              <div className="ui-card__avatar" />
              <div className="ui-card__meta">
                <div className="ui-card__line ui-card__line--short" />
                <div className="ui-card__line ui-card__line--long" />
              </div>
            </div>
          </div>
        </div>

        {/* Mini Bar Chart */}
        <div className="hero__element" data-speed="-0.4" data-rotate="-0.015" data-scale="-0.0002" style={{ top: '65%', right: '7%' }}>
          <div className="ui-chart">
            <div className="ui-chart__bar" style={{ height: '40%' }} />
            <div className="ui-chart__bar" style={{ height: '70%' }} />
            <div className="ui-chart__bar" style={{ height: '55%' }} />
            <div className="ui-chart__bar" style={{ height: '90%' }} />
            <div className="ui-chart__bar" style={{ height: '65%' }} />
          </div>
        </div>

        {/* Radio Button */}
        <div className="hero__element" data-speed="-0.25" data-rotate="0.025" data-scale="-0.0002" style={{ top: '35%', left: '15%' }}>
          <div className="ui-radio">
            <div className="ui-radio__circle">
              <div className="ui-radio__dot" />
            </div>
            <span className="ui-radio__label">Design</span>
          </div>
        </div>

        {/* Slider */}
        <div className="hero__element" data-speed="-0.35" data-rotate="-0.01" data-scale="-0.00015" style={{ top: '40%', right: '12%' }}>
          <div className="ui-slider">
            <div className="ui-slider__track">
              <div className="ui-slider__fill" />
              <div className="ui-slider__thumb" />
            </div>
          </div>
        </div>

        {/* Badge / Chip */}
        <div className="hero__element" data-speed="-0.2" data-rotate="0.018" data-scale="-0.00025" style={{ top: '75%', left: '20%' }}>
          <div className="ui-badge">
            <span className="ui-badge__dot" />
            Available
          </div>
        </div>

        {/* Tooltip */}
        <div className="hero__element" data-speed="-0.45" data-rotate="-0.02" data-scale="-0.0001" style={{ top: '18%', left: '42%' }}>
          <div className="ui-tooltip">
            <span>pixel perfect</span>
            <div className="ui-tooltip__arrow" />
          </div>
        </div>

        {/* Progress Ring */}
        <div className="hero__element" data-speed="-0.18" data-rotate="0.035" data-scale="-0.0002" style={{ top: '70%', right: '22%' }}>
          <div className="ui-ring">
            <svg viewBox="0 0 40 40">
              <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.15" />
              <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="75 100" strokeLinecap="round" transform="rotate(-90 20 20)" />
            </svg>
            <span className="ui-ring__label">75%</span>
          </div>
        </div>
      </div>

      {/* Center Content */}
      <div className="hero__content">
        <h1 className="hero__name">Bhushan</h1>
        <p className="hero__tagline">where design and frontend meet</p>
        <div className="hero__scroll-hint">
          <div className="hero__scroll-line" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
