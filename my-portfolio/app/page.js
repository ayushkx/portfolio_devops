"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const navItems = [
  { label: "ABOUT", href: "#about" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "PROJECTS", href: "#projects" },
  { label: "CONTACT", href: "#contact" },
];

const metrics = [
  { value: "12", label: "E2E automations" },
  { value: "$55K+", label: "annual savings" },
  { value: "4.5K+", label: "manual hours saved yearly" },
  { value: "20+", label: "playbooks" },
];

const projects = [
  {
    title: "Infrastructure Automation for NetApp Storage",
    stack: "Ansible / Python / NetApp REST API / ServiceNow",
    description:
      "Monitors aggregates against an 85% utilization threshold and automates volume expansion, volume moves, snapshot cleanup, and ServiceNow alerts. Includes JSON parsing, conditional logic, retries, and structured error handling.",
    result: "$30K+ saved and 3,000+ hours annually",
  },
  {
    title: "CI/CD Pipeline and Scalable Web App on AWS",
    stack: "Jenkins / Maven / AWS / Tomcat / Java",
    description:
      "Builds and packages a Java application with Maven, uploads artifacts to S3, and deploys through Elastic Beanstalk. The app uses RDS for MySQL, ElastiCache, and ActiveMQ, with EC2 Auto Scaling behind a load balancer.",
    result: "Elastic Beanstalk scaling from 2 to 4 instances",
  },
];

const experienceHighlights = [
  "Provision AWS infrastructure with Terraform, including EC2, VPCs, subnets, route tables, security groups, EBS, and S3.",
  "Support on-premises to AWS migrations and decommissioning, and manage IAM access through role based groups and policies.",
  "Develop 20+ Ansible playbooks and PowerShell scripts across Windows, Linux, VMware, backup, and NetApp environments.",
  "Connect Ansible Tower and ServiceNow for API driven ticket updates, validation, reporting, and team notifications.",
  "Build Docker images and Compose setups; work with Kubernetes manifests, Helm charts, Jenkins pipelines, and AWS deployments.",
  "Use CloudWatch and Dynatrace for infrastructure monitoring, and troubleshoot issues across Linux, VMware, ServiceNow, NetApp, and automation systems.",
];

const skillGroups = [
  {
    title: "Automation",
    items: ["Ansible", "Ansible Tower", "Terraform", "YAML", "JSON"],
  },
  {
    title: "AWS",
    items: ["EC2", "VPC", "S3", "IAM", "EBS", "RDS", "ECR", "CloudWatch"],
  },
  {
    title: "CI/CD & Containers",
    items: ["Jenkins", "Maven", "GitHub Actions", "Docker", "Kubernetes", "Helm"],
  },
  {
    title: "Scripting & Monitoring",
    items: ["Python", "Bash", "PowerShell", "Dynatrace", "Prometheus", "Grafana"],
  },
  {
    title: "Platforms & Enterprise",
    items: ["Linux", "Windows Server", "VMware", "NetApp ONTAP", "ServiceNow", "REST APIs", "Git"],
  },
];

const awards = [
  "AWS Certified Solutions Architect - Associate",
  "Microsoft Azure Fundamentals (AZ-900)",
  "Automation of the Quarter - OND'24, HCLTech",
  "Certificate of Appreciation - JFM'25, HCLTech",
  "Silver Jewel Award - HCLTech",
];

const terminalLines = [
  "$ whoami",
  "Ayush Kushwaha",

  "$ current_role",
  "Analyst - Cloud & DevOps @ HCLTech",

  "$ skills",
  "AWS Terraform Ansible Jenkins Docker Kubernetes",

  "$ experience",
  "Cloud infrastructure + enterprise automation",

  "$ based_in",
  "Noida, India",
];

export default function Portfolio() {
  const [displayedLines, setDisplayedLines] = useState([]);
  const [currentLine, setCurrentLine] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {

    if (lineIndex >= terminalLines.length) {

      const timeout = setTimeout(() => {
        setDisplayedLines([]);
        setCurrentLine("");
        setLineIndex(0);
        setCharIndex(0);
      }, 2000);

      return () => clearTimeout(timeout);
    }

    const currentText = terminalLines[lineIndex];

    if (charIndex < currentText.length) {

      const timeout = setTimeout(() => {
        setCurrentLine((prev) => prev + currentText[charIndex]);
        setCharIndex((prev) => prev + 1);
      }, 45);

      return () => clearTimeout(timeout);

    } else {

      const timeout = setTimeout(() => {

        setDisplayedLines((prev) => [...prev, currentText]);

        setCurrentLine("");

        setCharIndex(0);

        setLineIndex((prev) => prev + 1);

      }, 450);

      return () => clearTimeout(timeout);
    }

  }, [charIndex, lineIndex]);
  return (
    <main className="portfolio-shell">
      <section id="home" className="landing">
        <header className="landing-header">
          <a className="logo-lockup" href="#home" aria-label="Ayush home">
            <span className="logo-orbit">
              <span>A</span>
            </span>
          <span className="brand-word">cloud / automation / delivery</span>
          </a>

          <h1>
            AYUSH
            <span>KUSHWAHA</span>
          </h1>
        </header>

        <nav className="side-nav" aria-label="Main sections">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hero-art" aria-hidden="true">
          <div className="neon-ring" />
          <div className="hero-portrait" />
        </div>

        <div className="landing-role">
          <strong>Analyst · Cloud & DevOps</strong>
          <span>
            From <b>IN</b>
          </span>
        </div>

        <div className="landing-socials" aria-label="Social links">
          <a href="https://github.com/ayushkx">GH</a>
          <a href="https://linkedin.com/in/ayushkx">IN</a>
          <a href="mailto:ayushkushwaha855@gmail.com">@</a>
          <a href="/ayush_devops.pdf">CV</a>
        </div>

        <div className="scroll-cue">SCROLL</div>
      </section>

      <section className="impact-strip" aria-label="Impact metrics">
        {metrics.map((metric) => (
          <div key={metric.label}>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </div>
        ))}
      </section>

      <motion.section
            id="about"
            className="content-section about-grid"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
        <div>
          <p className="section-kicker">ABOUT</p>
          <h2>I automate the operational work teams should not repeat.</h2>
        </div>
        <div className="about-copy">
          <p>
            I am Ayush Kushwaha, a Cloud & DevOps Analyst at HCLTech with 3
            years of experience supporting cloud infrastructure, infrastructure
            as code, configuration management, CI/CD, containers, monitoring,
            and production operations.
          </p>
          <p>
            I work across AWS, Terraform, Ansible, Jenkins, Docker, Kubernetes,
            VMware, NetApp, Linux, Windows, and ServiceNow, with a focus on
            reliable deployments and reducing repetitive operational work.
          </p>
        </div>
      </motion.section>

      <motion.section
        id="experience"
        className="content-section experience-section"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <p className="section-kicker">EXPERIENCE</p>
        <div className="section-heading-row">
          <div>
            <h2>Making cloud infrastructure work smarter.</h2>
            <p className="experience-role">HCLTech · Analyst, Cloud & DevOps · Oct 2023–Present · Noida, India</p>
          </div>
        </div>
        <div className="experience-grid">
          {experienceHighlights.map((highlight, index) => (
            <article className="experience-item" key={highlight}>
              <span>0{index + 1}</span>
              <p>{highlight}</p>
            </article>
          ))}
        </div>
      </motion.section>

      <motion.section
          id="projects"
          className="content-section"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
        >
        <div className="section-heading-row">
          <div>
            <p className="section-kicker">PROJECTS</p>
            <h2>Automation that delivers at scale.</h2>
          </div>
          <a className="outline-link" href="#contact">
            collaborate
          </a>
        </div>

        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <span className="project-number">0{index + 1}</span>
              <div className="project-mark" />
              <p className="stack">{project.stack}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <strong>{project.result}</strong>
            </article>
          ))}
        </div>
      </motion.section>

      <motion.section
            id="skills"
            className="content-section skills-section"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
        <p className="section-kicker">STACK</p>
        <h2>Built for mixed infrastructure</h2>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <div>
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </motion.section>

    <section className="content-section terminal-section">

          <p className="section-kicker">TERMINAL</p>

          <div className="terminal-window">

            <div className="terminal-top">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="terminal-body">

                  {displayedLines.map((line, index) => (

                    <p
                      key={index}
                      className={
                        line.startsWith("$")
                          ? ""
                          : "terminal-output"
                      }
                    >
                      {line.startsWith("$") ? (
                        <>
                          <span className="terminal-green">$</span>
                          {line.replace("$", "")}
                        </>
                      ) : (
                        line
                      )}
                    </p>

                  ))}

                  {currentLine && (

                    <p
                      className={
                        currentLine.startsWith("$")
                          ? ""
                          : "terminal-output"
                      }
                    >

                      {currentLine.startsWith("$") ? (
                        <>
                          <span className="terminal-green">$</span>
                          {currentLine.replace("$", "")}
                        </>
                      ) : (
                        currentLine
                      )}

                      <span className="terminal-cursor">|</span>

                    </p>

                  )}

                </div>
          </div>

      </section>

      <section className="content-section awards-section">
        <p className="section-kicker">EDUCATION & RECOGNITION</p>
        <h2 className="education-title">JSS Academy of Technical Education</h2>
        <p className="education-details">B.Tech, Electronics and Communication Engineering · 2019–2023 · Noida, India</p>
        <div className="award-list">
          {awards.map((award) => (
            <span key={award}>{award}</span>
          ))}
        </div>
      </section>

      <footer id="contact" className="contact-section">
        <div>
          <p className="section-kicker">CONTACT</p>
          <h2>Have a manual process worth eliminating?</h2>
        </div>
        <div className="contact-actions">
          <a href="mailto:ayushkushwaha855@gmail.com">email</a>
          <a href="https://linkedin.com/in/ayushkx">linkedin</a>
          <a href="https://github.com/ayushkx">github</a>
          <a href="tel:+919616580835">phone</a>
        </div>
      </footer>
    </main>
  );
}
