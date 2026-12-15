import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase } from '@fortawesome/free-solid-svg-icons';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { workExperience } from '../data/portfolioData';
import '../assets/styles/Timeline.scss';

function Timeline() {
  return (
    <div id="history" className="timeline-section">
      <div className="items-container timeline-inner">
        <h1>Work Experience</h1>
        <p className="section-subtitle">
          Practical industry experience building, debugging, and optimizing modern web applications.
        </p>
        <VerticalTimeline>
          {workExperience.map((item, idx) => (
            <VerticalTimelineElement
              key={idx}
              className="vertical-timeline-element--work"
              contentStyle={{
                background: 'var(--timeline-card-bg, #161b22)',
                color: 'var(--timeline-text, #f3f4f6)',
                border: '1px solid var(--timeline-border, rgba(255, 255, 255, 0.12))',
                borderRadius: '14px',
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.25)',
              }}
              contentArrowStyle={{
                borderRight: '7px solid var(--timeline-arrow, #161b22)',
              }}
              date={item.duration}
              iconStyle={{
                background: '#5000ca',
                color: '#ffffff',
                boxShadow: '0 0 0 4px rgba(167, 139, 250, 0.25)',
              }}
              icon={<FontAwesomeIcon icon={faBriefcase} />}
            >
              <h3 className="vertical-timeline-element-title">{item.role}</h3>
              <h4 className="vertical-timeline-element-subtitle">
                {item.company}{item.location ? `, ${item.location}` : ''}
              </h4>
              <ul className="timeline-list">
                {item.responsibilities.map((resp, rIdx) => (
                  <li key={rIdx}>{resp}</li>
                ))}
              </ul>
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;
