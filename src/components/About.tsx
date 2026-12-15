import React from "react";
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SchoolIcon from '@mui/icons-material/School';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { personalInfo } from "../data/portfolioData";
import '../assets/styles/About.scss';

function About() {
  return (
    <section id="about" className="items-container about-bio-section">
      <div className="section-inner">
        <h1>About Me</h1>
        <div className="about-card">
          <p className="about-text">{personalInfo.about}</p>
          <div className="about-highlights">
            <div className="highlight-item">
              <LocationOnIcon className="highlight-icon" />
              <div>
                <span className="highlight-label">Location</span>
                <span className="highlight-value">{personalInfo.location}</span>
              </div>
            </div>
            <div className="highlight-item">
              <SchoolIcon className="highlight-icon" />
              <div>
                <span className="highlight-label">Education</span>
                <span className="highlight-value">B.E. Computer Science (2023 – 2027)</span>
              </div>
            </div>
            <div className="highlight-item">
              <AutoAwesomeIcon className="highlight-icon" />
              <div>
                <span className="highlight-label">Core Interests</span>
                <span className="highlight-value">AI / ML, Data Analytics & Databases</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
