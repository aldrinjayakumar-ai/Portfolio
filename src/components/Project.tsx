import React from "react";
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import GitHubIcon from '@mui/icons-material/GitHub';
import QueryStatsIcon from '@mui/icons-material/QueryStats';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import { projects } from '../data/portfolioData';
import '../assets/styles/Project.scss';

function TrendDashboardGraphic() {
  return (
    <div className="project-visual" aria-hidden="true">
      <div className="visual-topbar">
        <span className="dot red" />
        <span className="dot amber" />
        <span className="dot green" />
        <span className="visual-caption">NLP Sentiment &amp; Trend Spike Engine</span>
      </div>
      <svg
        viewBox="0 0 460 230"
        className="trend-svg"
        role="img"
        aria-label="Social media sentiment and conversation spike visualization"
      >
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <g stroke="rgba(255,255,255,0.08)" strokeWidth="1">
          <line x1="28" y1="40" x2="432" y2="40" />
          <line x1="28" y1="88" x2="432" y2="88" />
          <line x1="28" y1="136" x2="432" y2="136" />
          <line x1="28" y1="184" x2="432" y2="184" />
        </g>
        <path
          d="M 28 168 L 88 150 L 148 158 L 208 112 L 268 48 L 328 96 L 388 64 L 432 82 L 432 184 L 28 184 Z"
          fill="url(#areaGrad)"
        />
        <path
          d="M 28 168 L 88 150 L 148 158 L 208 112 L 268 48 L 328 96 L 388 64 L 432 82"
          fill="none"
          stroke="#a78bfa"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="268" cy="48" r="6" fill="#22d3ee" />
        <circle cx="268" cy="48" r="12" fill="none" stroke="#22d3ee" strokeOpacity="0.4" strokeWidth="2" />
        <rect x="28" y="196" width="120" height="16" rx="8" fill="rgba(34, 211, 238, 0.16)" />
        <text x="88" y="207" textAnchor="middle" fill="#67e8f9" fontSize="9.5" fontFamily="Courier Prime, monospace">
          Posts &amp; Hashtags
        </text>
        <rect x="164" y="196" width="132" height="16" rx="8" fill="rgba(167, 139, 250, 0.2)" />
        <text x="230" y="207" textAnchor="middle" fill="#ddd6fe" fontSize="9.5" fontFamily="Courier Prime, monospace">
          NLP Sentiment Model
        </text>
        <rect x="312" y="196" width="120" height="16" rx="8" fill="rgba(52, 211, 153, 0.18)" />
        <text x="372" y="207" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontFamily="Courier Prime, monospace">
          Spike Detection
        </text>
      </svg>
    </div>
  );
}

function Project() {
  return (
    <div className="projects-container" id="projects">
      <div className="projects-inner">
        <h1>Projects</h1>
        <p className="section-subtitle">
          Applied AI, machine learning, and data analytics project work.
        </p>

        <div className="projects-grid">
          {projects.map((project, idx) => (
            <article className="project-card" key={idx}>
              <div className="project-media zoom">
                <TrendDashboardGraphic />
              </div>

              <div className="project-body">
                <div className="project-meta">
                  <span className="project-badge">
                    <QueryStatsIcon fontSize="small" />
                    Featured AI / Analytics Project
                  </span>
                  <span className="project-duration">
                    <CalendarTodayIcon fontSize="inherit" />
                    {project.duration}
                  </span>
                </div>

                <h2>{project.title}</h2>
                <p className="project-summary">{project.summary}</p>

                <ul className="project-highlights">
                  {project.highlights.map((point, pIdx) => (
                    <li key={pIdx}>{point}</li>
                  ))}
                </ul>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <Chip key={tag} label={tag} className="chip" />
                  ))}
                </div>

                {project.githubUrl && (
                  <div className="project-links">
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<GitHubIcon />}
                      component="a"
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View Repository
                    </Button>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Project;
