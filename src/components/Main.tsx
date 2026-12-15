import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import DownloadIcon from '@mui/icons-material/Download';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import Button from '@mui/material/Button';
import aldrinPhoto from '../assets/images/aldrin-profile.jpeg';
import { personalInfo } from '../data/portfolioData';
import '../assets/styles/Main.scss';

function Main() {
  const resumeHref = `${process.env.PUBLIC_URL}/${personalInfo.resumeFileName}`;

  const scrollToProjects = () => {
    const projectsEl = document.getElementById('projects');
    if (projectsEl) {
      projectsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="container" id="hero">
      <div className="about-section">
        <div className="hero-inner">
          <div className="image-wrapper">
            <img
              src={aldrinPhoto}
              alt="Aldrin Jayakumar portrait"
              className="profile-portrait"
            />
          </div>

          <div className="content">
            <span className="hero-greeting">{personalInfo.greeting}</span>
            <h1>{personalInfo.name}</h1>
            <p className="hero-role">{personalInfo.heroSubtitle}</p>
            <p className="hero-tagline">{personalInfo.heroTagline}</p>

            <div className="hero-actions">
              <Button
                variant="contained"
                className="btn-primary-hero"
                endIcon={<ArrowDownwardIcon />}
                onClick={scrollToProjects}
              >
                View My Projects
              </Button>
              <Button
                variant="outlined"
                className="btn-secondary-hero"
                component="a"
                href={resumeHref}
                download={personalInfo.resumeFileName}
                startIcon={<DownloadIcon />}
              >
                Download Resume
              </Button>
            </div>

            <div className="social_icons" aria-label="Social and contact links">
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >
                <GitHubIcon />
              </a>
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <LinkedInIcon />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label={`Email ${personalInfo.email}`}
                title={personalInfo.email}
              >
                <EmailIcon />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
