import './index.css';

const projects = [
  {
    title: 'Campus Connect: First-Year Student Peer-Support Platform',
    badge: 'Featured Project',
    date: 'October 2026',
    description:
      'A digital peer-support prototype exploring how first-year university students can connect with experienced students based on academic programs and career interests. The project focuses on student transition, peer guidance and access to support within the university community.',
    links: [
      {
        label: 'Quick Demo',
        href: 'https://campus-connect-ten-tau.vercel.app/',
      },
    ],
    features: [
      'Peer Mentorship',
      'Student Transition',
      'Student Support',
      'Interest-Based Matching',
    ],
    images: [],
  },
  {
    title: 'Student Affairs Program Assessment & Feedback Pipeline',
    badge: 'Pilot',
    date: 'October 2026',
    description:
      'Developed a student feedback and program assessment workflow connecting Google Forms and Google Sheets with a Looker Studio dashboard. It supports the collection, organization and review of student experiences after workshops, campus activities and student support programs, demonstrating how feedback can inform program evaluation and service improvement.',
    links: [
      {
        label: 'Open Feedback Form',
        href: 'https://docs.google.com/forms/d/e/1FAIpQLSesj9pVo9MrkRTIuR7mMZD2Tlz_Q-yHTyqQjU1u_c2KpbEHPg/viewform?usp=dialog',
      },
      {
        label: 'Live Dashboard',
        href: 'https://datastudio.google.com/u/0/reporting/6d23ebc7-8a2c-4b07-9d4c-b915cc16c662?s=qiiQ-jHM3V8',
      },
    ],
    features: [
      'Student Engagement',
      'Program Evaluation',
      'Student Feedback',
      'Looker Studio',
    ],
    images: [
      {
        src: '/survey-1.jpg',
        alt: 'Data Studio report list showing the Student Affairs assessment dashboard',
      },
      {
        src: '/survey-2.jpg',
        alt: 'Student Affairs workshop feedback responses in Google Sheets',
      },
      {
        src: '/survey-3.jpg',
        alt: 'Student Affairs program assessment dashboard with feedback charts',
      },
      {
        src: '/survey-4.jpg',
        alt: 'Campus Workshop and Student Engagement Evaluation form',
      },
    ],
  },
  {
    title: 'Student Performance Tracking Application',
    badge: 'Demo',
    date: 'August 2026 – October 2026',
    description:
      'Developed a web application prototype for organizing student academic records, recording continuous assessments and term results, and monitoring academic progress. The project explores how structured academic information can help educators identify learning needs, follow student progress and provide informed guidance.',
    links: [
      {
        label: 'Live Demo',
        href: 'https://learning-lode-app.vercel.app/',
      },
    ],
    features: [
      'Assessment',
      'Progress Monitoring',
      'Evaluation',
      'Records Management',
    ],
    images: [
      {
        src: '/tracker-app.jpg',
        alt: 'Student Performance Tracker role selection screen',
      },
      {
        src: '/tracker-2.jpg',
        alt: 'School administrator dashboard with student and academic overview',
      },
      {
        src: '/tracker-3.jpg',
        alt: 'Parent view of subject grades, teacher remarks and grade trend',
      },
      {
        src: '/tracker-4.jpg',
        alt: 'Teacher dashboard with class performance chart and student roster',
      },
    ],
  },
  {
    title: 'Automated Student Service Request Workflow',
    badge: 'Pilot',
    description:
      'Created a digital service request workflow to help student support offices organize requests and manage responses. Tested with 14 users, the pilot explored how digital request tracking can support service coordination, improve visibility of pending requests and streamline communication between students and support offices.',
    links: [
      {
        label: 'Live Request Form',
        href: 'https://cmt0jjy7m002iuog4b30r0qac.zapier.app/',
      },
    ],
    features: [
      'System Integration',
      'Administration',
      'Student Services',
      'Process Improvement',
    ],
    images: [
      {
        src: '/request-workflow.jpg',
        alt: 'Student service request form',
      },
      {
        src: '/request-2.jpg',
        alt: 'Student service request spreadsheet with department and description details',
      },
      {
        src: '/request-3.jpg',
        alt: 'Zapier workflow adding student requests to Google Sheets',
      },
      {
        src: '/request-4.jpg',
        alt: 'Apps Script for automated student request email notifications',
      },
    ],
  },
];

const campusConnectImages = [
  {
    src: '/mentorship-dashboard.jpg',
    alt: 'Student Affairs Portal sign-in for mentees and peer advisors',
  },
  {
    src: '/mentorship-2.jpg',
    alt: 'Campus Connect administrator portal overview',
  },
  {
    src: '/mentorship-3.jpg',
    alt: 'Campus Connect mentor directory with search and matching filters',
  },
  {
    src: '/mentorship-4.jpg',
    alt: 'Campus Connect student support resource hub',
  },
];

const salesAnalysisImages = [
  {
    src: '/business-sales-analysis/revenue_by_product.png',
    alt: 'Revenue generated by each product',
  },
  {
    src: '/business-sales-analysis/revenue_by_region.png',
    alt: 'Revenue generated by each region',
  },
  {
    src: '/business-sales-analysis/monthly_revenue.png',
    alt: 'Monthly sales revenue from January to June 2026',
  },
  {
    src: '/business-sales-analysis/monthly_revenue_growth.png',
    alt: 'Month-to-month revenue growth',
  },
];

