export interface Project {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  imageUrl: string;
  videoUrl?: string;
  githubUrl: string;
  tools: string[];
  category: string;
  slug: string;
  projectStartDate: Date;
  projectStatus: string;
  liveDemoUrl?: string;
  keyFeatures?: string[];
  galleryImages?: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  company?: string;
  avatarUrl?: string;
}

export const projectsData: Project[] = [
  {
    id: "1",
    title: "Ecommerce Full-stack Website",
    slug: "ecommerce-website",
    shortDescription: "A simple and functional e-commerce website with user login and shopping cart features.",
    description: "This project showcases the core functionality of an e-commerce platform, including secure user authentication, product listing, and a responsive add-to-cart system. Built using PHP and MySQL, it serves as a foundation for more advanced features like payment integration and order tracking, while demonstrating clean backend logic and modular design.",
    imageUrl: "/images/devconsole.site_project_1_.png",
    githubUrl: "https://github.com/321Mani/website",
    tools: [ "HTML5", "CSS", "Bootstrap", "PHP", "MySQL" ],
    category: "Web",
    projectStartDate: new Date("2023-05-27"),
    projectStatus: "Completed",
    liveDemoUrl: "https://devconsole.site/project_1/",
    // keyFeatures: [ "Secure user authentication with Clerk", "Dynamic product catalog with search and filtering", "Fully functional shopping cart", "Stripe integration for payments (test mode)", "Integrated chatbot for customer support" ],
    galleryImages: [ "/images/devconsole.site_project_1_.png" ]
  },
  {
    id: "2",
    title: "Estimation tool",
    slug: "Building-Estimation-tool",
    shortDescription: "A full-stack building estimation tool with result export and automated email delivery.",
    description: "This custom web application streamlines the process of calculating building costs based on user inputs. Built with a combination of HTML, CSS, JavaScript, jQuery, PHP, and Python, it features a dynamic form interface, real-time calculation logic, and backend processing with MySQL. Final estimation results can be exported and emailed automatically, making it a practical solution for construction professionals and agencies.",
    imageUrl: "/images/devconsole.site_project_2_.png/",
    githubUrl: "https://github.com//",
    tools: [ "HTML5", "CSS", "Bootstrap", "jQuery", "PHP", "Python", "MySQL" ],
    category: "Web",
    projectStartDate: new Date("2025-06-27"),
    projectStatus: "In Progress",
    liveDemoUrl: "",
    keyFeatures: [ "User-friendly interface optimized for mobile", "Real-time inventory updates", "Admin dashboard for content management", "Fast and responsive user experience" ],
    galleryImages: [ "/images/devconsole.site_project_2_.png/" ]
  },
  {
    id: "3",
    title: "3D Model Viewer",
    slug: "online-3D-Viewer",
    shortDescription: "A web-based 3D model viewer with inspector tools and AR rendering for real-time GLB analysis.",
    description: "Built with Babylon.js and model-viewer, this application provides a complete interface for reviewing and inspecting 3D models in the browser. It includes debug tools such as bounding boxes, pivot lines, dimension overlays, polycount metrics, and masking options for visual refinement. The AR view lets users project models into real space, offering an immersive product visualization experience. Developed using HTML, CSS, Bootstrap, jQuery, and modern WebGL frameworks.",
    imageUrl: "/images/projects/images/devconsole.site_project_3_.png",
    githubUrl: "https://github.com/",
    tools: [ "HTML5", "CSS", "BOOTSTRAP", "Javascript", "jQuery", "ModelViewer", "Babylon JS", "PHP", "MySQl",  ],
    category: "Web",
    projectStartDate: new Date("2025-07-01"),
    projectStatus: "Not Started",
    liveDemoUrl: "",
    keyFeatures: [ "Responsive and interactive UI", "Client-side data fetching and caching", "Integration with a Node.js backend", "Seamless chatbot widget integration" ],
    galleryImages: [ "/images/projects/images/devconsole.site_project_3_.png" ]
  },
  // {
      //   id: "4",
      //   title: "Online Bookstore Backend",
      //   slug: "online-bookstore-project-backend",
      //   shortDescription: "The server-side API for the collaborative online bookstore project.",
      //   description: "This is the backend component of the Software Architecture final exam project. While my primary role was on the frontend, I worked closely with the backend team to define API endpoints and data structures. The backend provides RESTful APIs for managing books, users, and orders.",
      //   imageUrl: "/images/projects/bookstore-project-backend.png",
      //   githubUrl: "https://github.com/HieuTrungMc/bookstore-backend-nodejs",
      //   tools: [ "Node.js", "Express.js", "Prisma", "MariaDB", "JWT" ],
      //   category: "Web",
      //   projectStartDate: new Date("2025-01-11"),
      //   projectStatus: "Completed",
      //   keyFeatures: [ "RESTful API design", "Secure authentication with JSON Web Tokens (JWT)", "Database management with Prisma ORM", "Structured data models for books and users" ],
      //   galleryImages: [ "/images/projects/bookstore-project-backend.png" ]
  // },
  // {
  //   id: "5",
  //   title: "Bookstore Chatbot",
  //   slug: "bookstore-chatbot",
  //   shortDescription: "A Python-based chatbot to assist users with book searches.",
  //   description: "This component of the bookstore project involved creating a chatbot from the ground up. The bot is designed to understand natural language queries, search the bookstore's database for relevant books, and provide helpful recommendations to users. This was my first foray into applying NLP techniques in a practical application.",
  //   imageUrl: "/images/projects/bookstore-project-chatbot.png",
  //   githubUrl: "https://github.com/dhlananhh/bookstore_chatbot",
  //   tools: [ "Python", "Flask", "NLP", "JavaScript", "MariaDB" ],
  //   category: "AI",
  //   projectStartDate: new Date("2025-01-11"),
  //   projectStatus: "Completed",
  //   keyFeatures: [ "Natural Language Processing (NLP) for query understanding", "Direct database querying for real-time results", "Simple web interface for interaction", "Designed for easy integration into the frontend" ],
  //   galleryImages: [ "/images/projects/bookstore-project-chatbot.png" ]
  // },
  // {
  //   id: "7",
  //   title: "ChatHub-Web",
  //   slug: "chathub-web",
  //   shortDescription: "A real-time, web-based chat application for instant communication and collaboration.",
  //   description: "This project demonstrates the ability to build a real-time chat platform using modern web technologies. The focus was on creating a responsive and engaging user experience with features like live messaging, user presence indicators, and a clean interface, proving skills in handling real-time, bi-directional communication on the web.",
  //   imageUrl: "/images/projects/chathub-web.png",
  //   githubUrl: "https://github.com/dhlananhh/ChatHub-Web",
  //   tools: [ "Next.js", "TailwindCSS", "TypeScript" ],
  //   category: "Web",
  //   projectStartDate: new Date("2024-09-15"),
  //   projectStatus: "Completed",
  //   liveDemoUrl: "https://chathub-web-liard.vercel.app/",
  //   keyFeatures: [ "Real-time messaging functionality", "Modern and clean user interface", "User authentication and profiles", "Responsive design for both mobile and desktop" ],
  //   galleryImages: [ "/images/projects/chathub-web.png" ]
  // },
  // {
  //   id: "8",
  //   title: "ForeverBuy Ecommerce Website",
  //   slug: "foreverbuy-ecommerce-website",
  //   shortDescription: "A stylish and modern e-commerce storefront with a focus on seamless user experience.",
  //   description: "ForeverBuy is another take on a modern e-commerce platform, focusing on a minimalistic and clean UI/UX design. This project showcases the ability to build a visually appealing and highly performant online store, with smooth animations, fast page loads, and a checkout process designed to maximize conversion.",
  //   imageUrl: "/images/projects/foreverbuy-ecommerce.png",
  //   githubUrl: "https://github.com/dhlananhh/ForeverBuy-Ecommerce",
  //   tools: [ "Next.js", "TailwindCSS", "TypeScript" ],
  //   category: "Web",
  //   projectStartDate: new Date("2024-07-20"),
  //   projectStatus: "Completed",
  //   liveDemoUrl: "https://forever-frontend-hazel.vercel.app/",
  //   keyFeatures: [ "Minimalistic and clean UI/UX design", "Fast page loads optimized with Next.js", "Smooth page animations and transitions", "A streamlined, multi-step checkout flow" ],
  //   galleryImages: [ "/images/projects/foreverbuy-ecommerce.png" ]
  // },
  // {
  //   id: "9",
  //   title: "Chat with PDF",
  //   slug: "chat-with-pdf",
  //   shortDescription: "An AI-powered application to interactively chat with your PDF documents.",
  //   description: "This project provides a web interface for a powerful RAG (Retrieval-Augmented Generation) system. Users can upload a PDF document, and the application processes it to allow for natural language conversations about its content. It's a practical demonstration of combining modern frontend development with advanced AI capabilities to create a useful tool.",
  //   imageUrl: "/images/projects/chat-with-pdf.png",
  //   githubUrl: "https://github.com/dhlananhh/chat-with-pdf",
  //   tools: [ "Next.js", "TailwindCSS", "TypeScript", "Vercel AI SDK" ],
  //   category: "AI",
  //   projectStartDate: new Date("2024-10-05"),
  //   projectStatus: "Completed",
  //   liveDemoUrl: "https://chat-with-pdf-seven-omega.vercel.app/",
  //   keyFeatures: [ "PDF upload and processing functionality", "Interactive chat interface for Q&A", "Streaming responses for a real-time feel", "Integration with backend AI services" ],
  //   galleryImages: [ "/images/projects/chat-with-pdf.png" ]
  // },
  // {
  //   id: "10",
  //   title: "RAG System with Gemini & MongoDB",
  //   slug: "rag-system-with-gemini-and-mongodb-atlas",
  //   shortDescription: "A Q&A system powered by Google's Gemini and a MongoDB vector database.",
  //   description: "This project explores the Retrieval-Augmented Generation (RAG) architecture. It uses Google's generative AI to understand user questions and retrieves relevant information from a knowledge base stored as vector embeddings in MongoDB Atlas. The goal was to build a system that provides accurate answers based on a specific set of documents.",
  //   imageUrl: "/images/projects/rag_system.png",
  //   githubUrl: "https://github.com/dhlananhh/Build_RAG_System_with_Gemini_and_MongoDB",
  //   tools: [ "Python", "Google Generative AI", "MongoDB Atlas", "PyPDF" ],
  //   category: "AI",
  //   projectStartDate: new Date("2025-01-11"),
  //   projectStatus: "Completed",
  //   keyFeatures: [ "PDF document processing and text chunking", "Text embedding using the Gemini API", "Vector storage and search with MongoDB Atlas", "Generative question-answering based on retrieved context" ],
  //   galleryImages: [ "/images/projects/rag_system.png" ]
  // },
  // {
  //   id: "11",
  //   title: "RAG System with Gemini & ChromaDB",
  //   slug: "rag-system-with-gemini-and-chromadb",
  //   shortDescription: "An alternative RAG implementation using Gemini and the local vector store ChromaDB.",
  //   description: "Building on the previous RAG project, this version explores a different technology stack, replacing the cloud-based MongoDB Atlas with ChromaDB, a popular open-source vector database that can run locally. This demonstrates adaptability and understanding of different tools within the AI ecosystem.",
  //   imageUrl: "/images/projects/rag_system.png",
  //   githubUrl: "https://github.com/dhlananhh/Build_RAG_System_with_Gemini_and_ChromaDB",
  //   tools: [ "Python", "Google Generative AI", "ChromaDB", "LangChain" ],
  //   category: "AI",
  //   projectStartDate: new Date("2025-01-11"),
  //   projectStatus: "Completed",
  //   keyFeatures: [ "Uses LangChain for streamlined workflow", "Leverages the lightweight Gemini Flash model", "Operates with a local-first vector database (ChromaDB)", "Designed for rapid prototyping and offline use" ],
  //   galleryImages: [ "/images/projects/rag_system.png" ]
  // },
  // {
  //   id: "12",
  //   title: "Educational Mobile App",
  //   slug: "educational-app",
  //   shortDescription: "A cross-platform mobile application for interactive learning.",
  //   description: "This personal project aimed to explore mobile development using React Native. The concept is an educational app that provides users with interactive quizzes and lessons. It focuses on creating a smooth, native-like user experience on both iOS and Android from a single codebase.",
  //   imageUrl: "/images/projects/educational-app-project.png",
  //   githubUrl: "https://github.com/dhlananhh/Educational-App",
  //   tools: [ "React Native", "TypeScript", "Expo" ],
  //   category: "Mobile",
  //   projectStartDate: new Date("2024-11-01"),
  //   projectStatus: "Completed",
  //   keyFeatures: [ "Cross-platform compatibility (iOS & Android)", "Interactive quiz and lesson components", "State management for user progress", "Built using the Expo managed workflow for faster development" ],
  //   galleryImages: [ "/images/projects/educational-app-project.png" ]
  // },
];

