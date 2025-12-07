import React from 'react';
import { BsFillPatchCheckFill } from 'react-icons/bs';
import './experience.css';

const Experience = () => {
  return (
    <section id="experience">
      <h5 data-aos="fade-up">The Skills I Have</h5>
      <h2 data-aos="fade-up" data-aos-delay="100">Skills</h2>
      <div className="container experience__container">
        <div className="experience__frontend">
          <h3>Attributes</h3>
          <div className="experience__content">
            <article className="experience__details" data-aos="zoom-in" data-aos-delay="100">
              <BsFillPatchCheckFill className="experience__details-icon" />
              <h4>HTML</h4>
            </article>
            <article className="experience__details" data-aos="zoom-in" data-aos-delay="150">
              <BsFillPatchCheckFill className="experience__details-icon" />
              <h4>CSS</h4>
            </article>
            <article className="experience__details" data-aos="zoom-in" data-aos-delay="200">
              <BsFillPatchCheckFill className="experience__details-icon" />
              <h4>JavaScript</h4>
            </article>
            <article className="experience__details" data-aos="zoom-in" data-aos-delay="250">
              <BsFillPatchCheckFill className="experience__details-icon" />
              <h4>Python</h4>
            </article>
            <article className="experience__details" data-aos="zoom-in" data-aos-delay="300">
              <BsFillPatchCheckFill className="experience__details-icon" />
              <h4>MongoDB</h4>
            </article>
            <article className="experience__details" data-aos="zoom-in" data-aos-delay="350">
              <BsFillPatchCheckFill className="experience__details-icon" />
              <h4>Advanced Excel</h4>
            </article>
            <article className="experience__details" data-aos="zoom-in" data-aos-delay="400">
              <BsFillPatchCheckFill className="experience__details-icon" />
              <h4>Figma</h4>
            </article>
            <article className="experience__details" data-aos="zoom-in" data-aos-delay="450">
              <BsFillPatchCheckFill className="experience__details-icon" />
              <h4>React</h4>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience