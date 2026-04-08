import { 
  Headset, 
  ShieldCheck, 
  Code2, 
  Award, 
  CheckCircle2, 
  BarChart3, 
  Cpu, 
  Globe, 
  Mail, 
  Github, 
  Linkedin, 
  ExternalLink,
  ChevronRight,
  Database,
  Layout,
  Zap,
  Target
} from 'lucide-react';

export const PERSONAL_INFO = {
  name: "Romel B Montiagodo",
  roles: [
    {
      title: "Senior Customer Support Professional",
      icon: Headset,
      description: "Results-driven professional with 12+ years in high-volume BPO environments. Expert in Team Leadership, Quality Assurance, and Fraud Analysis."
    },
    {
      title: "QA Professional & Six Sigma Yellow Belt",
      icon: ShieldCheck,
      description: "Detail-oriented QA expert with a proven track record of maintaining strict compliance and driving CSAT/NPS to 95%."
    },
    {
      title: "Junior Full-stack Developer",
      icon: Code2,
      description: "Adaptable developer building robust, end-to-end web applications with a focus on modern UI/UX and business results."
    }
  ],
  bio: "A multi-faceted professional bridging the gap between operational excellence and technical innovation. With over a decade of experience in customer-centric roles and a growing expertise in full-stack development, I bring a unique perspective to every project I undertake.",
  social: {
    email: "romhel.montiagodo13@gmail.com",
    linkedin: "https://linkedin.com/in/romhelmontiagodo",
    github: "https://github.com/romhelmontiagodo"
  }
};

export const SKILLS = {
  operations: [
    { name: "Team Leadership (SME)", icon: Target },
    { name: "Quality Assurance (QA)", icon: ShieldCheck },
    { name: "Strategic Training", icon: Award },
    { name: "Process Improvement", icon: Zap }
  ],
  technical_risk: [
    { name: "Technical Support (T1/T2)", icon: Cpu },
    { name: "Fraud Analysis", icon: ShieldCheck },
    { name: "Risk Mitigation", icon: ShieldCheck },
    { name: "Transaction Investigation", icon: BarChart3 }
  ],
  development: [
    { name: "HTML5/CSS3/JS", icon: Layout },
    { name: "Node.js/Python/PHP", icon: Database },
    { name: "React/Tailwind", icon: Globe },
    { name: "SQL/RDBMS", icon: Database }
  ],
  design: [
    { name: "UI/UX Design", icon: Layout },
    { name: "Responsive Layouts", icon: Globe },
    { name: "Graphic Design", icon: Layout },
    { name: "Digital Marketing", icon: BarChart3 }
  ]
};

export const EXPERIENCE_HIGHLIGHTS = [
  {
    title: "Operational Excellence",
    metric: "95%",
    label: "CSAT/NPS Score",
    description: "Consistently maintained high satisfaction scores through data-driven coaching and process optimization."
  },
  {
    title: "Quality Auditing",
    metric: "50+",
    label: "Daily Audits",
    description: "Expert in high-volume auditing across call, email, and live chat channels."
  },
  {
    title: "Experience",
    metric: "12+",
    label: "Years in BPO",
    description: "Extensive background in leadership, QA, and technical support roles."
  }
];

export const WORK_HISTORY = [
  {
    company: "Concentrix",
    role: "Email/Chat Sales Support Representative",
    period: "September 2024 – May 2025",
    description: "Delivered high-tier professional support via email and live chat, managing product inquiries and payment reconciliation.",
    achievements: [
      "Optimized the customer journey by providing personalized product recommendations to drive conversions.",
      "Collaborated with cross-functional teams to resolve complex issues, consistently exceeding CSAT and performance KPIs."
    ]
  },
  {
    company: "Ibex Global Solution",
    role: "Subject Matter Expert (SME) / Acting Supervisor",
    period: "January 2023 – July 2024",
    description: "Acted as primary technical resource and mentor, providing expert guidance on process clarifications for the production team.",
    achievements: [
      "Assumed interim supervisory responsibilities, overseeing daily operations and monitoring performance metrics.",
      "Managed high-level escalations, ensuring service excellence and rapid dispute resolution.",
      "Conducted targeted coaching and training sessions to improve team accuracy and quality standards."
    ]
  },
  {
    company: "Ibex Global Solution",
    role: "Email and Chat Support Representative",
    period: "July 2020 – December 2022",
    description: "Resolved multi-channel inquiries regarding order management, payment processing, and account security.",
    achievements: [
      "Investigated and mitigated transaction disputes to ensure a seamless buyer-seller experience.",
      "Partnered with internal departments to escalate technical bottlenecks and contribute to process improvement."
    ]
  },
  {
    company: "The Results Companies",
    role: "Quality Assurance Analyst",
    period: "September 2018 – June 2020",
    description: "Evaluated customer interactions across voice and digital channels to ensure adherence to compliance and service benchmarks.",
    achievements: [
      "Identified performance trends and delivered data-driven insights to agents and management.",
      "Developed strategic training programs to reduce error rates and boost service delivery standards."
    ]
  },
  {
    company: "The Results Companies",
    role: "Fraud Analyst",
    period: "January 2018 – August 2018",
    description: "Monitored real-time online transactions to detect, prevent, and mitigate fraudulent activity.",
    achievements: [
      "Conducted deep-dive investigations into suspicious patterns to minimize financial liability.",
      "Collaborated with security teams to reduce chargebacks through refined detection strategies."
    ]
  },
  {
    company: "The Results Companies",
    role: "Technical Support Representative",
    period: "June 2017 – December 2017",
    description: "Provided Tier 1 technical assistance for hardware, software, and network connectivity issues.",
    achievements: [
      "Maintained a high first-call resolution (FCR) rate through documented troubleshooting steps."
    ]
  },
  {
    company: "TechMahindra LTD",
    role: "Technical Support Representative",
    period: "February 2013 – June 2016",
    description: "Delivered comprehensive remote and on-site IT support, diagnosing hardware and software glitches.",
    achievements: [
      "Maintained critical IT infrastructure to minimize system downtime and ensure operational efficiency."
    ]
  }
];

