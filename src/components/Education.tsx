import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faGraduationCap,
  faChessKnight,
  faPalette,
} from '@fortawesome/free-solid-svg-icons';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import { education, extracurricularActivities } from '../data/portfolioData';
import '../assets/styles/Education.scss';

const activityIcons: Record<string, typeof faChessKnight> = {
  chess: faChessKnight,
  photoshop: faPalette,
};

function Education() {
  return (
    <section id="education" className="items-container education-section">
      <div className="education-inner">
        <div className="education-block">
          <h1>Education</h1>
          <div className="education-timeline">
            {education.map((edu, idx) => (
              <div className="education-card" key={idx}>
                <div className="edu-icon-col">
                  <div className="edu-icon-badge">
                    <FontAwesomeIcon icon={faGraduationCap} />
                  </div>
                </div>
                <div className="edu-details">
                  <div className="edu-top-row">
                    <h2>{edu.degree}</h2>
                    <span className="edu-duration">
                      <CalendarTodayIcon fontSize="inherit" />
                      {edu.duration}
                    </span>
                  </div>
                  <p className="edu-institution">{edu.institution}</p>
                  <p className="edu-location">
                    <LocationOnIcon fontSize="small" />
                    {edu.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="activities-block" id="activities">
          <h1>Extracurricular Activities</h1>
          <div className="activities-grid">
            {extracurricularActivities.map((activity) => (
              <div className="activity-card" key={activity.id}>
                <div className="activity-icon-wrap">
                  <FontAwesomeIcon
                    icon={activityIcons[activity.id] || faChessKnight}
                    size="2x"
                  />
                </div>
                <div className="activity-content">
                  <h3>{activity.title}</h3>
                  <p>{activity.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
