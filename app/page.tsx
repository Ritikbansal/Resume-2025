"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import {
  ArrowRight,
  User,
  Briefcase,
  Code,
  Mail,
  Home,
  MapPin,
  Calendar,
  Award,
  GraduationCap,
  Trophy,
  Zap,
  Phone,
  Globe,
  ExternalLink,
  Github,
  Linkedin,
  Star,
  X,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import DotGridShader from "@/components/DotGridShader"
import ProjectCard from "@/components/project-card"
import AnimatedHeading from "@/components/animated-heading"
import RevealOnView from "@/components/reveal-on-view"

type Section = "home" | "about" | "projects" | "skills" | "contact" | "certificates" | "achievements"

const projects = [
  {
    title: "Temporary Email Generator",
    subtitle: "Real-time email infrastructure platform",
    imageSrc: "/temporary-email-generator-interface-with-inbox-and.png",
    tags: ["Node.js", "React.js", "Next.js", "Postfix", "Pusher", "Socket.IO", "IMAP"],
    href: "https://email.ritik.app",
    priority: true,
    gradientFrom: "#0f172a",
    gradientTo: "#3b82f6",
    description:
      "Engineered complete email infrastructure using Postfix (SMTP) and Dovecot (IMAP) servers. Built real-time React frontend with Socket.IO integration for instant email reception. Reduced email reception latency by 20% through optimized server communication.",
    year: "2025",
    client: "Personal Project",
    detailedDescription:
      "A comprehensive temporary email solution that provides users with disposable email addresses for privacy and security. The system handles real-time email reception and display through a modern web interface.",
    features: [
      "Real-time email reception using Socket.IO",
      "Custom SMTP/IMAP server configuration with Postfix and Dovecot",
      "Responsive React frontend with instant notifications",
      "Automatic email cleanup and privacy protection",
      "RESTful API for email management",
      "Mobile-optimized interface",
    ],
    techStack: ["Node.js", "React.js", "Postfix", "Dovecot", "Socket.IO", "IMAP", "SMTP", "JavaScript", "HTML", "CSS"],
    challenges:
      "Setting up reliable email infrastructure, handling real-time communication, ensuring email delivery reliability",
    results: "20% reduction in email reception latency, 1000+ active users, 99.9% uptime",
    isCaseStudyVisible: true
  },
  // {
  //   title: "Music Website",
  //   subtitle: "Dynamic music streaming platform",
  //   imageSrc: "/modern-music-streaming-website-with-dark-theme-and.png",
  //   tags: ["React.js", "Node.js", "JavaScript", "HTML", "CSS"],
  //   href: "https://music.ritik.app",
  //   priority: false,
  //   gradientFrom: "#111827",
  //   gradientTo: "#7c3aed",
  //   description:
  //     "Developed a responsive music streaming website using React for dynamic user experience. Features include audio playback controls, playlist management, and modern UI design with smooth animations.",
  //   year: "2023",
  //   client: "Personal Project",
  //   detailedDescription:
  //     "A modern music streaming platform built with React, featuring a sleek dark theme and intuitive user interface for music discovery and playback.",
  //   features: [
  //     "Audio playback with custom controls",
  //     "Playlist creation and management",
  //     "Search and filter functionality",
  //     "Responsive design for all devices",
  //     "Modern dark theme UI",
  //     "Smooth animations and transitions",
  //   ],
  //   techStack: ["React.js", "Node.js", "JavaScript", "HTML5", "CSS3", "Web Audio API"],
  //   challenges: "Implementing smooth audio playback, creating responsive design, optimizing performance",
  //   results: "Smooth user experience, mobile-responsive design, modern UI/UX",
  // },
  {
    title: "Self Service — Static Site Generator",
    subtitle: "Dynamic static site generation platform",
    imageSrc: "/static-site-generator-dashboard-with-multiple-them.png",
    tags: ["Typescript", "EJS", "HTMX", "JavaScript", "AWS - S3","R3", "Database"],
    href: "https://pub-e474d03282dd43b095905597553b35fc.r2.dev/theme1/index.html",
    priority: false,
    gradientFrom: "#0b132b",
    gradientTo: "#10b981",
    description:
      "Built static site generator with EJS capable of generating dynamic sites from database content. Features recursive static generation reducing manual development by 20%. Includes client-side search, dynamic breadcrumbs, and secure data export functionality.",
    year: "2024",
    client: "Knowmax.ai",
    detailedDescription:
      "An enterprise-grade static site generator that transforms database content into optimized static websites with multiple themes and advanced features.",
    features: [
      "Recursive static generation from database content",
      "Multiple theme support with customization",
      "Client-side search functionality",
      "Dynamic breadcrumb navigation",
      "Secure data export for client migration",
      "S3 integration for asset management",
    ],
    techStack: ["EJS", "HTMX", "JavaScript", "Node.js", "AWS S3", "Database", "HTML", "CSS"],
    challenges: "Implementing recursive generation, optimizing build performance, ensuring data security",
    results: "20% reduction in manual development time, secure client data export, multiple theme options",
    isCaseStudyVisible: true
  },
  {
    title: "Quiz Module Platform",
    subtitle: "Comprehensive quiz management system",
    imageSrc: "/quiz-management-platform-with-admin-panel-and-stud.png",
    tags: ["React", "Node.js", "Database", "Admin Panel"],
    href: "#project-4",
    priority: false,
    gradientFrom: "#1f2937",
    gradientTo: "#f59e0b",
    description:
      "Developed comprehensive Quiz module with Admin panel for quiz creation and Client panel for consumption. Features auto-save functionality and rich feature set for enhanced user experience.",
    year: "2023",
    client: "Knowmax.ai",
    detailedDescription:
      "A full-featured quiz management platform with separate admin and client interfaces, supporting various question types and advanced analytics.",
    features: [
      "Admin panel for quiz creation and management",
      "Client panel for quiz consumption",
      "Auto-save functionality",
      "Multiple question types support",
      "Real-time progress tracking",
      "Analytics and reporting dashboard",
    ],
    techStack: ["React.js", "Node.js", "Express.js", "Database", "JavaScript", "HTML", "CSS"],
    challenges: "Implementing auto-save, creating intuitive admin interface, ensuring data consistency",
    results: "Enhanced user experience, comprehensive quiz management, real-time analytics",
  },
  {
    title: "CRM Integration Suite",
    subtitle: "Multi-platform CRM integration",
    imageSrc: "/crm-integration-dashboard-with-multiple-platform-c.png",
    tags: ["Genesys", "Freshdesk", "Zendesk", "Keycloak", "API"],
    href: "#project-5",
    priority: false,
    gradientFrom: "#0f172a",
    gradientTo: "#ef4444",
    description:
      "Successfully integrated with major CRM and support platforms including Genesys, Freshdesk, and Zendesk. Implemented Keycloak for identity and access management, providing seamless authentication across platforms.",
    year: "2023",
    client: "Knowmax.ai",
    detailedDescription:
      "A comprehensive integration suite connecting multiple CRM platforms with unified authentication and data synchronization.",
    features: [
      "Multi-platform CRM integration",
      "Unified authentication with Keycloak",
      "Real-time data synchronization",
      "API gateway for secure communication",
      "Single sign-on (SSO) implementation",
      "Comprehensive logging and monitoring",
    ],
    techStack: ["Keycloak", "REST APIs", "Node.js", "JavaScript", "OAuth", "JWT", "Microservices"],
    challenges: "Managing multiple API integrations, ensuring security, maintaining data consistency",
    results: "Seamless multi-platform integration, enhanced security, unified user experience",
  },
  {
    title: "Angular Migration Project",
    subtitle: "Large-scale framework upgrade",
    imageSrc: "/angular-framework-upgrade-dashboard-showing-versio.png",
    tags: ["Angular", "TypeScript", "Material Design", "Migration"],
    href: "#project-6",
    priority: false,
    gradientFrom: "#7c2d12",
    gradientTo: "#dc2626",
    description:
      "Spearheaded Angular project upgrade from version 7 to 13, involving six major version increments and comprehensive Material Design updates. Reduced technical debt by 40% and improved application performance.",
    year: "2022",
    client: "Kochartech",
    detailedDescription:
      "A complex migration project involving upgrading a large Angular application through six major versions while maintaining functionality and improving performance.",
    features: [
      "Angular 7 to 13 migration",
      "Material Design component updates",
      "Performance optimization",
      "Code refactoring and cleanup",
      "Testing suite updates",
      "Documentation improvements",
    ],
    techStack: ["Angular", "TypeScript", "Material Design", "RxJS", "HTML", "SCSS", "Jest"],
    challenges: "Managing breaking changes, maintaining functionality, updating dependencies",
    results: "40% reduction in technical debt, improved performance, modern UI components",
  },
]