export default function App() {
  return (
    <div className="app-container">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      {/* Navigation */}
      <nav className="navbar" aria-label="Main navigation">
        <div className="container nav-content">
          <a
            className="logo"
            href="#about"
            aria-label="Godfred Mensah - Back to top"
          >
            Godfred Mensah
          </a>

          <div className="nav-links">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#research">Academic Background</a>
            <a href="#skills">Skills</a>
            <a href="#certifications">Certifications</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <main id="main-content">
        {/* Hero Section */}
        <header className="hero" id="about">
          <div className="container hero-content">
            <div className="profile-photo-container">
              <img
                src="/Profile.jpg"
                alt="Godfred Mensah"
                className="profile-photo"
                width={180}
                height={180}
                fetchPriority="high"
              />
            </div>

            <div className="eyebrow">Professional Portfolio</div>

            <h1>
              Education, <span>Administration &amp; Technology</span>
            </h1>

            <h2 className="hero-about-title">About</h2>

            <p className="hero-description">
              I am an administrative professional and educator with experience
              in records management, student guidance, data handling and
              administrative operations. My interests include improving how
              educational institutions organize information, support students
              and use technology to make administrative processes more
              accessible and efficient.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="button primary">
                Explore My Work
              </a>

              <a href="#contact" className="button secondary">
                Get in Touch
              </a>
            </div>
          </div>
        </header>

        {/* Experience Section */}
        <section id="experience" className="section">
          <div className="container">
            <div className="eyebrow">Experience</div>
            <h2>Professional Background</h2>

            <div className="cards two-cards">
              <article className="card">
                <span className="card-label">BUILD The Company</span>

                <h3>Administrative Assistant</h3>

                <p className="academic-meta">April 2026 – Present</p>

                <p>
                  Coordinate administrative activities and support daily
                  operations by organizing internal records, maintaining
                  documentation and monitoring assigned tasks. Collect, enter
                  and update operational data to support accurate reporting,
                  project tracking and resource management. Also coordinate
                  follow-ups and information sharing with team members to
                  support timely task completion and smooth workflow across
                  the organization.
                </p>
              </article>

              <article className="card">
                <span className="card-label">
                  Controller &amp; Accountant-General&apos;s Department
                </span>

                <h3>Administrative Support – Pensions Computation Unit</h3>

                <p className="academic-meta">
                  October 2024 – January 2026
                </p>

                <p>
                  Supported pension administration by calculating 24+ pension
                  benefits, maintaining records for 30+ confidential personnel
                  files, checking documentation for accuracy and following up
                  on pending requests to support timely processing.
                </p>

                <p>
                  Received the Outstanding Contributor Award in October 2025,
                  as one of 12 recognized personnel at the GNAT Hall-Accra.
                </p>
              </article>

              <article className="card">
                <span className="card-label">
                  Ngleshie Amanfro Senior High School
                </span>

                <h3>Business Management Teaching Practicum</h3>

                <p className="academic-meta">
                  January 2024 – April 2024
                </p>

                <p>
                  Delivered Business Management lessons and supported the
                  learning and academic development of more than 25 students
                  during my university teaching practicum. Also provided
                  individual guidance to over 20 final-year students on
                  university admission requirements, program choices, fees
                  and expectations of campus life, helping them better
                  understand their transition from senior high school to
                  higher education.
                </p>
              </article>

              <article className="card">
                <span className="card-label">Omega Schools Franchise Ltd</span>

                <h3>ICT Tutor</h3>

                <p className="academic-meta">March 2017 – February 2019</p>

                <p>
                  Delivered ICT lessons and guided students through practical
                  computer activities, helping them build foundational digital
                  literacy and develop confidence in using computers. Supported
                  classroom instruction and computer laboratory sessions,
                  making technology learning more practical and accessible to
                  students.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section
          id="projects"
          className="section light-section projects-section"
        >
          <div className="container">
            <div className="eyebrow">Innovation</div>
            <h2>Featured Projects</h2>

            <div className="project-grid">
              {projects.map((project, projectIndex) => (
                <article className="card project-card" key={project.title}>
                  <div className="project-heading">
                    <span className="project-type-badge">
                      {project.badge}
                    </span>

                    <h3>{project.title}</h3>
                  </div>

                  {project.date && (
                    <p className="academic-meta">{project.date}</p>
                  )}

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="project-actions">
                    {project.links.map((link) => (
                      <a
                        className="project-link"
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        key={link.href}
                      >
                        {link.label}
                        <span aria-hidden="true">↗️</span>
                      </a>
                    ))}

                    {(projectIndex === 0 ||
                      projectIndex === 1 ||
                      projectIndex === 2 ||
                      projectIndex === 3) && (
                      <a
                        className="project-link"
                        href={
                          projectIndex === 0
                            ? '#campus-connect-case-study'
                            : projectIndex === 1
                              ? '#student-affairs-case-study'
                              : projectIndex === 2
                                ? '#learning-lode-case-study'
                                : '#student-service-workflow-case-study'
                        }
                      >
                        View Case Study
                        <span aria-hidden="true">↓</span>
                      </a>
                    )}
                  </div>

                  <div
                    className="technology-list project-features"
                    aria-label="Project features"
                  >
                    {project.features.map((feature) => (
                      <span key={feature}>{feature}</span>
                    ))}
                  </div>

                  {/* Keep screenshots in their case-study sections */}
                  {project.images.length > 0 &&
                    projectIndex !== 1 &&
                    projectIndex !== 2 &&
                    projectIndex !== 3 && (
                      <>
                        <span className="card-label">
                          Project Screenshots
                        </span>

                        <div
                          className="project-gallery"
                          aria-label={`${project.title} screenshots`}
                        >
                          {project.images.map((image, imageIndex) => (
                            <a
                              className="gallery-item"
                              href={image.src}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open screenshot ${imageIndex + 1}: ${image.alt}`}
                              key={image.src}
                            >
                              <div className="gallery-image-wrapper">
                                <img
                                  src={image.src}
                                  alt={image.alt}
                                  loading="lazy"
                                  decoding="async"
                                />

                                <span className="image-zoom">View image</span>
                              </div>

                              <span className="gallery-image-caption">
                                <span className="image-number">
                                  {String(imageIndex + 1).padStart(2, '0')}
                                </span>

                                {image.alt}
                              </span>
                            </a>
                          ))}
                        </div>
                      </>
                    )}
                </article>
              ))}
            </div>

            {/* CAMPUS CONNECT CASE STUDY */}
            <div
              id="campus-connect-case-study"
              className="data-analysis-section"
            >
              <div className="eyebrow">Featured Project Case Study</div>

              <h2>Campus Connect</h2>

              <p className="projects-intro">
                Improving First-Year Student Transition Through Digital
                Peer Support
              </p>

              <p className="academic-meta">October 2026</p>

              {/* Campus Connect Screenshots */}
              <div className="case-study-gallery">
                <span className="card-label">Prototype Screenshots</span>

                <div
                  className="project-gallery"
                  aria-label="Campus Connect prototype screenshots"
                >
                  {campusConnectImages.map((image, imageIndex) => (
                    <a
                      className="gallery-item"
                      href={image.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open Campus Connect screenshot ${imageIndex + 1}: ${image.alt}`}
                      key={image.src}
                    >
                      <div className="gallery-image-wrapper">
                        <img
                          src={image.src}
                          alt={image.alt}
                          loading="lazy"
                          decoding="async"
                        />

                        <span className="image-zoom">View image</span>
                      </div>

                      <span className="gallery-image-caption">
                        <span className="image-number">
                          {String(imageIndex + 1).padStart(2, '0')}
                        </span>

                        {image.alt}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="cards two-cards">
                {/* 1. Project Overview */}
                <article className="card">
                  <span className="card-label">01 / Project Overview</span>

                  <h3>About the Project</h3>

                  <p>
                    Campus Connect is a digital peer-support prototype
                    developed to explore how technology can make the
                    transition into university easier for first-year students.
                    It provides a platform for new students to connect with
                    experienced students based on academic programs and
                    career interests.
                  </p>

                  <p>
                    The project draws on my interest in student affairs,
                    educational administration and the use of technology to
                    improve access to student support.
                  </p>

                  <h4>My Contribution</h4>

                  <p>
                    My contribution included identifying the student-support
                    challenge, shaping the project concept, working on the
                    prototype development process and introducing the initial
                    version to students for preliminary feedback.
                  </p>
                </article>

                {/* 2. Problem Identified */}
                <article className="card">
                  <span className="card-label">02 / Problem Identified</span>

                  <h3>Understanding the Challenge</h3>

                  <p>
                    Starting university can be challenging for students
                    unfamiliar with academic procedures, available support
                    services and the university environment.
                  </p>

                  <p>
                    Drawing partly from my own first-year experience at the
                    University of Cape Coast, I became interested in exploring
                    how digital platforms could make student guidance more
                    accessible.
                  </p>

                  <ul className="academic-points">
                    <li>Difficulty navigating university life.</li>
                    <li>Limited access to experienced student guidance.</li>
                    <li>
                      Challenges finding relevant academic and career support.
                    </li>
                  </ul>
                </article>

                {/* 3. Proposed Solution */}
                <article className="card">
                  <span className="card-label">03 / Proposed Solution</span>

                  <h3>A Digital Peer-Support Platform</h3>

                  <p>
                    Campus Connect explores a digital approach to improving
                    peer support through three main areas:
                  </p>

                  <ul className="academic-points">
                    <li>
                      <strong>Student Connections:</strong> Connecting
                      first-year students with experienced students.
                    </li>

                    <li>
                      <strong>Interest-Based Matching:</strong> Exploring
                      connections based on academic programs and career
                      interests.
                    </li>

                    <li>
                      <strong>Advisor Dashboard:</strong> Providing an interface
                      to support coordination and oversight of student
                      connections.
                    </li>
                  </ul>

                  <p>
                    The goal is to complement existing university support
                    services with an accessible digital platform.
                  </p>
                </article>

                {/* 4. Development and Technology */}
                <article className="card">
                  <span className="card-label">
                    04 / Development &amp; Technology
                  </span>

                  <h3>From Concept to Prototype</h3>

                  <p>
                    The project involved translating a student-support
                    challenge into a digital prototype. The development
                    process provided practical experience in application
                    prototyping, working with development tools and thinking
                    about the needs of potential users.
                  </p>

                  <div
                    className="technology-list project-features"
                    aria-label="Technologies used"
                  >
                    <span>React</span>
                    <span>TypeScript</span>
                    <span>Vite</span>
                    <span>Supabase</span>
                    <span>Vercel</span>
                  </div>

                  <p>
                    React and TypeScript were used in the application interface,
                    Vite supported the development environment, Supabase
                    provided backend services and Vercel was used for
                    deployment.
                  </p>
                </article>

                {/* 5. Testing and Evaluation */}
                <article className="card">
                  <span className="card-label">
                    05 / Testing &amp; Evaluation
                  </span>

                  <h3>Initial User Testing</h3>

                  <p>
                    The prototype was introduced to seven University of Cape
                    Coast students for preliminary feedback.
                  </p>

                  <div className="cards two-cards">
                    <div className="skill-group">
                      <h3>02</h3>
                      <p>First-Year Students</p>
                    </div>

                    <div className="skill-group">
                      <h3>05</h3>
                      <p>Graduate Students</p>
                    </div>
                  </div>

                  <p>
                    The initial testing provided an opportunity to explore the
                    platform&apos;s relevance, understand potential user needs
                    and identify areas for improvement.
                  </p>

                  <p>
                    This was preliminary exploratory testing, not a formal
                    assessment of student outcomes or institutional impact.
                  </p>
                </article>

                {/* 6. Lessons and Future Improvements */}
                <article className="card">
                  <span className="card-label">
                    06 / Lessons &amp; Future Improvements
                  </span>

                  <h3>What Comes Next?</h3>

                  <p>
                    Developing Campus Connect strengthened my understanding of
                    how technology can address practical challenges within
                    higher education.
                  </p>

                  <p>
                    The project reinforced the importance of understanding user
                    needs, incorporating feedback and designing solutions
                    around real institutional challenges.
                  </p>

                  <strong>Future Improvements</strong>

                  <ul className="academic-points">
                    <li>Expand testing to more students.</li>
                    <li>Improve student-matching capabilities.</li>
                    <li>Explore secure mentor-mentee communication.</li>
                    <li>Strengthen advisor coordination.</li>
                    <li>Evaluate the student experience.</li>
                  </ul>
                </article>
              </div>

              <div className="project-actions">
                <a
                  className="project-link"
                  href="https://campus-connect-ten-tau.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Explore Live Campus Connect Demo ↗️
                </a>
              </div>
            </div>

            {/* STUDENT AFFAIRS FEEDBACK PIPELINE CASE STUDY */}
            <div
              id="student-affairs-case-study"
              className="data-analysis-section"
            >
              <div className="eyebrow">Project Case Study</div>

              <h2>Student Affairs Program Assessment &amp; Feedback Pipeline</h2>

              <p className="projects-intro">
                Using Digital Tools to Organize Student Feedback and Support
                Program Evaluation
              </p>

              <p className="academic-meta">October 2026</p>

              {/* Student Affairs Pipeline Screenshots */}
              <div className="case-study-gallery">
                <span className="card-label">Project Screenshots</span>

                <div
                  className="project-gallery"
                  aria-label="Student Affairs feedback pipeline screenshots"
                >
                  {projects[1].images.map((image, imageIndex) => (
                    <a
                      className="gallery-item"
                      href={image.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open feedback pipeline screenshot ${imageIndex + 1}: ${image.alt}`}
                      key={image.src}
                    >
                      <div className="gallery-image-wrapper">
                        <img
                          src={image.src}
                          alt={image.alt}
                          loading="lazy"
                          decoding="async"
                        />

                        <span className="image-zoom">View image</span>
                      </div>

                      <span className="gallery-image-caption">
                        <span className="image-number">
                          {String(imageIndex + 1).padStart(2, '0')}
                        </span>

                        {image.alt}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="cards two-cards">
                {/* 1. Project Overview */}
                <article className="card">
                  <span className="card-label">01 / Project Overview</span>

                  <h3>About the Project</h3>

                  <p>
                    This project involved developing a digital workflow for
                    collecting, organizing and reviewing student feedback
                    following workshops, campus activities and student support
                    programs.
                  </p>

                  <p>
                    The idea was to make feedback easier to organize and review
                    so that program coordinators and student support teams
                    can better understand participants&apos; experiences.
                  </p>
                </article>

                {/* 2. Problem Identified */}
                <article className="card">
                  <span className="card-label">02 / Problem Identified</span>

                  <h3>Why the Workflow Was Needed</h3>

                  <p>
                    Collecting feedback is only one part of program
                    assessment. Responses also need to be organized and
                    presented in a way that makes them easier to review.
                  </p>

                  <p>
                    Without a structured process, reviewing submissions,
                    identifying patterns and following up on feedback can
                    become time-consuming.
                  </p>

                  <ul className="academic-points">
                    <li>Collecting feedback in a consistent format.</li>
                    <li>Organizing responses for easier review.</li>
                    <li>
                      Presenting program feedback in a clear visual format.
                    </li>
                  </ul>
                </article>

                {/* 3. Solution and Development */}
                <article className="card">
                  <span className="card-label">
                    03 / Solution &amp; Development
                  </span>

                  <h3>Connecting the Feedback Process</h3>

                  <p>
                    I connected several digital tools to create a workflow
                    covering feedback collection, response organization and
                    reporting.
                  </p>

                  <ul className="academic-points">
                    <li>
                      <strong>Google Forms:</strong> Collects feedback from
                      participants.
                    </li>

                    <li>
                      <strong>Google Sheets:</strong> Organizes submitted
                      responses.
                    </li>

                    <li>
                      <strong>Google Apps Script:</strong> An imported and
                      configured script supports automated feedback
                      communication and response routing.
                    </li>

                    <li>
                      <strong>Looker Studio:</strong> Presents feedback metrics
                      and individual responses in a dashboard.
                    </li>
                  </ul>
                </article>

                {/* 4. My Contribution */}
                <article className="card">
                  <span className="card-label">04 / My Contribution</span>

                  <h3>Building the Workflow</h3>

                  <p>
                    I designed the feedback workflow, connected the tools and
                    configured the process for collecting and organizing
                    responses. I also imported and configured the Apps Script
                    component and independently built the Looker Studio
                    dashboard.
                  </p>

                  <div
                    className="technology-list project-features"
                    aria-label="Technologies used"
                  >
                    <span>Google Forms</span>
                    <span>Google Sheets</span>
                    <span>Google Apps Script</span>
                    <span>Looker Studio</span>
                  </div>

                  <p>
                    The dashboard brings together program feedback metrics
                    and submitted responses to make the information easier to
                    review.
                  </p>
                </article>

                {/* 5. Testing and Evaluation */}
                <article className="card">
                  <span className="card-label">
                    05 / Testing &amp; Evaluation
                  </span>

                  <h3>Initial Workflow Testing</h3>

                  <p>
                    I tested the workflow using 12 feedback submissions to
                    check whether responses were processed successfully.
                  </p>

                  <div className="cards two-cards">
                    <div className="skill-group">
                      <h3>12</h3>
                      <p>Test Submissions</p>
                    </div>

                    <div className="skill-group">
                      <h3>11/12</h3>
                      <p>Successfully Processed</p>
                    </div>
                  </div>

                  <p>
                    This represented a 91.7% successful processing rate during
                    the initial test. The result helped identify the need to
                    improve error handling and workflow reliability.
                  </p>

                  <p>
                    This was a small pilot test and should not be interpreted
                    as a formal evaluation of institutional program outcomes.
                  </p>
                </article>

                {/* 6. Lessons and Future Improvements */}
                <article className="card">
                  <span className="card-label">
                    06 / Lessons &amp; Future Improvements
                  </span>

                  <h3>What I Learned</h3>

                  <p>
                    This project strengthened my practical understanding of
                    digital data collection, workflow coordination and
                    dashboard reporting. It also showed how organized feedback
                    can support the review of student programs and services.
                  </p>

                  <strong>Future Improvements</strong>

                  <ul className="academic-points">
                    <li>Improve error handling and response processing.</li>
                    <li>Expand testing with more participants.</li>
                    <li>
                      Compare feedback across different programs and events.
                    </li>
                    <li>Improve reporting and follow-up processes.</li>
                    <li>
                      Explore how feedback trends can inform service
                      improvements.
                    </li>
                  </ul>
                </article>
              </div>

              <div className="project-actions">
                <a
                  className="project-link"
                  href="https://docs.google.com/forms/d/e/1FAIpQLSesj9pVo9MrkRTIuR7mMZD2Tlz_Q-yHTyqQjU1u_c2KpbEHPg/viewform?usp=dialog"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Feedback Form ↗️
                </a>

                <a
                  className="project-link"
                  href="https://datastudio.google.com/u/0/reporting/6d23ebc7-8a2c-4b07-9d4c-b915cc16c662?s=qiiQ-jHM3V8"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Explore Live Dashboard ↗️
                </a>
              </div>
            </div>

            {/* LEARNING LODE STUDENT PERFORMANCE TRACKING CASE STUDY */}
            <div
              id="learning-lode-case-study"
              className="data-analysis-section"
            >
              <div className="eyebrow">Project Case Study</div>

              <h2>Learning Lode – Student Performance Tracking Application</h2>

              <p className="projects-intro">
                Using Educational Technology to Support Academic Record
                Management and Student Progress Monitoring
              </p>

              <p className="academic-meta">
                August 2026 – October 2026
              </p>

              {/* Learning Lode Screenshots */}
              <div className="case-study-gallery">
                <span className="card-label">Application Screenshots</span>

                <div
                  className="project-gallery"
                  aria-label="Learning Lode application screenshots"
                >
                  {projects[2].images.map((image, imageIndex) => (
                    <a
                      className="gallery-item"
                      href={image.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open Learning Lode screenshot ${imageIndex + 1}: ${image.alt}`}
                      key={image.src}
                    >
                      <div className="gallery-image-wrapper">
                        <img
                          src={image.src}
                          alt={image.alt}
                          loading="lazy"
                          decoding="async"
                        />

                        <span className="image-zoom">View image</span>
                      </div>

                      <span className="gallery-image-caption">
                        <span className="image-number">
                          {String(imageIndex + 1).padStart(2, '0')}
                        </span>

                        {image.alt}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="cards two-cards">
                {/* 1. Project Overview */}
                <article className="card">
                  <span className="card-label">01 / Project Overview</span>

                  <h3>About the Project</h3>

                  <p>
                    Learning Lode is a student performance tracking application
                    designed to help teachers manage academic records, record
                    assessment results and monitor students&apos; progress.
                    It follows the Ghana Education Service (GES) grading
                    system and provides separate access for teachers, students
                    and parents.
                  </p>

                  <p>
                    I developed the application to explore how technology
                    could make academic record management easier and support
                    more informed decisions about student progress.
                  </p>
                </article>

                {/* 2. Problem Identification */}
                <article className="card">
                  <span className="card-label">02 / Problem Identification</span>

                  <h3>Where the Idea Started</h3>

                  <p>
                    The idea came from my teaching practice at Ngleshie Amanfro
                    Senior High School. During this experience, I became more
                    aware of the demands involved in managing students&apos;
                    academic records, recording assessment results and
                    monitoring individual performance.
                  </p>

                  <p>
                    I recognized the importance of having accurate, organized
                    and accessible records to help teachers review students&apos;
                    progress and identify those who may need additional
                    academic support.
                  </p>

                  <ul className="academic-points">
                    <li>Organizing student assessment records and term results.</li>
                    <li>Making individual student progress easier to review.</li>
                    <li>
                      Helping teachers identify students who may need
                      additional academic attention.
                    </li>
                  </ul>
                </article>

                {/* 3. Proposed Solution */}
                <article className="card">
                  <span className="card-label">03 / Proposed Solution</span>

                  <h3>A Digital Academic Tracking Platform</h3>

                  <p>
                    I developed Learning Lode as a centralized platform for
                    managing student academic information.
                  </p>

                  <p>
                    The application provides separate access for teachers,
                    students and parents. It supports the recording of
                    continuous assessment scores and term results, while
                    automated calculations help organize grades and generate
                    performance summaries.
                  </p>

                  <p>
                    The aim is to make academic information easier to manage
                    and more useful for monitoring students&apos; progress.
                  </p>
                </article>

                {/* 4. Development and Technology */}
                <article className="card">
                  <span className="card-label">
                    04 / Development &amp; Technology
                  </span>

                  <h3>From Educational Challenge to Application</h3>

                  <p>
                    I developed the application using React, TypeScript and
                    Vite, with Firebase supporting authentication and data
                    management.
                  </p>

                  <div
                    className="technology-list project-features"
                    aria-label="Learning Lode technologies"
                  >
                    <span>React</span>
                    <span>TypeScript</span>
                    <span>Vite</span>
                    <span>Firebase</span>
                  </div>

                  <p>
                    The development process involved building the application
                    interface, implementing role-based access, structuring
                    academic records and developing features for grade
                    calculations and performance summaries.
                  </p>
                </article>

                {/* 5. Features and Teacher Feedback */}
                <article className="card">
                  <span className="card-label">
                    05 / Features &amp; Teacher Feedback
                  </span>

                  <h3>Application Features</h3>

                  <ul className="academic-points">
                    <li>
                      <strong>Role-Based Access:</strong> Separate access for
                      teachers, students and parents.
                    </li>

                    <li>
                      <strong>Academic Records:</strong> Recording continuous
                      assessment scores and term results.
                    </li>

                    <li>
                      <strong>Automated Grading:</strong> Grade calculations
                      based on the GES grading system.
                    </li>

                    <li>
                      <strong>Performance Analytics:</strong> Academic
                      summaries to support progress monitoring.
                    </li>
                  </ul>

                  <h4>Teacher Feedback</h4>

                  <p>
                    After developing the application, I shared it with teachers
                    I knew to gather feedback on its usability and practical
                    relevance.
                  </p>

                  <p>
                    They appreciated having student records organized in one
                    place, highlighted the value of monitoring academic
                    progress and emphasized the need for straightforward
                    assessment management.
                  </p>

                  <p>
                    They also recognized the potential to improve communication
                    between teachers, students and parents, and recommended
                    presenting important academic information through a clear
                    and easy-to-understand dashboard.
                  </p>
                </article>

                {/* 6. Lessons and Future Improvements */}
                <article className="card">
                  <span className="card-label">
                    06 / Lessons &amp; Future Improvements
                  </span>

                  <h3>What I Learned</h3>

                  <p>
                    The project strengthened my understanding of how technology
                    can support educational administration and student
                    development. I learned that an effective academic tracking
                    system should do more than store grades; it should help
                    teachers understand student progress and identify areas
                    where additional support may be needed.
                  </p>

                  <strong>Future Improvements</strong>

                  <ul className="academic-points">
                    <li>Develop more detailed academic performance reports.</li>
                    <li>Improve the presentation of performance trends.</li>
                    <li>
                      Expand communication features for teachers, students
                      and parents.
                    </li>
                    <li>
                      Gather feedback from more teachers, students and parents.
                    </li>
                  </ul>
                </article>
              </div>

              <div className="project-actions">
                <a
                  className="project-link"
                  href="https://learning-lode-app.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Explore Live Learning Lode Demo ↗️
                </a>
              </div>
            </div>

            {/* AUTOMATED STUDENT SERVICE REQUEST WORKFLOW CASE STUDY */}
            <div
              id="student-service-workflow-case-study"
              className="data-analysis-section"
            >
              <div className="eyebrow">Project Case Study</div>

              <h2>Automated Student Service Request Workflow</h2>

              <p className="projects-intro">
                Using Digital Workflow Automation to Improve Student Service
                Coordination
              </p>

              {/* Student Service Request Screenshots */}
              <div className="case-study-gallery">
                <span className="card-label">Workflow Screenshots</span>

                <div
                  className="project-gallery"
                  aria-label="Student service request workflow screenshots"
                >
                  {projects[3].images.map((image, imageIndex) => (
                    <a
                      className="gallery-item"
                      href={image.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open service request screenshot ${imageIndex + 1}: ${image.alt}`}
                      key={image.src}
                    >
                      <div className="gallery-image-wrapper">
                        <img
                          src={image.src}
                          alt={image.alt}
                          loading="lazy"
                          decoding="async"
                        />

                        <span className="image-zoom">View image</span>
                      </div>

                      <span className="gallery-image-caption">
                        <span className="image-number">
                          {String(imageIndex + 1).padStart(2, '0')}
                        </span>

                        {image.alt}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="cards two-cards">
                {/* 1. Project Overview */}
                <article className="card">
                  <span className="card-label">01 / Project Overview</span>

                  <h3>About the Project</h3>

                  <p>
                    The Automated Student Service Request Workflow is a
                    prototype designed to simplify how students submit
                    requests and how administrative teams organize and follow
                    up on them. It uses a digital form, Google Sheets and
                    Google Apps Script to collect requests, organize
                    submissions and automate email confirmations.
                  </p>
                </article>

                {/* 2. Problem Identified */}
                <article className="card">
                  <span className="card-label">02 / Problem Identified</span>

                  <h3>Understanding the Administrative Challenge</h3>

                  <p>
                    Managing student requests through informal messages or
                    paper-based processes can make it difficult to organize
                    submissions, monitor pending requests and ensure
                    appropriate follow-up.
                  </p>

                  <ul className="academic-points">
                    <li>Organizing incoming student requests.</li>
                    <li>Keeping track of submitted requests.</li>
                    <li>Monitoring requests that require follow-up.</li>
                    <li>
                      Supporting communication between students and service
                      offices.
                    </li>
                  </ul>
                </article>

                {/* 3. Proposed Solution */}
                <article className="card">
                  <span className="card-label">03 / Proposed Solution</span>

                  <h3>A Digital Request Process</h3>

                  <p>
                    I created a digital request process that allows students
                    to submit requests, captures the information for organized
                    tracking and provides an acknowledgement of successful
                    submission.
                  </p>

                  <p>
                    The aim was to make the request process more structured
                    and improve visibility over submitted requests.
                  </p>
                </article>

                {/* 4. Development and Technology */}
                <article className="card">
                  <span className="card-label">
                    04 / Development &amp; Technology
                  </span>

                  <h3>Building the Workflow</h3>

                  <p>
                    I connected three tools to build the workflow and support
                    the handling of student service requests.
                  </p>

                  <ul className="academic-points">
                    <li>
                      <strong>Zapier:</strong> Automated the movement of
                      request information through the workflow.
                    </li>

                    <li>
                      <strong>Google Sheets:</strong> Captured and organized
                      submitted requests for tracking and review.
                    </li>

                    <li>
                      <strong>Google Apps Script:</strong> Supported custom
                      automation within the process.
                    </li>
                  </ul>

                  <div
                    className="technology-list project-features"
                    aria-label="Technologies used"
                  >
                    <span>Zapier</span>
                    <span>Google Sheets</span>
                    <span>Google Apps Script</span>
                  </div>
                </article>

                {/* 5. Testing and Evaluation */}
                <article className="card">
                  <span className="card-label">
                    05 / Testing &amp; Evaluation
                  </span>

                  <h3>Initial User Testing</h3>

                  <p>
                    I tested the prototype with 14 users to explore its
                    usability and practical application in organizing student
                    service requests.
                  </p>

                  <div className="cards two-cards">
                    <div className="skill-group">
                      <h3>14</h3>
                      <p>Test Users</p>
                    </div>
                  </div>

                  <p>
                    This was an initial pilot rather than a formal evaluation
                    of institutional service delivery outcomes.
                  </p>
                </article>

                {/* 6. Lessons and Future Improvements */}
                <article className="card">
                  <span className="card-label">
                    06 / Lessons &amp; Future Improvements
                  </span>

                  <h3>What I Learned</h3>

                  <p>
                    The project strengthened my understanding of how workflow
                    automation can support administrative coordination and
                    service delivery. It also reinforced the importance of
                    designing digital processes around users&apos; needs and
                    making requests easier to organize and monitor.
                  </p>

                  <strong>Future Improvements</strong>

                  <ul className="academic-points">
                    <li>Introduce clearer request status tracking.</li>
                    <li>Improve follow-up and notification processes.</li>
                    <li>Explore request categorization and prioritization.</li>
                    <li>Expand testing with more users.</li>
                    <li>
                      Explore reporting features to monitor request patterns
                      and processing progress.
                    </li>
                  </ul>
                </article>
              </div>

              <div className="project-actions">
                <a
                  className="project-link"
                  href="https://cmt0jjy7m002iuog4b30r0qac.zapier.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Explore Live Request Form ↗️
                </a>
              </div>
            </div>

            {/* BUSINESS SALES ANALYSIS CASE STUDY */}
            <div className="data-analysis-section">
              <div className="eyebrow">Data &amp; Analytics</div>

              <h2>Business Sales Analysis</h2>

              <p className="projects-intro">
                Exploring Product Performance, Revenue Trends and Regional
                Contributions Using Python
              </p>

              <p className="academic-meta">2026</p>

              <article className="card project-card">
                <div className="project-heading">
                  <span className="project-type-badge">Python Project</span>

                  <h3>Sales Performance Analysis</h3>
                </div>

                {/* Project Objective */}
                <div className="research-detail">
                  <h4>Project Overview &amp; Objective</h4>

                  <p>
                    This project examined sales performance using 50 sample
                    transactions from a fictional Ghanaian electronics and
                    accessories business. The analysis focused on understanding
                    how revenue was distributed across products and regions,
                    and how sales performance changed over the months.
                  </p>

                  <p>
                    The objective was to gain practical experience in using
                    Python to organize transaction data, calculate revenue,
                    identify patterns and communicate findings through
                    visualizations.
                  </p>
                </div>

                {/* Tools */}
                <div className="research-detail">
                  <h4>Tools Used</h4>

                  <div
                    className="technology-list project-features"
                    aria-label="Project tools"
                  >
                    <span>Python</span>
                    <span>Pandas</span>
                    <span>Matplotlib</span>
                  </div>
                </div>

                {/* Methodology */}
                <div className="research-detail">
                  <h4>Analysis Process</h4>

                  <ul className="academic-points">
                    <li>
                      Imported and organized the transaction dataset using
                      Pandas.
                    </li>

                    <li>
                      Calculated transaction revenue using quantity multiplied
                      by unit price.
                    </li>

                    <li>
                      Grouped sales data by product, region and month to examine
                      revenue patterns.
                    </li>

                    <li>
                      Calculated product revenue contributions relative to
                      total revenue.
                    </li>

                    <li>
                      Used Matplotlib to create charts showing product
                      performance, regional revenue and monthly sales trends.
                    </li>
                  </ul>
                </div>

                {/* Key Findings */}
                <div className="research-detail">
                  <h4>Key Findings</h4>

                  <ul className="academic-points">
                    <li>
                      Laptops accounted for approximately 55.24% of total
                      revenue, making them the largest product contributor in
                      the sample.
                    </li>

                    <li>
                      Monitors contributed approximately 24.55% of total
                      revenue.
                    </li>

                    <li>
                      April recorded the highest monthly revenue in the sample,
                      while January recorded the lowest.
                    </li>
                  </ul>

                  <p>
                    These findings illustrate how transaction data can be
                    summarized to identify product contributions and changes
                    in monthly revenue.
                  </p>
                </div>

                {/* Limitations */}
                <div className="research-detail">
                  <h4>Dataset &amp; Limitations</h4>

                  <p>
                    The analysis used a fictional dataset containing 50 sample
                    transactions created for learning purposes. The findings
                    demonstrate the application of basic data analysis
                    techniques and should not be interpreted as actual market
                    performance or evidence of wider consumer purchasing
                    behaviour.
                  </p>
                </div>

                {/* Charts */}
                <span className="card-label">Analysis Charts</span>

                <div
                  className="project-gallery"
                  aria-label="Business Sales Analysis charts"
                >
                  {salesAnalysisImages.map((image, imageIndex) => (
                    <a
                      className="gallery-item"
                      href={image.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open chart ${imageIndex + 1}: ${image.alt}`}
                      key={image.src}
                    >
                      <div className="gallery-image-wrapper">
                        <img
                          src={image.src}
                          alt={image.alt}
                          loading="lazy"
                          decoding="async"
                        />

                        <span className="image-zoom">View chart</span>
                      </div>

                      <span className="gallery-image-caption">
                        <span className="image-number">
                          {String(imageIndex + 1).padStart(2, '0')}
                        </span>

                        {image.alt}
                      </span>
                    </a>
                  ))}
                </div>

                <div className="project-actions">
                  <a
                    className="project-link"
                    href="https://github.com/G-TechFred/business-sales-analysis-python"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View GitHub Project ↗️
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Research and Academic Background */}
        <section id="research" className="section">
          <div className="container">
            <div className="eyebrow">Academic Background</div>

            <h2>Research &amp; Academic Background</h2>

            <div className="cards two-cards">
              <article className="card">
                <span className="card-label">Qualification</span>

                <h3>Bachelor of Education in Business Management</h3>

                <p className="academic-meta">
                  University of Cape Coast • Second Class Honours (Upper
                  Division), 2024
                </p>

                <p>
                  Combined business administration coursework with
                  pedagogical training, building a foundation in business
                  education, teaching practice and student learning. The
                  program also provided experience in research methods,
                  assessment and educational administration.
                </p>

                <ul className="academic-points">
                  <li>Business Management education and classroom instruction</li>
                  <li>Student learning, assessment and engagement</li>
                  <li>Research methods, data collection and SPSS analysis</li>
                  <li>Educational administration and management</li>
                </ul>
              </article>

              <article className="card research-study-card">
                <span className="card-label">Undergraduate Research</span>

                <h3>
                  Business Management Teachers&apos; Classroom Management
                  Styles and Students&apos; Engagement
                </h3>

                <p className="academic-meta">
                  University of Cape Coast • March – July 2024
                </p>

                <div className="research-details research-findings">
                  <section className="research-detail">
                    <h4>Research Overview</h4>

                    <p>
                      This study examined the relationship between Business
                      Management teachers&apos; classroom management styles and
                      students&apos; engagement across nine senior high schools
                      in the Cape Coast Metropolis. Data were collected using
                      a 20-item structured questionnaire administered to 18
                      Business Management teachers. The responses were
                      analyzed in SPSS using descriptive statistics and
                      Pearson correlation.
                    </p>
                  </section>

                  <section className="research-detail">
                    <h4>Key Findings</h4>

                    <ul>
                      <li>
                        Teachers reported using democratic practices, including
                        valuing students&apos; opinions, encouraging
                        participation and promoting group discussions.
                      </li>

                      <li>
                        Teachers generally reported high levels of student
                        engagement during lessons.
                      </li>

                      <li>
                        A strong positive relationship was found between
                        classroom management styles and student engagement
                        (r = .736, p = .001).
                      </li>

                      <li>
                        The squared correlation corresponds to approximately
                        54.2% shared variance. This indicates an association,
                        not a causal relationship.
                      </li>
                    </ul>
                  </section>
                </div>

                <div className="research-buttons">
                  <a
                    href="/Godfred_Mensah_Undergraduate_Research_Summary.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button primary"
                  >
                    View Research Summary ↗️
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section">
          <div className="container">
            <div className="eyebrow">Expertise</div>

            <h2>Skills &amp; Competencies</h2>

            <div className="skills-grid">
              <div className="skill-group">
                <h3>Data Analysis &amp; Reporting</h3>

                <p>
                  Python fundamentals, Pandas, SPSS, Excel, Tableau, Power BI,
                  Looker Studio, survey design, data collection, quantitative
                  analysis and data visualization.
                </p>
              </div>

              <div className="skill-group">
                <h3>Educational &amp; Administrative Systems</h3>

                <p>
                  Administrative coordination, records management, student
                  guidance, academic support, program assessment,
                  documentation and operational reporting.
                </p>
              </div>

              <div className="skill-group">
                <h3>Technology &amp; Application Prototyping</h3>

                <p>
                  React, TypeScript, Firebase, Supabase, GitHub, Vercel, VS
                  Code and application prototyping.
                </p>
              </div>

              <div className="skill-group">
                <h3>Digital Tools &amp; Workflow Automation</h3>

                <p>
                  Microsoft 365, Google Workspace, Google Apps Script, Zapier,
                  digital forms, workflow management and process tracking.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Certifications and Professional Development */}
        <section
          id="certifications"
          className="section light-section"
        >
          <div className="container">
            <div className="eyebrow">Professional Development</div>

            <h2>Certifications &amp; Training</h2>

            <p className="projects-intro">
              Completed professional certifications and learning programs
              that support my analytical, administrative, communication and
              technology skills.
            </p>

            {/* TTA-Africa Python Certificate */}
            <div className="certificate-card">
              <div className="eyebrow">Technical Training Certificate</div>

              <a
                href="https://ttaafrica.com/certificates/TTA-HS62-EVRT"
                target="_blank"
                rel="noopener noreferrer"
                className="certificate-image-link"
                aria-label="Open TTA-Africa Python certificate verification"
              >
                <img
                  src="/TTA-Africa-Python-Certificate.png"
                  alt="TTA-Africa Python training certificate"
                  className="certificate-image"
                  loading="lazy"
                  decoding="async"
                />
              </a>

              <div className="certificate-details">
                <h3>Python Programming Training</h3>

                <p>TTA-Africa</p>

                <a
                  href="https://ttaafrica.com/certificates/TTA-HS62-EVRT"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button primary"
                >
                  Verify Certificate ↗️
                </a>
              </div>
            </div>

            {/* HubSpot Certification */}
            <div className="certificate-card">
              <div className="eyebrow">Professional Certification</div>

              <a
                href="https://app-eu1.hubspot.com/academy/achievements/jzj4fsg0/en/1/godfred-mensah/service-hub-software-certified"
                target="_blank"
                rel="noopener noreferrer"
                className="certificate-image-link"
                aria-label="Open HubSpot certificate verification"
              >
                <img
                  src="/HubSpot-Certificate.png"
                  alt="HubSpot Service Hub Software Certification"
                  className="certificate-image"
                  loading="lazy"
                  decoding="async"
                />
              </a>

              <div className="certificate-details">
                <h3>Service Hub Software Certification</h3>

                <p>HubSpot Academy | October 2026</p>

                <a
                  href="https://app-eu1.hubspot.com/academy/achievements/jzj4fsg0/en/1/godfred-mensah/service-hub-software-certified"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button primary"
                >
                  Preview Certificate ↗️
                </a>
              </div>
            </div>

            {/* Microsoft Learn Module */}
            <div className="certificate-card">
              <div className="eyebrow">Completed Learning Module</div>

              <div className="certificate-details">
                <h3>
                  Build Cybersecurity Resilience in K-12 Classrooms
                </h3>

                <p>Microsoft Learn</p>

                <a
                  href="https://learn.microsoft.com/en-us/users/godfredmensah-2173/achievements/xpwtk6ty"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button primary"
                >
                  View Completed Module ↗️
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section">
          <div className="container">
            <h2>Let&apos;s Connect</h2>

            <p className="contact-text">
              Whether you are interested in discussing educational
              administration, student support, research, data analysis,
              technology solutions or professional opportunities, I would
              be glad to connect.
            </p>

            <div className="contact-links">
              <a
                href="mailto:godfredmens78@gmail.com"
                className="contact-button email-button"
              >
                Send Email
              </a>

              <a
                href="https://github.com/G-TechFred"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-button github-button"
              >
                GitHub Profile
              </a>

              <a
                href="https://www.linkedin.com/in/godfred-mensah1/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-button linkedin-button"
              >
                LinkedIn Profile
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer>
        <div className="container">
          <p>©️ 2026 Godfred Mensah. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
