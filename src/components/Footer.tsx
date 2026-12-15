import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import { personalInfo } from '../data/portfolioData';
import '../assets/styles/Footer.scss';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-icons">
        <a
          href={personalInfo.githubUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <GitHubIcon />
        </a>
        <a
          href={personalInfo.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <LinkedInIcon />
        </a>
        <a
          href={`mailto:${personalInfo.email}`}
          aria-label="Email"
        >
          <EmailIcon />
        </a>
      </div>
      <p>
        &copy; {new Date().getFullYear()} {personalInfo.displayName} &middot; {personalInfo.location}
      </p>
    </footer>
  );
}

export default Footer;
