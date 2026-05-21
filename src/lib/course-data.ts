export interface Course {
  id: number;
  title: string;
  instructor: string;
  duration: string;
  rating: number;
  level: string;
  description: string;
  image: string;
  category: string;
  curriculum?: string[];
  students?: number;
  price?: string;
}

export const courses: Course[] = [
  {
    id: 1,
    title: "Complete Web Development Bootcamp",
    instructor: "John Doe",
    duration: "20 hours",
    rating: 4.8,
    level: "Beginner",
    description: "Learn full-stack web development from scratch. Master HTML, CSS, JavaScript, React, Node.js, and databases. Build real-world projects and kickstart your career as a web developer.",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop",
    category: "Development",
    curriculum: [
      "Introduction to Web Development",
      "HTML5 & CSS3 Fundamentals",
      "JavaScript ES6+",
      "React.js Basics",
      "Node.js & Express",
      "Databases & SQL",
      "Building REST APIs",
      "Deployment & DevOps"
    ],
    students: 15420,
    price: "$49.99"
  },
  {
    id: 2,
    title: "UI/UX Design Masterclass",
    instructor: "Sarah Johnson",
    duration: "15 hours",
    rating: 4.9,
    level: "Intermediate",
    description: "Master modern UI/UX design principles using Figma. Learn user research, wireframing, prototyping, and create stunning interfaces that delight users.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
    category: "Design",
    curriculum: [
      "Design Thinking Process",
      "User Research Methods",
      "Wireframing & Prototyping",
      "Visual Design Principles",
      "Figma Mastery",
      "Design Systems",
      "Usability Testing",
      "Portfolio Building"
    ],
    students: 12850,
    price: "$39.99"
  },
  {
    id: 3,
    title: "Digital Marketing Strategy",
    instructor: "Mike Chen",
    duration: "12 hours",
    rating: 4.7,
    level: "Beginner",
    description: "Learn comprehensive digital marketing strategies including SEO, social media marketing, content marketing, email campaigns, and analytics.",
    image: "https://images.unsplash.com/photo-1432889821006-3149403f4407?w=600&h=400&fit=crop",
    category: "Marketing",
    curriculum: [
      "Digital Marketing Fundamentals",
      "SEO & Keyword Research",
      "Social Media Marketing",
      "Content Strategy",
      "Email Marketing",
      "Google Analytics",
      "Paid Advertising",
      "ROI Tracking"
    ],
    students: 9870,
    price: "$34.99"
  },
  {
    id: 4,
    title: "Data Science & Machine Learning",
    instructor: "Dr. Emily Park",
    duration: "25 hours",
    rating: 4.9,
    level: "Advanced",
    description: "Dive deep into data science with Python, statistics, machine learning algorithms, and neural networks. Work on real datasets and build AI models.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    category: "Data Science",
    curriculum: [
      "Python for Data Science",
      "Statistics & Probability",
      "Data Wrangling",
      "Data Visualization",
      "Machine Learning Algorithms",
      "Deep Learning",
      "NLP Fundamentals",
      "MLOps & Deployment"
    ],
    students: 11200,
    price: "$59.99"
  },
  {
    id: 5,
    title: "Mobile App Development with React Native",
    instructor: "Alex Rodriguez",
    duration: "18 hours",
    rating: 4.6,
    level: "Intermediate",
    description: "Build cross-platform mobile apps with React Native. Learn to create iOS and Android apps from a single codebase with native performance.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
    category: "Development",
    curriculum: [
      "React Native Basics",
      "Navigation & Routing",
      "State Management",
      "Native APIs Integration",
      "Animations",
      "App Store Deployment",
      "Performance Optimization",
      "Testing & Debugging"
    ],
    students: 8750,
    price: "$44.99"
  },
  {
    id: 6,
    title: "Graphic Design Fundamentals",
    instructor: "Lisa Wang",
    duration: "10 hours",
    rating: 4.5,
    level: "Beginner",
    description: "Learn the fundamentals of graphic design including typography, color theory, layout design, and branding. Master Adobe Illustrator and Photoshop.",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&h=400&fit=crop",
    category: "Design",
    curriculum: [
      "Design Principles",
      "Color Theory",
      "Typography Basics",
      "Layout & Composition",
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Branding & Identity",
      "Print vs Digital Design"
    ],
    students: 7630,
    price: "$29.99"
  },
  {
    id: 7,
    title: "Cloud Computing with AWS",
    instructor: "David Thompson",
    duration: "22 hours",
    rating: 4.8,
    level: "Intermediate",
    description: "Master cloud computing with Amazon Web Services. Learn EC2, S3, Lambda, DynamoDB, and prepare for the AWS Solutions Architect certification.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
    category: "Development",
    curriculum: [
      "Cloud Computing Concepts",
      "AWS Fundamentals",
      "EC2 & Compute Services",
      "S3 & Storage",
      "Lambda & Serverless",
      "DynamoDB & Databases",
      "Networking & VPC",
      "Security & IAM"
    ],
    students: 10350,
    price: "$54.99"
  },
  {
    id: 8,
    title: "Business Communication & Leadership",
    instructor: "Jennifer Adams",
    duration: "8 hours",
    rating: 4.4,
    level: "Beginner",
    description: "Develop essential business communication and leadership skills. Master public speaking, negotiation, team management, and strategic thinking.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
    category: "Business",
    curriculum: [
      "Effective Communication",
      "Public Speaking",
      "Negotiation Skills",
      "Team Leadership",
      "Conflict Resolution",
      "Strategic Thinking",
      "Emotional Intelligence",
      "Presentation Skills"
    ],
    students: 6540,
    price: "$24.99"
  }
];

export const instructors = [
  {
    name: "John Doe",
    role: "Full-Stack Developer",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
    students: 15420,
    courses: 8,
    bio: "15+ years of experience in web development. Former tech lead at Google."
  },
  {
    name: "Sarah Johnson",
    role: "UX Design Lead",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
    students: 12850,
    courses: 6,
    bio: "Award-winning designer with expertise in user-centered design methodologies."
  },
  {
    name: "Dr. Emily Park",
    role: "AI Research Scientist",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
    students: 11200,
    courses: 5,
    bio: "PhD in Machine Learning. Published 30+ research papers in top AI conferences."
  },
  {
    name: "Mike Chen",
    role: "Marketing Director",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
    students: 9870,
    courses: 7,
    bio: "Scaled multiple startups to millions of users through innovative marketing."
  }
];

export const learningTips = [
  {
    title: "Pomodoro Technique",
    description: "Study in focused 25-minute intervals followed by 5-minute breaks. This improves concentration and prevents burnout.",
    icon: "⏰"
  },
  {
    title: "Active Recall",
    description: "Instead of re-reading notes, test yourself regularly. This strengthens neural pathways and improves long-term retention.",
    icon: "🧠"
  },
  {
    title: "Spaced Repetition",
    description: "Review material at increasing intervals over time. This technique is proven to move knowledge from short-term to long-term memory.",
    icon: "🔄"
  },
  {
    title: "Teach Others",
    description: "Explain concepts to someone else. Teaching forces you to organize your knowledge and identify gaps in your understanding.",
    icon: "👨‍🏫"
  }
];

export function getCourseById(id: number): Course | undefined {
  return courses.find(course => course.id === id);
}

export function getPopularCourses(): Course[] {
  return [...courses].sort((a, b) => b.rating - a.rating).slice(0, 3);
}

export function getTrendingCourses(): Course[] {
  return [...courses].sort((a, b) => (b.students || 0) - (a.students || 0)).slice(0, 4);
}

export function filterCoursesByTitle(query: string): Course[] {
  if (!query.trim()) return courses;
  const lower = query.toLowerCase();
  return courses.filter(course => course.title.toLowerCase().includes(lower));
}