export const CERTIFICATIONS = [
  {
    title: "Certified Associate in Python Programming",
    issuer: "OpenEDG Python Institute",
    date: "March 2026",
    icon: Database,
    image: "https://picsum.photos/seed/python/400/300"
  },
  {
    title: "Certified Entry-Level JavaScript Programmer",
    issuer: "OpenEDG JS Institute",
    date: "March 2026",
    icon: Globe,
    image: "https://picsum.photos/seed/js/400/300"
  },
  {
    title: "AI-Powered Performance Ads",
    issuer: "Google",
    date: "September 2025",
    icon: Zap,
    image: "https://picsum.photos/seed/googleai/400/300"
  },
  {
    title: "Networking in Google Cloud",
    issuer: "Google Cloud",
    date: "March 2026",
    icon: ShieldCheck,
    image: "https://picsum.photos/seed/gcp/400/300"
  },
  {
    title: "Build Your First Agent with ADK",
    issuer: "Google Cloud",
    date: "March 2026",
    icon: Zap,
    image: "https://picsum.photos/seed/agent/400/300"
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "February 2026",
    icon: ShieldCheck,
    image: "https://picsum.photos/seed/cyber/400/300"
  },
  {
    title: "Social Media Management",
    issuer: "VirtualAssist Online",
    date: "March 2024",
    icon: Target,
    image: "https://picsum.photos/seed/social/400/300"
  },
  {
    title: "Six Sigma Yellow Belt",
    issuer: "Council for Six Sigma Certification",
    date: "March 2026",
    icon: ShieldCheck
  }
];

export const PROJECTS = [
  {
    title: "Infrastructure Dashboard",
    description: "A high-performance monitoring system for network administration and service management.",
    image: "https://picsum.photos/seed/dashboard/800/600",
    tags: ["React", "Node.js", "Tailwind"],
    link: "https://example.com/demo1",
    github: "https://github.com/romhelmontiagodo/dashboard",
    challenges: "Managing real-time data streams from multiple network nodes without performance degradation.",
    solutions: "Implemented WebSocket-based updates and optimized React rendering with memoization and virtualization."
  },
  {
    title: "QA Calibration Tool",
    description: "Data-driven platform for BPO quality assurance, calibration sessions, and performance tracking.",
    image: "https://picsum.photos/seed/quality/800/600",
    tags: ["TypeScript", "Express", "PostgreSQL"],
    link: null,
    github: "https://github.com/romhelmontiagodo/qa-tool",
    challenges: "Ensuring data consistency across different QA teams and handling complex scoring algorithms.",
    solutions: "Developed a robust backend with strict TypeScript types and comprehensive unit tests for scoring logic."
  },
  {
    title: "Fraud Detection System",
    description: "Real-time transaction investigation and risk mitigation tool for high-volume environments.",
    image: "https://picsum.photos/seed/security/800/600",
    tags: ["Python", "React", "D3.js"],
    link: "https://example.com/demo3",
    github: "https://github.com/romhelmontiagodo/fraud-detection",
    challenges: "Visualizing massive amounts of transaction data to identify patterns of fraudulent activity.",
    solutions: "Leveraged D3.js for high-performance data visualization and implemented server-side filtering for large datasets."
  }
];
