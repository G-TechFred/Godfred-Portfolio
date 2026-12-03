import './index.css';

const projects = [
  {
    title: 'First-Year Student Mentorship & Peer Advising Platform',
    badge: 'Pilot',
    description:
      'Developed a peer mentorship initiative designed to help first-year students adjust to university life through structured guidance and support from senior students. The initiative focuses on student transition, academic adjustment, peer relationships and access to campus resources. It provides a framework for matching students with mentors based on academic interests and career goals while supporting mentorship coordination, student engagement and feedback to strengthen the overall student experience.',
    links: [
      { label: 'Quick Demo', href: 'https://campus-connect-ten-tau.vercel.app/' },
    ],
    features: [
      'Peer Mentorship',
      'Student Development',
      'Student Support',
      'Student Engagement',
    ],
    images: [
      { src: '/mentorship-dashboard.jpg', alt: 'Mentorship platform dashboard' },
      { src: '/mentorship-2.jpg', alt: 'Mentorship platform interface' },
      { src: '/mentorship-3.jpg', alt: 'Mentor matching interface' },
      { src: '/mentorship-4.jpg', alt: 'Mentorship tracking interface' },
    ],
  },
  {
    title: 'Student Affairs Program Assessment & Feedback Pipeline',
    badge: 'Pilot',
    description:
      'Developed a structured feedback process to gather and review students experiences after workshops, campus activities and student support programs. The project focuses on understanding student satisfaction, identifying areas for improvement and using student feedback to inform future program planning. It demonstrates how systematic feedback collection and program assessment can help student affairs professionals evaluate activities, respond to student needs and improve the overall campus experience.',
    links: [
      {
        label: 'View Student Feedback Form',
        href: 'https://docs.google.com/forms/d/e/1FAIpQLSesj9pVo9MrkRTIuR7mMZD2Tlz_Q-yHTyqQjU1u_c2KpbEHPg/viewform?usp=publish-editor',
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
      { src: '/survey-1.jpg', alt: 'Student feedback survey' },
      { src: '/survey-2.jpg', alt: 'Survey response collection' },
      { src: '/survey-3.jpg', alt: 'Student feedback data' },
      { src: '/survey-4.jpg', alt: 'Program assessment report' },
    ],
  },
  {
    title: 'Automated Student Service Request Workflow',
    badge: 'Pilot',
    description:
      'Created a digital service request workflow to help student support offices handle requests and respond to students much faster. Tested the system with 14 users to see how automated tracking can improve student services, reduce office delays, and streamline departmental communication.',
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
      'Process Optimization',
    ],
    images: [
      { src: '/request-workflow.jpg', alt: 'Service request workflow overview' },
      { src: '/request-2.jpg', alt: 'Student service request form' },
      { src: '/request-3.jpg', alt: 'Student service request records' },
      { src: '/request-4.jpg', alt: 'Request processing workflow' },
    ],
  },
  {
    title: 'Student Performance Tracking Application',
    badge: 'Demo',
    description:
      'Built a web application to help educators record continuous assessments and term results to monitor student progress. The platform helps organize student records, track academic milestones, and support data-driven student success and retention initiatives.',
    links: [
      { label: 'Live Demo', href: 'https://learning-lode-app.vercel.app/' },
    ],
    features: [
      'Assessment',
      'Progress Monitoring',
      'Evaluation',
      'Records Management',
    ],
    images: [
      { src: '/tracker-app.jpg', alt: 'Student performance tracking dashboard' },
      { src: '/tracker-2.jpg', alt: 'Student records interface' },
      { src: '/tracker-3.jpg', alt: 'Student assessment results' },
      { src: '/tracker-4.jpg', alt: 'Student progress report' },
    ],
  },
];

const salesAnalysisImages = [
  {
    src: '/business-sales-analysis/revenue_by_product.png',
    alt: 'Revenue by Product chart',
  },
  {
    src: '/business-sales-analysis/revenue_by_region.png',
    alt: 'Revenue by Region chart',
  },
  {
    src: '/business-sales-analysis/monthly_revenue.png',
    alt: 'Monthly Revenue chart',
  },
  {
    src: '/business-sales-analysis/monthly_revenue_growth.png',
    alt: 'Monthly Revenue Growth chart',
  },
];

