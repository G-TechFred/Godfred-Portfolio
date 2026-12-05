import './index.css';

const projects = [
  {
    title: 'Campus Connect: First-Year Student Peer-Support Platform',
    badge: 'Featured Project',
    date: 'October 2026',
    description:
      'A digital peer-support prototype exploring how first-year university students can connect with experienced students based on academic programmes and career interests. The project focuses on student transition, peer guidance and access to support within the university community.',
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
      'Developed a student feedback and programme assessment workflow connecting Google Forms and Google Sheets with a Looker Studio dashboard. It supports the collection, organization and review of student experiences after workshops, campus activities and student support programmes, demonstrating how feedback can inform programme evaluation and service improvement.',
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
      'Programme Evaluation',
      'Student Feedback',
      'Looker Studio',
    ],
    images: [
      { src: '/survey-1.jpg', alt: 'Student feedback survey' },
      { src: '/survey-2.jpg', alt: 'Survey response collection' },
      { src: '/survey-3.jpg', alt: 'Student feedback data' },
      { src: '/survey-4.jpg', alt: 'Programme assessment report' },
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
        alt: 'Student performance tracking dashboard',
      },
      { src: '/tracker-2.jpg', alt: 'Student records interface' },
      { src: '/tracker-3.jpg', alt: 'Student assessment results' },
      { src: '/tracker-4.jpg', alt: 'Student progress report' },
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
        alt: 'Service request workflow overview',
      },
      { src: '/request-2.jpg', alt: 'Student service request form' },
      { src: '/request-3.jpg', alt: 'Student service request records' },
      { src: '/request-4.jpg', alt: 'Request processing workflow' },
    ],
  },
];

const campusConnectImages = [
  {
    src: '/mentorship-dashboard.jpg',
    alt: 'Campus Connect dashboard',
  },
  {
    src: '/mentorship-2.jpg',
    alt: 'Campus Connect platform interface',
  },
  {
    src: '/mentorship-3.jpg',
    alt: 'Campus Connect mentor matching interface',
  },
  {
    src: '/mentorship-4.jpg',
    alt: 'Campus Connect mentorship tracking interface',
  },
];

const salesAnalysisImages = [
  {
    src: '/business-sales-analysis/revenue_by_product.png',
    alt: 'Revenue by product chart',
  },
  {
    src: '/business-sales-analysis/revenue_by_region.png',
    alt: 'Revenue by region chart',
  },
  {
    src: '/business-sales-analysis/monthly_revenue.png',
    alt: 'Monthly revenue chart',
  },
  {
    src: '/business-sales-analysis/monthly_revenue_growth.png',
    alt: 'Monthly revenue growth chart',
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
                  university admission requirements, programme choices, fees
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

                    {projectIndex === 0 && (
                      <a
                        className="project-link"
                        href="#campus-connect-case-study"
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

                  {project.images.length > 0 && (
                    <>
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
                    experienced students based on academic programmes and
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
                      connections based on academic programmes and career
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
                  <span className="card-label">05 / Testing &amp; Evaluation</span>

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
                  programme also provided experience in research methods,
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
                  guidance, academic support, programme assessment,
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
              Completed professional certifications and learning programmes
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
          <p>© 2026 Godfred Mensah. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}