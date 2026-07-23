'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, Github, Linkedin, Mail, ExternalLink, FileText } from 'lucide-react'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  const projects = [
    {
      id: 1,
      name: 'Onalo Vibes',
      description: 'Charity donation platform connecting donors with orphanages and people in need. Secure online donations through Stripe and PayPal with transparent, user-friendly experience.',
      technologies: ['PHP', 'MySQL', 'JavaScript', 'Stripe', 'PayPal'],
      image: '/ov.png',
    },
    {
      id: 2,
      name: 'Softex CRM',
      description: 'Complete business management platform with role-based dashboards, user authentication, attendance tracking, task assignment, calendar scheduling, and customer management.',
      technologies: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript', 'AJAX'],
      image: '/crm.png',
    },
    {
      id: 3,
      name: 'Onalo Media',
      description: 'Modern digital marketing agency website showcasing SEO, social media marketing, branding, and print media solutions. Clean, responsive design focused on user experience.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
      image: '/om.png',
    },
    {
      id: 4,
      name: 'Downlix',
      description: 'Multi-user digital marketplace for buying and selling digital products like files and software. Includes secure payment integration, user dashboards, and modern interface.',
      technologies: ['PHP', 'MySQL', 'JavaScript', 'Payment Gateway'],
      image: '/downlix.png',
    },
    {
      id: 5,
      name: 'UpSkillsz',
      description: 'Online learning and skill development platform with course enrollment, learning materials, and progress tracking. Multi-user dashboards and interactive learning interface.',
      technologies: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'Educational Tech'],
      image: '/upskillsz.png',
    },
    {
      id: 6,
      name: 'BuynGrab',
      description: 'Modern eCommerce platform for buying and selling products online. Includes product listings, cart system, order management, and secure payment integration.',
      technologies: ['PHP', 'MySQL', 'JavaScript', 'eCommerce', 'Payment Integration'],
      image: '/buyngrab.png',
    },
  ]

  const skills = [
    { category: 'Frontend', items: ['HTML5', 'CSS3 (Responsive Design)', 'JavaScript', 'React (Learning)', 'Bootstrap', 'Tailwind CSS'] },
    { category: 'Backend', items: ['PHP', 'MySQL', 'CRUD Systems', 'AJAX', 'REST APIs'] },
    { category: 'Tools & Platforms', items: ['Git & GitHub', 'Fiverr', 'WordPress', 'Payment Gateways (Stripe, PayPal)'] },
    { category: 'Other Skills', items: ['SEO (Learning)', 'Content Writing', 'Tutorial Writing', 'Freelancing'] },
  ]

  const experience = [
    {
      title: 'Full Stack Developer',
      company: 'SOFTEX SOLUTION',
      duration: '2 Years (Current)',
      description: 'Building full-stack web applications using PHP and MySQL. Working on CRUD systems, database design, and frontend development.',
    },
    {
      title: 'Web Development',
      description: 'Currently learning and practicing full-stack development. Building portfolio projects and seeking freelance clients.',
    },
    {
      title: 'Teaching Experience',
      duration: '5 Years Total',
      description: 'Academy teaching (2 years), Home tuition (2 years), School teaching (1 year)',
    },
    {
      title: 'Pharmacy Field',
      duration: '2 Years',
      description: 'Previous professional experience in pharmacy management',
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-1">
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-accent to-blue-400 bg-clip-text text-transparent">
                Yasir Ali
              </h1>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8">
              {['about', 'skills', 'experience', 'projects', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-foreground/80 hover:text-accent transition-colors capitalize text-sm font-medium"
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-foreground"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden pb-4 flex flex-col gap-2">
              {['about', 'skills', 'experience', 'projects', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-foreground/80 hover:text-accent transition-colors capitalize text-sm py-2"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col-reverse md:flex-row items-center gap-8 md:gap-12">
            {/* Left Content */}
            <div className="flex-1">
              <div className="mb-6">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
                  Full Stack Web Developer
                </h2>
                <p className="text-accent text-lg sm:text-xl font-semibold mb-2">
                  PHP • MySQL • React • Laravel
                </p>
              </div>

              <p className="text-foreground/80 text-base sm:text-lg leading-relaxed mb-6">
                I&apos;m a passionate full-stack developer with 2 years of professional experience building web applications. Currently freelancing and expanding my skillset with React and modern web technologies.
              </p>

              <p className="text-foreground/70 text-sm sm:text-base leading-relaxed mb-8">
                Based in Faisalabad, Pakistan. Available for freelance projects and permanent positions. Let&apos;s build something amazing together.
              </p>

              {/* CTA Buttons */}
              <div className="flex gap-4 flex-wrap">
                <button
                  onClick={() => scrollToSection('projects')}
                  className="px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
                >
                  View My Work
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="px-6 py-3 border border-accent text-accent rounded-lg font-semibold hover:bg-accent/10 transition-colors"
                >
                  Get In Touch
                </button>
              </div>

              {/* Social Links */}
              <div className="flex gap-4 mt-8">
                <a
                  href="https://github.com/yasir045/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-card hover:bg-accent hover:text-accent-foreground transition-colors flex items-center justify-center"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://linkedin.com/in/yasir-ali-66a292319"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-card hover:bg-accent hover:text-accent-foreground transition-colors flex items-center justify-center"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="mailto:realfacts045@gmail.com"
                  className="w-10 h-10 rounded-lg bg-card hover:bg-accent hover:text-accent-foreground transition-colors flex items-center justify-center"
                >
                  <Mail size={20} />
                </a>
                <a
                  href="https://es.fiverr.com/s/VYQq65B"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-card hover:bg-accent hover:text-accent-foreground transition-colors flex items-center justify-center text-xs font-bold"
                >
                  FR
                </a>
              </div>
            </div>

            {/* Right - Profile Image */}
            <div className="flex-shrink-0">
              <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-full overflow-hidden border-4 border-accent shadow-lg">
                <Image
                  src="/profile.jpg"
                  alt="Yasir Ali"
                  width={300}
                  height={300}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-8">About Me</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <p className="text-foreground/80 leading-relaxed">
                I&apos;m a full-stack web developer from Faisalabad, Pakistan, with a strong foundation in both frontend and backend technologies. My expertise spans PHP, MySQL, JavaScript, React, and modern web frameworks like Laravel.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                With 2 years of professional experience at SOFTEX SOLUTION, I&apos;ve built comprehensive web applications including CRM systems, e-commerce platforms, and educational portals. I&apos;m passionate about clean code, user experience, and building scalable solutions.
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-foreground/80 leading-relaxed">
                Beyond development, I have diverse professional experience including 2 years in the pharmacy field and 5 years of teaching experience at various institutions. This background has honed my problem-solving skills, communication abilities, and attention to detail.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                I&apos;m currently growing my freelance career on Fiverr and continuously expanding my skills. I&apos;m particularly interested in learning React, improving my SEO knowledge, and building projects that make a positive impact.
              </p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {[
              { label: 'Years Experience', value: '2+' },
              { label: 'Projects Completed', value: '6+' },
              { label: 'Technologies', value: '10+' },
              { label: 'Teaching Years', value: '5+' },
            ].map((stat, i) => (
              <div key={i} className="bg-background rounded-lg p-4 text-center border border-border">
                <div className="text-2xl sm:text-3xl font-bold text-accent mb-2">{stat.value}</div>
                <div className="text-sm text-foreground/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12">Skills & Technologies</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skillGroup, idx) => (
              <div key={idx} className="bg-card rounded-lg p-6 border border-border">
                <h3 className="text-xl font-bold text-accent mb-4">{skillGroup.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-background rounded-full text-sm text-foreground/90 border border-border"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12">Experience</h2>

          <div className="space-y-6">
            {experience.map((item, idx) => (
              <div key={idx} className="bg-background rounded-lg p-6 border border-border hover:border-accent transition-colors">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                  <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
                  {item.duration && (
                    <span className="text-sm text-accent font-semibold mt-1 sm:mt-0">{item.duration}</span>
                  )}
                </div>
                {item.company && (
                  <p className="text-accent font-semibold mb-2">{item.company}</p>
                )}
                <p className="text-foreground/80">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="mt-12 pt-12 border-t border-border">
            <h3 className="text-2xl font-bold text-foreground mb-6">Education</h3>
            <div className="bg-background rounded-lg p-6 border border-border">
              <h4 className="text-lg font-bold text-foreground mb-2">Bachelor of Science (BS)</h4>
              <p className="text-foreground/80">Specialized in academic studies with focus on technical and professional development</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12">Featured Projects</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-card rounded-lg overflow-hidden border border-border hover:border-accent transition-colors hover:shadow-lg"
              >
                <div className="relative h-48 overflow-hidden bg-muted">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-2">{project.name}</h3>
                  <p className="text-foreground/80 text-sm mb-4 leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech, i) => (
                      <span key={i} className="text-xs px-2 py-1 bg-background rounded border border-border text-accent">
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="text-xs px-2 py-1 bg-background rounded border border-border text-foreground/70">
                        +{project.technologies.length - 3} more
                      </span>
                    )}
                  </div>

                  <button className="w-full px-4 py-2 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity text-sm">
                    View Project
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-foreground/70 mb-4">Want to see more of my work?</p>
            <a
              href="https://github.com/yasir045/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-accent text-accent rounded-lg font-semibold hover:bg-accent/10 transition-colors"
            >
              <Github size={20} />
              Visit My GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Let&apos;s Work Together</h2>
            <p className="text-foreground/80 max-w-2xl mx-auto">
              I&apos;m always open to discussing new projects, creative ideas, and opportunities to be part of your vision.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Mail,
                label: 'Email',
                value: 'realfacts045@gmail.com',
                href: 'mailto:realfacts045@gmail.com',
              },
              {
                icon: Linkedin,
                label: 'LinkedIn',
                value: 'Connect with me',
                href: 'https://linkedin.com/in/yasir-ali-66a292319',
              },
              {
                icon: Github,
                label: 'GitHub',
                value: 'Check my code',
                href: 'https://github.com/yasir045/',
              },
            ].map((contact, idx) => {
              const Icon = contact.icon
              return (
                <a
                  key={idx}
                  href={contact.href}
                  target={contact.href.startsWith('http') && !contact.href.startsWith('mailto') ? '_blank' : undefined}
                  rel={contact.href.startsWith('http') && !contact.href.startsWith('mailto') ? 'noopener noreferrer' : undefined}
                  className="bg-background rounded-lg p-6 border border-border hover:border-accent transition-colors text-center group"
                >
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-bold text-foreground mb-1">{contact.label}</h3>
                  <p className="text-sm text-foreground/70">{contact.value}</p>
                </a>
              )
            })}
          </div>

          {/* Alternative Contact Methods */}
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="bg-background rounded-lg p-6 border border-border">
              <h3 className="font-bold text-foreground mb-3">Phone</h3>
              <p className="text-foreground/80">+92 3020044320</p>
            </div>
            <div className="bg-background rounded-lg p-6 border border-border">
              <h3 className="font-bold text-foreground mb-3">Location</h3>
              <p className="text-foreground/80">Faisalabad, Punjab, Pakistan</p>
            </div>
          </div>

          {/* Fiverr CTA */}
          <div className="mt-8 bg-accent/10 rounded-lg p-8 border border-accent/30 text-center">
            <h3 className="text-lg font-bold text-foreground mb-2">Hire Me on Fiverr</h3>
            <p className="text-foreground/80 mb-4">Check out my Fiverr profile for freelance opportunities and detailed service offerings</p>
            <a
              href="https://es.fiverr.com/s/VYQq65B"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              <ExternalLink size={20} />
              Visit Fiverr Profile
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-foreground/70 text-sm">
              © 2026 Yasir Ali. All rights reserved.
            </p>
            <div className="flex gap-6">
              {[
                { label: 'GitHub', href: 'https://github.com/yasir045/' },
                { label: 'LinkedIn', href: 'https://linkedin.com/in/yasir-ali-66a292319' },
                { label: 'Email', href: 'mailto:realfacts045@gmail.com' },
              ].map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  target={link.href.startsWith('http') && !link.href.startsWith('mailto') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') && !link.href.startsWith('mailto') ? 'noopener noreferrer' : undefined}
                  className="text-sm text-foreground/70 hover:text-accent transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