type Project = (typeof projects)[0]

export default function HomePage() {
  const [activeSection, setActiveSection] = useState<Section>("home")
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [isMobileProfileOpen, setIsMobileProfileOpen] = useState(false)
  const contentRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    const pathSection = pathname.slice(1) as Section
    const validSections = ["home", "about", "projects", "skills", "contact", "certificates", "achievements"]

    if (pathname === "/" || pathname === "") {
      setActiveSection("home")
    } else if (pathSection && validSections.includes(pathSection)) {
      setActiveSection(pathSection)
    } else {
      // If invalid route, redirect to home
      setActiveSection("home")
      router.replace("/")
    }
  }, [pathname, router])

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = 0
    }
  }, [activeSection])

  const skills = [
    {
      category: "Programming Languages",
      items: ["JavaScript", "TypeScript", "Python", "HTML", "CSS", "SQL"],
      proficiency: "Expert",
    },
    {
      category: "Frameworks & Libraries",
      items: [
        "Node.js",
        "React.js",
        "Next.js",
        "NestJS",
        "EJS",
        "FastAPI",
        "Flask",
        "Express",
        "Tailwind CSS",
        "GraphQL",
      ],
      proficiency: "Expert",
    },
    {
      category: "Databases & Tools",
      items: ["MongoDB", "MySQL", "PostgreSQL", "Redis", "Git", "Docker", "Jenkins", "Postman", "Jira"],
      proficiency: "Advanced",
    },
    {
      category: "Cloud & DevOps",
      items: ["AWS", "GCP", "Microservices", "CI/CD", "Linux/Unix", "Nginx", "OAuth", "System Design"],
      proficiency: "Advanced",
    },
  ]

  const certificates = [
    {
      title: "AlgoExpert Certification",
      issuer: "AlgoExpert",
      date: "2024",
      description:
        "Earned AlgoExpert certification demonstrating proficiency in Data Structures and Algorithms. Completed comprehensive algorithmic problem-solving course.",
      credentialId: "AE-6b87897aa7",
      skills: ["Data Structures", "Algorithms", "Problem Solving", "Coding Interview Prep"],
    },
    {
      title: "LeetCode 100-Day Challenge Badge",
      issuer: "LeetCode",
      date: "2023-2024",
      description:
        "Earned 100-Day Coding Challenge badge on LeetCode platform. Solved 500+ problems demonstrating consistent problem-solving skills and algorithmic thinking.",
      credentialId: "LC-100DAY-2024",
      skills: ["Algorithms", "Data Structures", "Problem Solving", "Competitive Programming"],
    },
    {
      title: "Bachelor of Technology - Computer Science",
      issuer: "Chitkara University",
      date: "2023",
      description:
        "Graduated with exceptional CGPA of 9.9/10 in Computer Science Engineering. Strong foundation in core computer science concepts.",
      credentialId: "CU-CSE-2023",
      skills: ["Data Structures", "Algorithms", "Operating Systems", "Computer Networks", "DBMS"],
    },
  ]

  const achievements = [
    {
      title: "LeetCode Problem Solving Champion",
      category: "Competitive Programming",
      date: "2023-2024",
      description:
        "Solved 500+ problems on LeetCode platform and earned the prestigious 100-Day Coding Challenge badge, demonstrating exceptional algorithmic thinking and consistent problem-solving skills.",
      impact: "500+ problems solved with 100-day coding streak",
    },
    {
      title: "Performance Optimization Expert",
      category: "Technical Excellence",
      date: "2024",
      description:
        "Implemented multi-layered caching strategy using Redis and Nginx, reducing server load by 9% and response times by 30%. Optimized application performance across multiple projects.",
      impact: "Reduced response time by 30% and server load by 9%",
    },
    {
      title: "Technical Debt Reduction",
      category: "Code Quality",
      date: "2022",
      description:
        "Led Angular framework migration from version 7 to 13, involving comprehensive updates and Material Design improvements. Significantly reduced technical debt.",
      impact: "Reduced technical debt by 40% through systematic upgrades",
    },
    {
      title: "Academic Excellence",
      category: "Education",
      date: "2023",
      description:
        "Graduated with exceptional CGPA of 9.9/10 from Chitkara University in Computer Science Engineering, demonstrating consistent academic performance.",
      impact: "Top academic performance with 9.9/10 CGPA",
    },
    {
      title: "Full-Stack Development Expertise",
      category: "Professional Growth",
      date: "2022-Present",
      description:
        "Gained 3+ years of experience in full-stack development, working with modern technologies and building scalable applications.",
      impact: "3+ years of professional development experience",
    },
  ]

  const navigationItems = [
    { id: "home" as Section, label: "Home", icon: Home },
    { id: "about" as Section, label: "About", icon: User },
    { id: "projects" as Section, label: "Projects", icon: Briefcase },
    { id: "skills" as Section, label: "Skills", icon: Code },
    { id: "certificates" as Section, label: "Certificates", icon: GraduationCap },
    { id: "achievements" as Section, label: "Achievements", icon: Trophy },
    { id: "contact" as Section, label: "Contact", icon: Mail },
  ]

  const ProjectDialog = ({ project }: { project: (typeof projects)[0] }) => (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="p-0 text-white/60 hover:text-black hover:bg-white transition-all duration-200"
        >
          View Details <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-neutral-900 border-white/10 text-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-white">{project.title}</DialogTitle>
          <DialogDescription className="text-white/70 text-lg">{project.subtitle}</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-4 text-sm text-white/60">
            <span>{project.year}</span>
            <span>•</span>
            <span>{project.client}</span>
            {project.href.startsWith("http") && (
              <>
                <span>•</span>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-blue-400 hover:text-blue-300 font-medium"
                >
                  🔗 Live Demo <ExternalLink className="h-3 w-3" />
                </a>
              </>
            )}
          </div>

          {project.href.startsWith("http") && (
            <div className="flex gap-3">
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
                Visit Live Site
              </a>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="outline" className="border-white/20 text-white/80">
                {tech}
              </Badge>
            ))}
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Project Overview</h3>
            <p className="text-white/70 leading-relaxed">{project.detailedDescription}</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Key Features</h3>
            <ul className="space-y-2">
              {project.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2 text-white/70">
                  <Star className="h-4 w-4 text-white/40 mt-0.5 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Challenges & Solutions</h3>
            <p className="text-white/70 leading-relaxed">{project.challenges}</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Results & Impact</h3>
            <p className="text-white/70 leading-relaxed">{project.results}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )

  const renderContent = () => {
    switch (activeSection) {
      case "home":
        return (
          <div className="space-y-4">
            {projects.map((p, idx) => (
              <ProjectCard
                key={p.title}
                title={p.title}
                subtitle={p.subtitle}
                imageSrc={p.imageSrc}
                tags={p.tags}
                href={p.href}
                priority={p.priority}
                gradientFrom={p.gradientFrom}
                gradientTo={p.gradientTo}
                imageContainerClassName="lg:h-full"
                containerClassName="lg:h-[calc(100svh-2rem)]"
                revealDelay={idx * 0.06}
                isCaseStudyVisible={p.isCaseStudyVisible}
              />
            ))}
          </div>
        )

      case "about":
        return (
          <RevealOnView className="space-y-8">
            <div className="rounded-3xl border border-white/10 bg-neutral-900/60 p-8">
              <h2 className="mb-6 text-3xl font-black text-white">About Me</h2>
              <div className="space-y-6 text-white/70">
                <p className="text-lg leading-relaxed">
                  I'm a passionate Full Stack Software Engineer with approximately 3+ years of experience specializing
                  in building scalable full-stack web applications and microservices architectures. Based in Chandigarh,
                  India, I help companies build robust, high-performance software solutions.
                </p>
                <p className="leading-relaxed">
                  My expertise spans across modern web technologies including React, Node.js, Python, and cloud
                  platforms. I'm passionate about Data Structures, Algorithms, Web Development, Linux, System Design,
                  Performance, and Optimizations, with a strong emphasis on collaboration and effective teamwork in
                  agile environments.
                </p>
                <p className="leading-relaxed">
                  When I'm not coding, you can find me solving algorithmic problems on LeetCode (500+ problems solved
                  with 100-day coding streak), working on personal projects like my temporary email generator, or
                  exploring new technologies in cloud computing and system design.
                </p>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-white/60" />
                    <div>
                      <p className="font-semibold text-white">Location</p>
                      <p className="text-white/70">Chandigarh, India</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-white/60" />
                    <div>
                      <p className="font-semibold text-white">Experience</p>
                      <p className="text-white/70">3+ Years</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Award className="h-5 w-5 text-white/60" />
                    <div>
                      <p className="font-semibold text-white">Recognition</p>
                      <p className="text-white/70">AlgoExpert Certified, LeetCode 500+</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Briefcase className="h-5 w-5 text-white/60" />
                    <div>
                      <p className="font-semibold text-white">Focus</p>
                      <p className="text-white/70">Full-Stack Development, System Design</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="mb-4 text-xl font-bold text-white">Experience</h3>
                <div className="space-y-6">
                  <div className="border-l-2 border-white/20 pl-6">
                    <h4 className="font-semibold text-white">Software Engineer</h4>
                    <p className="text-sm text-white/60">Knowmax.ai • June 2023 - Present</p>
                    <p className="mt-2 text-sm text-white/70">
                      Developed Self Service static site generator with EJS, reducing manual development by 20%.
                      Integrated major CRM platforms (Genesys, Freshdesk, Zendesk) and implemented Keycloak for identity
                      management. Built comprehensive Quiz module and optimized performance with Redis caching.
                    </p>
                  </div>
                  <div className="border-l-2 border-white/20 pl-6">
                    <h4 className="font-semibold text-white">Full Stack Web Development Intern</h4>
                    <p className="text-sm text-white/60">Kochartech • June 2022 - May 2023</p>
                    <p className="mt-2 text-sm text-white/70">
                      Spearheaded Angular project upgrade from version 7 to 13, reducing technical debt by 40%.
                      Implemented Pusher Beams for real-time communication and configured Nginx as reverse proxy.
                      Integrated Apache Superset for analytics and data visualization.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="mb-4 text-xl font-bold text-white">Education</h3>
                <div className="border-l-2 border-white/20 pl-6">
                  <h4 className="font-semibold text-white">Bachelor of Technology - Computer Science Engineering</h4>
                  <p className="text-sm text-white/60">Chitkara University • August 2019 - August 2023</p>
                  <p className="mt-2 text-sm text-white/70">
                    CGPA: 9.9/10 - Exceptional academic performance with strong foundation in Data Structures,
                    Algorithms, Operating Systems, Computer Networks, and Database Management Systems.
                  </p>
                </div>
              </div>
            </div>
          </RevealOnView>
        )

      case "projects":
        return (
          <RevealOnView className="space-y-8">
            <div className="rounded-3xl border border-white/10 bg-neutral-900/60 p-8">
              <h2 className="mb-6 text-3xl font-black text-white">Featured Projects</h2>
              <div className="grid gap-8">
                {projects.map((project, idx) => (
                  <div key={project.title} className="border-b border-white/10 pb-8 last:border-b-0">
                    <div className="mb-4 flex flex-wrap items-center gap-4">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="bg-white/10 text-white/80">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-white/60">
                        <span>{project.year}</span>
                        <span>•</span>
                        <span>{project.client}</span>
                        {project.href.startsWith("http") && (
                          <>
                            <span>•</span>
                            <a
                              href={project.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 text-blue-400 hover:text-blue-300 font-medium"
                            >
                              Live <ExternalLink className="h-3 w-3" />
                            </a>
                          </>
                        )}
                      </div>
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-white">{project.title}</h3>
                    <p className="mb-4 text-white/60">{project.subtitle}</p>
                    <p className="text-white/70 leading-relaxed">{project.description}</p>
                    <div className="flex items-center gap-4 mt-4">
                      <ProjectDialog project={project} />
                      {project.href.startsWith("http") && (
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 hover:text-blue-300 rounded-lg text-sm font-medium transition-colors border border-blue-600/30"
                        >
                          <ExternalLink className="h-3 w-3" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnView>
        )

      case "skills":
        return (
          <RevealOnView className="space-y-8">
            <div className="rounded-3xl border border-white/10 bg-neutral-900/60 p-8">
              <h2 className="mb-6 text-3xl font-black text-white">Skills & Technologies</h2>
              <div className="grid gap-8 md:grid-cols-2">
                {skills.map((skillGroup) => (
                  <div key={skillGroup.category} className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-white">{skillGroup.category}</h3>
                      <Badge variant="outline" className="border-white/20 text-white/60">
                        {skillGroup.proficiency}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill) => (
                        <Badge
                          key={skill}
                          variant="outline"
                          className="border-white/20 text-white/80 hover:bg-white/5 transition-colors"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnView>
        )

      case "certificates":
        return (
          <RevealOnView className="space-y-8">
            <div className="rounded-3xl border border-white/10 bg-neutral-900/60 p-8">
              <h2 className="mb-6 text-3xl font-black text-white">Professional Certificates</h2>
              <div className="grid gap-6">
                {certificates.map((cert, idx) => (
                  <div key={cert.title} className="border-b border-white/10 pb-6 last:border-b-0">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-white mb-1">{cert.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-white/60 mb-2">
                          <span>{cert.issuer}</span>
                          <span>•</span>
                          <span>{cert.date}</span>
                        </div>
                        <p className="text-white/70 leading-relaxed mb-4">{cert.description}</p>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {cert.skills.map((skill) => (
                            <Badge key={skill} variant="outline" className="border-white/20 text-white/80 text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                        <p className="text-xs text-white/50">Credential ID: {cert.credentialId}</p>
                      </div>
                      <GraduationCap className="h-6 w-6 text-white/40 ml-4 flex-shrink-0" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnView>
        )

      case "achievements":
        return (
          <RevealOnView className="space-y-8">
            <div className="rounded-3xl border border-white/10 bg-neutral-900/60 p-8">
              <h2 className="mb-6 text-3xl font-black text-white">Achievements & Recognition</h2>
              <div className="grid gap-6">
                {achievements.map((achievement, idx) => (
                  <div key={achievement.title} className="border-b border-white/10 pb-6 last:border-b-0">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold text-white">{achievement.title}</h3>
                          <Badge variant="outline" className="border-white/20 text-white/60 text-xs">
                            {achievement.category}
                          </Badge>
                        </div>
                        <p className="text-sm text-white/60 mb-2">{achievement.date}</p>
                        <p className="text-white/70 leading-relaxed mb-3">{achievement.description}</p>
                        <div className="flex items-center gap-2">
                          <Zap className="h-4 w-4 text-white/40" />
                          <p className="text-sm text-white/60 font-medium">{achievement.impact}</p>
                        </div>
                      </div>
                      <Trophy className="h-6 w-6 text-white/40 ml-4 flex-shrink-0" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnView>
        )

      case "contact":
        return (
          <RevealOnView className="space-y-8">
            <div className="rounded-3xl border border-white/10 bg-neutral-900/60 p-8">
              <h2 className="mb-6 text-3xl font-black text-white">Let's Build Something Amazing</h2>
              <div className="space-y-6">
                <p className="text-lg text-white/70 leading-relaxed">
                  I'm always interested in new opportunities and challenging projects. Whether you're a startup looking
                  to build your MVP or an enterprise needing to scale your systems, I'd love to discuss how we can work
                  together to create innovative solutions.
                </p>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <Mail className="h-5 w-5 text-white/60" />
                      <div>
                        <p className="font-semibold text-white">Email</p>
                        <a
                          href="mailto:ritikb13@gmail.com"
                          className="cursor-pointer text-white/70 hover:text-white transition-colors"
                        >
                          ritikb13@gmail.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <Phone className="h-5 w-5 text-white/60" />
                      <div>
                        <p className="font-semibold text-white">Phone</p>
                        <a href="tel:+917009563032" className="text-white/70 hover:text-white transition-colors">
                          +91 7009563032
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="h-5 w-5 text-white/60 flex items-center justify-center">
                        <span className="text-sm font-bold">in</span>
                      </div>
                      <div>
                        <p className="font-semibold text-white">LinkedIn</p>
                        <a
                          href="https://linkedin.com/in/ritik--bansal"
                          className="text-white/70 hover:text-white transition-colors"
                        >
                          linkedin.com/in/ritik--bansal
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="h-5 w-5 text-white/60 flex items-center justify-center">
                        <span className="text-sm font-bold">@</span>
                      </div>
                      <div>
                        <p className="font-semibold text-white">GitHub</p>
                        <a
                          href="https://github.com/ritikbansal"
                          className="text-white/70 hover:text-white transition-colors"
                        >
                          github.com/ritikbansal
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex items-center gap-4">
                    <Globe className="h-5 w-5 text-white/60" />
                    <div>
                      <p className="font-semibold text-white">Website</p>
                      <a href="https://ritik.app" className="text-white/70 hover:text-white transition-colors">
                        ritik.app
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="h-5 w-5 text-white/60 flex items-center justify-center">
                      <span className="text-xs font-bold">LC</span>
                    </div>
                    <div>
                      <p className="font-semibold text-white">LeetCode</p>
                      <a
                        href="https://leetcode.com/ritik__bansal"
                        className="text-white/70 hover:text-white transition-colors"
                      >
                        ritik__bansal
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <div className="flex flex-wrap gap-4">
                    <Button asChild size="lg" className="rounded-full">
                      <Link href="mailto:ritikb13@gmail.com">
                        Start a Project
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      className="rounded-full border-white/20 text-white hover:bg-white/5 bg-transparent"
                    >
                      <Link href="https://email.ritik.app" target="_blank">
                        View My Project
                      </Link>
                    </Button>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <div className="grid gap-4 md:grid-cols-2 text-sm">
                    <div>
                      <p className="font-semibold text-white mb-1">Availability</p>
                      <p className="text-white/70">Open to new opportunities</p>
                    </div>
                    <div>
                      <p className="font-semibold text-white mb-1">Response Time</p>
                      <p className="text-white/70">Usually within 24 hours</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnView>
        )

      default:
        return null
    }
  }

  const handleNavigation = (sectionId: Section, event?: React.MouseEvent) => {
    if (event) {
      event.preventDefault()
    }

    // Immediate scroll reset for better UX
    if (contentRef.current) {
      contentRef.current.scrollTop = 0
    }

    // Update state immediately
    setActiveSection(sectionId)

    // Update URL without triggering navigation
    const newUrl = sectionId === "home" ? "/" : `/${sectionId}`
    window.history.replaceState(null, "", newUrl)
  }

  return (
    <main className="bg-neutral-950 text-white">
      <div
        className={`lg:hidden fixed inset-0 z-50 transition-transform duration-300 ${isMobileProfileOpen ? "translate-y-0" : "-translate-y-full"}`}
      >
        <div className="absolute inset-0 bg-black/50" onClick={() => setIsMobileProfileOpen(false)} />
        <div className="relative bg-neutral-900 border-b border-white/10 p-6 max-h-[80vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-white">Profile</h2>
            <button
              onClick={() => setIsMobileProfileOpen(false)}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              <X className="h-5 w-5 text-white" />
            </button>
          </div>

          {/* Profile content for mobile */}
          <div className="space-y-6">
            <div className="text-center">
              <div className="text-3xl font-black tracking-tight">Ritik Bansal</div>
              <p className="text-white/70 mt-2">I build software that scales</p>
            </div>

            <div className="grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="text-center">
                <div className="text-xl font-bold text-white">500+</div>
                <div className="text-xs text-white/60">LeetCode Problems</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-white">3+</div>
                <div className="text-xs text-white/60">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-white">9.9</div>
                <div className="text-xs text-white/60">CGPA</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-white">100</div>
                <div className="text-xs text-white/60">Day Streak</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 justify-center">
              <Button
                size="sm"
                variant="outline"
                onClick={()=> window.open('mailto:ritikb13@gmail.com')}
                className="border-white/20 cursor-pointer text-white hover:bg-white/10 bg-transparent"
              >
                <Mail className="h-4 w-4 mr-2" />
                Email
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={()=> window.open('https://github.com/ritikbansal/')}
                className="border-white/20 cursor-pointer text-white hover:bg-white/10 bg-transparent"
              >
                <Github className="h-4 w-4 mr-2" />
                GitHub
              </Button>
              <Button
                size="sm"
                onClick={()=> window.open('https://www.linkedin.com/in/ritik--bansal/')}
                variant="outline"
                className="border-white/20 cursor-pointer text-white hover:bg-white/10 bg-transparent"
              >
                <Linkedin className="h-4 w-4 mr-2" />
                LinkedIn
              </Button>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></div>
                <span className="text-sm font-medium text-white">Available for new opportunities</span>
              </div>
              <p className="text-xs text-white/60">
                Currently open to full-time positions and exciting freelance projects
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="px-4 pt-4 pb-20 lg:pb-4">
        <div className="grid h-full grid-cols-1 gap-4 lg:grid-cols-[420px_1fr_240px]">
          {/* LEFT: Profile section - hidden on mobile */}
          <aside className="hidden lg:block lg:sticky lg:top-4 lg:h-[calc(100svh-2rem)]">
            <RevealOnView
              as="div"
              intensity="hero"
              className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/60 p-6 sm:p-8"
              staggerChildren
            >
              <div className="pointer-events-none absolute inset-0 opacity-5 mix-blend-soft-light">
                <DotGridShader />
              </div>
              <div>
                <div className="mb-8 flex items-center gap-2">
                  <div className="text-2xl font-extrabold tracking-tight">Ritik Bansal</div>
                  <div className="h-2 w-2 rounded-full bg-white/60" aria-hidden="true" />
                </div>

                <AnimatedHeading
                  className="text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl"
                  lines={["I build software", "that scales"]}
                />

                <p className="mt-4 max-w-[42ch] text-lg text-white/70">
                  I'm a Full Stack Software Engineer with 3 years of experience specializing in building scalable web
                  applications and microservices architectures. I'm passionate about clean code, performance
                  optimization, and creating exceptional user experiences.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    ritikb13@gmail.com
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                  >
                    <MapPin className="h-4 w-4 mr-2" />
                    Chandigarh, India
                  </Button>
                </div>

                <div className="mt-6 flex gap-3">
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                  >
                    <Github className="h-4 w-4 mr-2" />
                    <Link href="https://github.com/ritikbansal" target="_blank" rel="noopener noreferrer">
                      GitHub
                    </Link>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                  >
                    <Linkedin className="h-4 w-4 mr-2" />
                    <Link href="https://linkedin.com/in/ritik--bansal" target="_blank" rel="noopener noreferrer">
                      LinkedIn
                    </Link>
                  </Button>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">500+</div>
                    <div className="text-xs text-white/60">LeetCode Problems</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">3+</div>
                    <div className="text-xs text-white/60">Years Experience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">9.9</div>
                    <div className="text-xs text-white/60">CGPA</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">100</div>
                    <div className="text-xs text-white/60">Day Streak</div>
                  </div>
                </div>

                {/* <div className="mt-8">
                  <p className="mb-3 text-xs font-semibold tracking-widest text-white/50">COMPANIES I'VE WORKED WITH</p>
                  <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-2xl font-black text-white/25 sm:grid-cols-3">
                    <li>Knowmax.ai</li>
                    <li>Kochartech</li>
                  </ul>
                </div> */}

                <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></div>
                    <span className="text-sm font-medium text-white">Available for new opportunities</span>
                  </div>
                  <p className="text-xs text-white/60">
                    Currently open to full-time positions and exciting freelance projects
                  </p>
                </div>
              </div>
            </RevealOnView>
          </aside>

          {/* CENTER: Main content area - full width on mobile */}
          <div
            ref={contentRef}
            className="min-h-[calc(100svh-2rem)] transition-all duration-300 ease-in-out overflow-y-auto"
          >
            {renderContent()}
          </div>

          {/* RIGHT: Navigation panel - hidden on mobile */}
          <aside className="hidden lg:block lg:sticky lg:top-4 lg:h-[calc(100svh-2rem)]">
            <RevealOnView className="h-full rounded-3xl border border-white/10 bg-neutral-900/60 p-6">
              <div className="mb-6">
                <h3 className="text-sm font-semibold tracking-widest text-white/50 uppercase">Navigation</h3>
              </div>
              <nav className="flex flex-col gap-3">
                {navigationItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <button
                      key={item.id}
                      onClick={(e) => handleNavigation(item.id, e)}
                      className={`group flex items-center gap-4 rounded-xl p-4 text-left transition-all duration-200 ${
                        activeSection === item.id
                          ? "bg-white text-black shadow-lg"
                          : "text-white/70 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <Icon className="h-5 w-5 flex-shrink-0" />
                      <div className="flex-1">
                        <div className="font-semibold">{item.label}</div>
                        <div className={`text-xs ${activeSection === item.id ? "text-black/60" : "text-white/50"}`}>
                          {item.description}
                        </div>
                      </div>
                    </button>
                  )
                })}
              </nav>
            </RevealOnView>
          </aside>
        </div>
      </section>

      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40">
        <div className="bg-neutral-900/95 backdrop-blur-lg border-t border-white/10 px-4 py-2">
          <div className="flex items-center justify-between max-w-md mx-auto">
            {/* Profile button */}
            <button
              onClick={() => setIsMobileProfileOpen(true)}
              className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              <User className="h-5 w-5 text-white/70" />
              <span className="text-xs text-white/60">Profile</span>
            </button>

            {/* Navigation items */}
            {navigationItems.slice(0, 4).map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={(e) => handleNavigation(item.id, e)}
                  className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
                    activeSection === item.id
                      ? "bg-white/20 text-white"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-xs">{item.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </main>
  )
}
