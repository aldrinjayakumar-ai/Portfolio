import React, { useState } from 'react';
import '../assets/styles/Contact.scss';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Alert from '@mui/material/Alert';
import SendIcon from '@mui/icons-material/Send';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import DownloadIcon from '@mui/icons-material/Download';
import { personalInfo } from '../data/portfolioData';

function Contact() {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [subject, setSubject] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  const [nameError, setNameError] = useState<boolean>(false);
  const [emailError, setEmailError] = useState<boolean>(false);
  const [subjectError, setSubjectError] = useState<boolean>(false);
  const [messageError, setMessageError] = useState<boolean>(false);
  const [submittedMailto, setSubmittedMailto] = useState<string>('');

  const resumeHref = `${process.env.PUBLIC_URL}/${personalInfo.resumeFileName}`;

  const isValidEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const invalidName = name.trim() === '';
    const invalidEmail = !isValidEmail(email);
    const invalidSubject = subject.trim() === '';
    const invalidMessage = message.trim() === '';

    setNameError(invalidName);
    setEmailError(invalidEmail);
    setSubjectError(invalidSubject);
    setMessageError(invalidMessage);

    if (invalidName || invalidEmail || invalidSubject || invalidMessage) {
      return;
    }

    const encodedSubject = encodeURIComponent(subject.trim());
    const encodedBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    const mailtoLink = `mailto:${personalInfo.email}?subject=${encodedSubject}&body=${encodedBody}`;

    setSubmittedMailto(mailtoLink);
    window.location.href = mailtoLink;
  };

  return (
    <div id="contact" className="contact-section">
      <div className="items-container contact-inner">
        <h1>Contact Me</h1>
        <p className="section-subtitle">
          Open to AI/ML, Data Analytics, and Software/Database opportunities. Feel free to reach out directly or send a message below.
        </p>

        <div className="contact-grid">
          <div className="contact-info-card">
            <h2>Get in Touch</h2>
            <p className="contact-intro">
              Let&apos;s connect about internships, entry-level roles, or collaborative analytics and web development projects.
            </p>

            <div className="contact-details-list">
              <a className="contact-detail-item" href={`mailto:${personalInfo.email}`}>
                <span className="detail-icon">
                  <EmailIcon />
                </span>
                <div>
                  <span className="detail-label">Email</span>
                  <span className="detail-value">{personalInfo.email}</span>
                </div>
              </a>

              <a className="contact-detail-item" href={`tel:${personalInfo.phone}`}>
                <span className="detail-icon">
                  <PhoneIcon />
                </span>
                <div>
                  <span className="detail-label">Phone</span>
                  <span className="detail-value">{personalInfo.phone}</span>
                </div>
              </a>

              <div className="contact-detail-item">
                <span className="detail-icon">
                  <LocationOnIcon />
                </span>
                <div>
                  <span className="detail-label">Location</span>
                  <span className="detail-value">{personalInfo.location}</span>
                </div>
              </div>
            </div>

            <div className="contact-resume-box">
              <p>Want a copy of my full resume?</p>
              <Button
                variant="contained"
                className="contact-resume-btn"
                component="a"
                href={resumeHref}
                download={personalInfo.resumeFileName}
                startIcon={<DownloadIcon />}
              >
                Download Resume
              </Button>
            </div>
          </div>

          <div className="contact_wrapper">
            <Box
              component="form"
              noValidate
              autoComplete="off"
              className="contact-form"
              onSubmit={handleSubmit}
            >
              <div className="form-flex">
                <TextField
                  required
                  id="contact-name"
                  label="Name"
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (nameError) setNameError(false);
                  }}
                  error={nameError}
                  helperText={nameError ? "Please enter your name" : ""}
                />
                <TextField
                  required
                  id="contact-email"
                  type="email"
                  label="Email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError(false);
                  }}
                  error={emailError}
                  helperText={emailError ? "Please enter a valid email address" : ""}
                />
              </div>

              <TextField
                required
                fullWidth
                id="contact-subject"
                label="Subject"
                placeholder="Opportunity, collaboration, or inquiry"
                className="subject-form"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (subjectError) setSubjectError(false);
                }}
                error={subjectError}
                helperText={subjectError ? "Please enter a subject" : ""}
              />

              <TextField
                required
                id="contact-message"
                label="Message"
                placeholder="Write your message here..."
                multiline
                rows={6}
                className="body-form"
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (messageError) setMessageError(false);
                }}
                error={messageError}
                helperText={messageError ? "Please enter a message" : ""}
              />

              {submittedMailto && (
                <Alert severity="success" className="contact-alert">
                  Opening your email client to send this message to{' '}
                  <strong>{personalInfo.email}</strong>. If it did not open automatically,{' '}
                  <a href={submittedMailto}>click here to open your mail app</a>.
                </Alert>
              )}

              <div className="form-actions">
                <Button
                  type="submit"
                  variant="contained"
                  className="send-btn"
                  endIcon={<SendIcon />}
                >
                  Send Message
                </Button>
              </div>
            </Box>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
