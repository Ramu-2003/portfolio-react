// Portfolio Data - Edit this file to customize your portfolio

export const personalData = {
  name: "John Doe",
  title: "Full Stack Developer & UI/UX Designer",
  email: "john.doe@example.com",
  phone: "+1 (555) 123-4567",
  location: "San Francisco, CA",
  website: "www.johndoe.com",
  linkedin: "linkedin.com/in/johndoe",
  github: "github.com/johndoe",
  twitter: "twitter.com/johndoe",
  bio: "Passionate full-stack developer with 5+ years of experience building scalable web applications and creating intuitive user experiences. I specialize in React, Node.js, and modern cloud technologies.",
  resumeUrl: "#",
  profileImage: null, // Add your image path here
};

export const stats = [
  { label: "Years Experience", value: "5+" },
  { label: "Projects Completed", value: "50+" },
  { label: "Happy Clients", value: "30+" },
  { label: "Awards Won", value: "10+" },
];

export const skills = [
  { name: "React & Next.js", level: 95, category: "Frontend" },
  { name: "TypeScript", level: 90, category: "Frontend" },
  { name: "Node.js & Express", level: 88, category: "Backend" },
  { name: "Python & Django", level: 85, category: "Backend" },
  { name: "PostgreSQL & MongoDB", level: 82, category: "Database" },
  { name: "AWS & Cloud Services", level: 80, category: "DevOps" },
  { name: "Docker & Kubernetes", level: 78, category: "DevOps" },
  { name: "Figma & UI/UX", level: 85, category: "Design" },
];

export const technologies = [
  "React", "Next.js", "TypeScript", "Node.js", "Python", 
  "PostgreSQL", "MongoDB", "AWS", "Docker", "GraphQL",
  "Tailwind CSS", "Git", "Figma", "Redis", "Kubernetes"
];

export const experience = [
  {
    id: 1,
    role: "Senior Full Stack Developer",
    company: "Tech Solutions Inc.",
    location: "San Francisco, CA",
    duration: "2022 - Present",
    type: "Full-time",
    description: "Leading development of enterprise-scale web applications serving 1M+ users. Architected microservices infrastructure and mentored team of 8 developers.",
    achievements: [
      "Reduced application load time by 60% through optimization",
      "Implemented CI/CD pipeline reducing deployment time by 70%",
      "Led migration from monolith to microservices architecture",
    ],
  },
  {
    id: 2,
    role: "Full Stack Developer",
    company: "Digital Innovations",
    location: "New York, NY",
    duration: "2020 - 2022",
    type: "Full-time",
    description: "Developed and maintained multiple client projects using React, Node.js, and cloud technologies. Collaborated with design team to implement responsive UI/UX.",
    achievements: [
      "Built real-time collaboration feature used by 50k+ users",
      "Developed reusable component library used across 5 projects",
      "Improved code coverage from 45% to 85%",
    ],
  },
  {
    id: 3,
    role: "Junior Web Developer",
    company: "StartUp Hub",
    location: "Austin, TX",
    duration: "2019 - 2020",
    type: "Full-time",
    description: "Started my professional journey building responsive websites and web applications. Worked closely with senior developers to learn best practices.",
    achievements: [
      "Delivered 15+ client projects on time",
      "Learned and implemented modern JavaScript frameworks",
      "Contributed to open-source projects",
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-featured e-commerce platform with real-time inventory, payment processing, and admin dashboard. Built with scalability in mind.",
    image: null,
    tags: ["Next.js", "Node.js", "PostgreSQL", "Stripe", "Redis"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Collaborative task management application with real-time updates, file sharing, and team analytics. Features drag-and-drop interface.",
    image: null,
    tags: ["React", "Socket.io", "Express", "MongoDB", "Docker"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 3,
    title: "AI Content Generator",
    description: "AI-powered content generation tool that helps marketers create SEO-optimized content. Integrates with multiple AI providers.",
    image: null,
    tags: ["Python", "FastAPI", "React", "OpenAI", "AWS"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 4,
    title: "Social Media Dashboard",
    description: "Analytics dashboard for social media managers to track performance across multiple platforms in one place.",
    image: null,
    tags: ["Vue.js", "D3.js", "Node.js", "GraphQL"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 5,
    title: "Fitness Tracking App",
    description: "Mobile-first fitness tracking application with workout plans, progress tracking, and social features.",
    image: null,
    tags: ["React Native", "Firebase", "Node.js", "TensorFlow"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 6,
    title: "Real Estate Platform",
    description: "Property listing platform with virtual tours, mortgage calculator, and advanced search filters.",
    image: null,
    tags: ["Next.js", "Prisma", "PostgreSQL", "Mapbox"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
];

export const services = [
  {
    id: 1,
    title: "Web Development",
    description: "Custom web applications built with modern technologies. From landing pages to complex SaaS platforms.",
    icon: "Code",
  },
  {
    id: 2,
    title: "Mobile Development",
    description: "Cross-platform mobile applications using React Native. Native performance with shared codebase.",
    icon: "Smartphone",
  },
  {
    id: 3,
    title: "UI/UX Design",
    description: "User-centered design that converts. Wireframes, prototypes, and high-fidelity designs.",
    icon: "Palette",
  },
  {
    id: 4,
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure on AWS, GCP, or Azure. DevOps and CI/CD implementation.",
    icon: "Cloud",
  },
  {
    id: 5,
    title: "API Development",
    description: "RESTful and GraphQL APIs designed for performance, security, and developer experience.",
    icon: "Server",
  },
  {
    id: 6,
    title: "Consulting",
    description: "Technical consulting for architecture decisions, code reviews, and team mentoring.",
    icon: "MessageSquare",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "CEO, TechStart",
    content: "John delivered exceptional work on our platform. His attention to detail and technical expertise exceeded our expectations. Highly recommended!",
    image: null,
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "CTO, DataFlow",
    content: "Working with John was a game-changer for our startup. He transformed our MVP into a scalable product that our users love.",
    image: null,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Product Manager, InnovateCo",
    content: "John's ability to understand business requirements and translate them into technical solutions is remarkable. A true professional.",
    image: null,
  },
];

export const education = [
  {
    id: 1,
    degree: "Master of Science in Computer Science",
    school: "Stanford University",
    duration: "2017 - 2019",
    description: "Specialized in Artificial Intelligence and Distributed Systems",
  },
  {
    id: 2,
    degree: "Bachelor of Science in Software Engineering",
    school: "MIT",
    duration: "2013 - 2017",
    description: "Dean's List, Graduated with Honors",
  },
];

export const certifications = [
  { name: "AWS Solutions Architect Professional", issuer: "Amazon Web Services", year: "2023" },
  { name: "Google Cloud Professional Developer", issuer: "Google", year: "2022" },
  { name: "MongoDB Certified Developer", issuer: "MongoDB University", year: "2021" },
];

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];
