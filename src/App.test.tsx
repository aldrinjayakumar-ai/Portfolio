import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('Aldrin Jayakumar Portfolio', () => {
  test('renders hero, portrait, and resume download buttons', () => {
    render(<App />);
    expect(screen.getByText(/Hello, I'm/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /ALDRIN JAYAKUMAR/i })).toBeInTheDocument();
    expect(screen.getByText(/AI \/ ML Engineer \| Aspiring Data Analyst/i)).toBeInTheDocument();

    const portrait = screen.getByAltText(/Aldrin Jayakumar portrait/i) as HTMLImageElement;
    expect(portrait).toBeInTheDocument();
    expect(portrait.getAttribute('src')).toBeTruthy();

    const resumeLinks = screen.getAllByRole('link', { name: /Download Resume/i });
    expect(resumeLinks).toHaveLength(2);
    resumeLinks.forEach((link) => {
      expect(link).toHaveAttribute('download', 'Aldrin_Jayakumar_Resume.pdf');
    });
  });

  test('renders all required skills, experience, project, education, and activities', () => {
    render(<App />);

    const requiredSkills = [
      'C++', 'HTML', 'CSS', 'JavaScript',
      'Microsoft Excel', 'Power BI',
      'SQL', 'MySQL', 'Oracle', 'Snowflake', 'RDBMS',
      'Data Modeling', 'Schema Design', 'Relational Databases',
      'GitHub', 'Visual Studio Code', 'Ubuntu',
    ];
    requiredSkills.forEach((skill) => {
      expect(screen.getByText(skill)).toBeInTheDocument();
    });

    expect(screen.getByRole('heading', { name: /Python & AI Intern/i })).toBeInTheDocument();
    expect(screen.getByText(/MSME \(Ministry of Micro, Small and Medium Enterprises of India\)/i)).toBeInTheDocument();
    expect(screen.getByText(/June – July 2026 \(1\.5 Months\)/i)).toBeInTheDocument();

    expect(screen.getAllByRole('heading', { name: /Junior Web Developer Intern/i })).toHaveLength(2);
    expect(screen.getByText(/Rubix Tech Pvt\. Ltd\., Chennai/i)).toBeInTheDocument();
    expect(screen.getByText(/July 2025 – August 2025/i)).toBeInTheDocument();
    expect(screen.getByText(/Rubix Technologies/i)).toBeInTheDocument();
    expect(screen.getByText(/January 2025 \(1 Month\)/i)).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: /AI Social Media Trend Analysis/i })).toBeInTheDocument();
    expect(screen.getByText(/October 2025 – Present/i)).toBeInTheDocument();
    expect(screen.getByText('NLP')).toBeInTheDocument();
    expect(screen.getByText('Sentiment Analysis')).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: /Bachelor of Engineering – Computer Science/i })).toBeInTheDocument();
    expect(screen.getByText('DMI College of Engineering')).toBeInTheDocument();
    expect(screen.getByText('2023 – 2027')).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: /Chess/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Photoshop Artistry/i })).toBeInTheDocument();
  });

  test('toggles dark and light mode', () => {
    const { container } = render(<App />);
    const rootDiv = container.firstChild as HTMLElement;
    expect(rootDiv).toHaveClass('dark-mode');

    const toggleButton = screen.getByRole('button', { name: /toggle color theme/i });
    fireEvent.click(toggleButton);
    expect(rootDiv).toHaveClass('light-mode');

    fireEvent.click(toggleButton);
    expect(rootDiv).toHaveClass('dark-mode');
  });

  test('validates contact form and prepares mailto fallback on valid submit', () => {
    render(<App />);

    const sendButton = screen.getByRole('button', { name: /Send Message/i });
    fireEvent.click(sendButton);

    expect(screen.getByText(/Please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a subject/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a message/i)).toBeInTheDocument();

    fireEvent.change(screen.getByRole('textbox', { name: /Name/i }), { target: { value: 'Recruiter' } });
    fireEvent.change(screen.getByRole('textbox', { name: /^Email/i }), { target: { value: 'recruiter@company.com' } });
    fireEvent.change(screen.getByRole('textbox', { name: /Subject/i }), { target: { value: 'AI/ML Internship' } });
    fireEvent.change(screen.getByRole('textbox', { name: /Message/i }), { target: { value: 'We would like to schedule an interview.' } });

    fireEvent.click(sendButton);

    const fallbackLink = screen.getByRole('link', { name: /click here to open your mail app/i });
    expect(fallbackLink).toHaveAttribute(
      'href',
      expect.stringContaining('mailto:aldrinaiml@dmice.ac.in?subject=AI%2FML%20Internship')
    );
  });
});