export default function App() {
  return (
    <div className="app-container">
      {/* Navigation */}
      <nav className="navbar">
        <div className="container nav-content">
          <div className="logo">Godfred Mensah</div>
          <div className="nav-links">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#research">Research</a>
            <a href="#skills">Skills</a>
            <a href="#certifications">Certifications</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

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
            I am an Administrative Professional and Educator with over two
            years of experience improving institutional workflows, records
            management and student support. At the heart of my work is a
            simple goal: building people-centered processes and support
            systems that remove barriers and help students and teams thrive.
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
            <div className="card">
              <span className="card-label">BUILD The Company</span>
              <h3>Administrative Assistant</h3>
              <p>
                Support administrative and operational activities through
                records management, data entry, project tracking, documentation,
                and follow-up on pending tasks. Assist with preparing
                operational updates and summaries for management.
              </p>
            </div>
            <div className="card">
              <span className="card-label">
                Controller &amp; Accountant-General&apos;s Department
              </span>
              <h3>Administrative Support – Pensions Computation Unit</h3>
              <p>
                Supported pension administration by calculating 24+ pension
                benefits, maintaining records for 30+ confidential personnel
                files, checking documentation for accuracy, and following up
                on pending requests to support timely processing.
              </p>
            </div>
            <div className="card">
              <span className="card-label">
                Ngleshie Amanfro Senior High School
              </span>
              <h3>Business Management Teaching Practicum</h3>
              <p>
                Delivered Business Management lessons, assessed student
                learning, and provided individual academic guidance. Also
                supported final-year students with information about
                university admission requirements, programme choices, and
                campus expectations.
              </p>
            </div>
            <div className="card">
              <span className="card-label">Omega Schools Franchise Ltd</span>
              <h3>ICT Tutor</h3>
              <p>
                Provided ICT instruction and practical computer learning
                support, helping students develop foundational digital
                literacy and computer skills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section light-section projects-section">
        <div className="container">
          <div className="eyebrow">Innovation</div>
          <h2>Featured Projects</h2>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="card project-card" key={project.title}>
                <div className="project-heading">
                  <span className="project-type-badge">{project.badge}</span>
                  <h3>{project.title}</h3>
                </div>
                <p className="project-description">{project.description}</p>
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
                </div>
                <div
                  className="technology-list project-features"
                  aria-label="Project features"
                >
                  {project.features.map((feature) => (
                    <span key={feature}>{feature}</span>
                  ))}
                </div>
                <span className="card-label">Project Screenshots</span>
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
              </article>
            ))}
          </div>

          {/* Data Analysis Section */}
          <div className="data-analysis-section">
            <h2>Data Analysis</h2>
            <article className="card project-card">
              <div className="project-heading">
                <span className="project-type-badge">Python Project</span>
                <h3>Business Sales Analysis</h3>
              </div>
              <p className="project-description">
                A Python project analysing sales performance, revenue trends
                and regional contributions using 50 sample sales transactions
                from a fictional Ghanaian electronics and accessories business.
              </p>
              <div
                className="technology-list project-features"
                aria-label="Project tools"
              >
                <span>Python</span>
                <span>Pandas</span>
                <span>Matplotlib</span>
              </div>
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
                  View Project
                  <span aria-hidden="true">↗️</span>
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
                Combined core business administration coursework with
                pedagogical training, building a foundation in business
                education, teaching practice, and student learning while
                preparing for roles in management, educational leadership, and
                organizational operations.
              </p>
              <ul className="academic-points">
                <li>Business Management education and classroom instruction</li>
                <li>Student learning, assessment, and engagement</li>
                <li>Research methods, data collection, and SPSS analysis</li>
              </ul>
            </article>

            <article className="card research-study-card">
              <span className="card-label">Undergraduate Research</span>
              <h3>
                Classroom Management Style &amp; Students&apos; Engagement
              </h3>
              <div className="research-details research-findings">
                <section className="research-detail">
                  <h4>Research Overview</h4>
                  <p>
                    This study examined the relationship between Business
                    Management teachers&apos; classroom management styles and
                    students&apos; engagement across 9 senior high schools in
                    the Cape Coast Metropolis. Using a 20-item structured
                    questionnaire administered to 18 Business Management
                    teachers, the data were analyzed in SPSS using descriptive
                    statistics and Pearson correlation.
                  </p>
                </section>
                <section className="research-detail">
                  <h4>Key Findings</h4>
                  <ul>
                    <li>
                      Teachers reported using democratic practices, including
                      valuing students&apos; opinions, encouraging participation,
                      and promoting group discussions.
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
                      The correlation suggests classroom management style was
                      associated with approximately 54.2% of the variation in
                      reported student engagement.
                    </li>
                  </ul>
                </section>
              </div>

              {/* Research Summary PDF */}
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
              <h3>Data &amp; Analytics</h3>
              <p>
                SPSS, Excel, Tableau, Power BI, Looker Studio, survey design,
                data collection, quantitative analysis, and reporting.
              </p>
            </div>
            <div className="skill-group">
              <h3>Technology &amp; Application Development</h3>
              <p>
                React, JavaScript, TypeScript, Python, Firebase, Supabase,
                GitHub, VS Code, and application prototyping.
              </p>
            </div>
            <div className="skill-group">
              <h3>Management &amp; Research</h3>
              <p>
                Administrative coordination, records management, research
                methods, student guidance, academic support, and programme
                assessment.
              </p>
            </div>
            <div className="skill-group">
              <h3>Digital Tools &amp; Workflow</h3>
              <p>
                Microsoft 365, Google Workspace, Google Apps Script, Zapier,
                and digital workflow management.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Professional Development */}
      <section id="certifications" className="section light-section">
        <div className="container">
          <div className="eyebrow">Professional Development</div>
          <h2>Certifications &amp; Training</h2>
          <p className="projects-intro">
            Professional certifications and completed learning programmes
            that support my administrative, communication, and technology
            skills.
          </p>

          {/* The Tech Advantage - Africa (TTA - Africa) Python Certificate */}
          <div className="certificate-card">
            <div className="eyebrow">Technical Training Certificate</div>
            <a
              href="https://ttaafrica.com/certificates/TTA-HS62-EVRT"
              target="_blank"
              rel="noopener noreferrer"
              className="certificate-image-link"
            >
              <img
                src="/TTA-Africa-Python-Certificate.png"
                alt="The Tech Advantage - Africa (TTA - Africa) Python training certificate"
                className="certificate-image"
                loading="lazy"
              />
            </a>
            <div className="certificate-details">
              <h3>Python Programming Training</h3>
              <p>The Tech Advantage - Africa (TTA - Africa)</p>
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
            >
              <img
                src="/HubSpot-Certificate.png"
                alt="HubSpot Service Hub Software Certification"
                className="certificate-image"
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
            Whether you are interested in discussing management research,
            student support, data analysis, technology solutions, or
            professional opportunities, I would be glad to connect.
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

      {/* Footer */}
      <footer>
        <div className="container">
          <p>©️ 2026 Godfred Mensah. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}