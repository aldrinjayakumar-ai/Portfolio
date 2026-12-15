import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCode,
  faChartColumn,
  faDatabase,
  faToolbox,
} from '@fortawesome/free-solid-svg-icons';
import Chip from '@mui/material/Chip';
import { skillCategories } from '../data/portfolioData';
import '../assets/styles/Expertise.scss';

const categoryIcons: Record<string, typeof faCode> = {
  programming: faCode,
  'data-analytics': faChartColumn,
  databases: faDatabase,
  tools: faToolbox,
};

function Expertise() {
  return (
    <div className="container" id="expertise">
      <div className="skills-container">
        <h1>Technical Skills</h1>
        <p className="section-subtitle">
          Core technologies, analytics tools, and database systems I work with across software and data projects.
        </p>
        <div className="skills-grid">
          {skillCategories.map((category) => (
            <div className="skill" key={category.id}>
              <div className="skill-header">
                <span className="skill-icon-wrap">
                  <FontAwesomeIcon
                    icon={categoryIcons[category.id] || faCode}
                    size="2x"
                  />
                </span>
                <h3>{category.title}</h3>
              </div>
              <p>{category.description}</p>
              <div className="flex-chips">
                {category.skills.map((label) => (
                  <Chip key={label} className="chip" label={label} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Expertise;
