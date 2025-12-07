import React from 'react';
import CTA from './CTA';
import { TypeAnimation } from 'react-type-animation';
import './header.css';

const Header = () => {
  return (
    <header id="home">
      <div className="container header__container">
        <h1 data-aos="fade-down">Hello I'm Sowmiya,</h1>
        <h3 data-aos="fade-up" data-aos-delay="200">
          <TypeAnimation
            sequence={[
              'Data Analytics Enthusiast',
              2000,
              'Future Data Analyst',
              2000,
              'Computer Science Student',
              2000,
              'Data Visualization Expert',
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            style={{ color: '#00d9ff' }}
          />
        </h3>
        <h5 className="text-light" data-aos="fade-up" data-aos-delay="400">
          A second-year Computer Science & Engineering student at KSR College passionate about data analysis, visualization, and turning complex datasets into clear, actionable insights.
        </h5>
        <div data-aos="zoom-in" data-aos-delay="600">
          <CTA />
        </div>
      </div>
    </header>
  );
};

export default Header;