export const testimonialsData: Testimonial[] = [
  {
    id: "1",
    quote: "Lan Anh's coding ability and meticulousness have been a great help to our dev team. The quality of her work consistently exceeded our expectations, and she was a pleasure to collaborate with.",
    author: "Jane Doe",
    company: "Senior Engineer, InnovateTech",
    avatarUrl: "/images/avatars/jane-doe.png",
  },
  {
    id: "2",
    quote: "Working with Lan Anh was very professional and efficient. She not only has excellent technical skills but also a remarkable ability to work in a team and adapt to new challenges wonderfully.",
    author: "John Smith",
    company: "Head of IT, Digital Solutions Co.",
    avatarUrl: "/images/avatars/john-smith.png",
  },
  {
    id: "3",
    quote: "As a Project Manager, I valued Lan Anh's clear communication and commitment to deadlines. She's a reliable developer who truly understands the project's vision and delivers accordingly.",
    author: "Michael Chen",
    company: "Project Manager, Agile Creators",
    avatarUrl: "/images/avatars/michael-chen.png",
  },
  {
    id: "4",
    quote: "It's rare to find a developer who has such a keen eye for design. Lan Anh brought our Figma designs to life with pixel-perfect accuracy and added insightful animations that enhanced the user experience.",
    author: "Sophia Rodriguez",
    company: "Lead UI/UX Designer, Creative Minds Agency",
    avatarUrl: "/images/avatars/sophia-rodriguez.png",
  },
  {
    id: "5",
    quote: "Pair-programming with Lan Anh was always a learning experience. She's a quick problem-solver and is always open to discussing new approaches. Her proficiency in React and Next.js is top-notch.",
    author: "David Lee",
    company: "Backend Developer, Synergy Systems",
    avatarUrl: "/images/avatars/david-lee.png",
  },
  {
    id: "6",
    quote: "Lan Anh consistently delivered high-quality, clean code that was easy to review and maintain. Her attention to detail and proactive approach made a significant impact on our product's stability.",
    author: "Emily White",
    company: "Tech Lead, QuantumLeap Software",
    avatarUrl: "/images/avatars/emily-white.png",
  }
];
