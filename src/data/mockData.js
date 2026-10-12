// Interview IQ - Comprehensive Mock Data & Knowledge Base

export const INITIAL_USER = {
  name: "Rahul Sharma",
  email: "rahul.sharma@university.edu",
  headline: "Aspiring Full Stack Engineer & Computer Science Student",
  degree: "B.Tech in Computer Science and Engineering",
  university: "National Institute of Technology",
  graduationYear: "2027",
  cgpa: "8.6 / 10.0",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300",
  location: "Bangalore, India",
  profileCompletion: 85,
  phone: "+91 98765 43210",
  github: "github.com/rahul-sharma-dev",
  linkedin: "linkedin.com/in/rahulsharma-tech",
  summary: "Final-year Computer Science undergraduate with hands-on experience in building modern React, Node.js, and RESTful full-stack applications. Strong foundation in Data Structures, Algorithms, and Software Engineering principles. Passionate about scalable web systems and AI integration.",
  skills: [
    { name: "React", level: 90, category: "Frontend", verified: true },
    { name: "JavaScript", level: 88, category: "Frontend", verified: true },
    { name: "HTML & CSS", level: 92, category: "Frontend", verified: true },
    { name: "Node.js", level: 80, category: "Backend", verified: true },
    { name: "Express.js", level: 82, category: "Backend", verified: true },
    { name: "MongoDB", level: 78, category: "Database", verified: true },
    { name: "SQL Basics", level: 65, category: "Database", verified: false },
    { name: "Git & GitHub", level: 85, category: "Tools", verified: true },
    { name: "REST APIs", level: 85, category: "Backend", verified: true },
    { name: "TypeScript", level: 45, category: "Frontend", verified: false },
    { name: "Docker", level: 25, category: "DevOps", verified: false },
    { name: "AWS Cloud", level: 20, category: "Cloud", verified: false },
    { name: "Automated Testing", level: 35, category: "QA", verified: false }
  ],
  softSkills: [
    "Problem Solving",
    "Technical Communication",
    "Team Collaboration",
    "Agile / Scrum Mindset",
    "Time Management",
    "Adaptability"
  ],
  projects: [
    {
      id: "p1",
      title: "Full-Stack E-Commerce Platform",
      role: "Lead Developer",
      tech: ["React", "Node.js", "Express", "MongoDB", "Redux", "Stripe API"],
      description: "Built a responsive online storefront with real-time product search, JWT-based user authentication, shopping cart state management, and Stripe payment gateway integration.",
      metrics: "Achieved 99.2% uptime and sub-200ms API response time."
    },
    {
      id: "p2",
      title: "Campus Placement Portal",
      role: "Full Stack Contributor",
      tech: ["React", "JavaScript", "Node.js", "PostgreSQL", "TailwindCSS"],
      description: "Developed candidate registration, automated resume shortlisting dashboard, and notification scheduling for over 1,200 university students.",
      metrics: "Streamlined placement coordinator workflow by 40%."
    }
  ],
  certifications: [
    { name: "Meta Frontend Developer Professional Certificate", issuer: "Coursera", year: "2025" },
    { name: "Complete Node.js Developer Bootcamp", issuer: "Udemy", year: "2025" },
    { name: "Foundational Data Structures in C++", issuer: "NPTEL", year: "2024" }
  ]
};

export const JOB_ROLES = [
  {
    id: "fullstack",
    title: "Full Stack Developer",
    category: "Software Engineering",
    description: "Build scalable end-to-end web architectures spanning React client interfaces, Node.js/Express backends, and databases.",
    avgSalary: "₹9.5 - 16 LPA",
    experienceLevels: ["Fresher", "1–2 Years", "3+ Years"],
    requiredSkills: [
      { name: "React", weight: 95, benchmark: 85 },
      { name: "JavaScript", weight: 95, benchmark: 85 },
      { name: "Node.js", weight: 90, benchmark: 80 },
      { name: "TypeScript", weight: 85, benchmark: 75 },
      { name: "MongoDB", weight: 75, benchmark: 70 },
      { name: "REST APIs", weight: 90, benchmark: 80 },
      { name: "Docker", weight: 70, benchmark: 65 },
      { name: "AWS Cloud", weight: 65, benchmark: 60 },
      { name: "Automated Testing", weight: 70, benchmark: 65 }
    ],
    recommendedCourses: [
      { title: "Production TypeScript for React & Node", platform: "Frontend Masters", hours: "12 hrs", level: "Intermediate" },
      { title: "Docker & Containerization for Full Stack Devs", platform: "Udemy", hours: "8 hrs", level: "Beginner-Intermediate" },
      { title: "AWS Cloud Practitioner & Serverless Foundations", platform: "AWS Skill Builder", hours: "15 hrs", level: "Beginner" }
    ]
  },
  {
    id: "frontend",
    title: "Frontend Developer",
    category: "UI/UX Engineering",
    description: "Craft pixel-perfect, accessible, and high-performance interactive web user interfaces using modern JavaScript frameworks.",
    avgSalary: "₹8.0 - 14 LPA",
    experienceLevels: ["Fresher", "1–2 Years", "3+ Years"],
    requiredSkills: [
      { name: "React", weight: 100, benchmark: 90 },
      { name: "JavaScript", weight: 100, benchmark: 90 },
      { name: "HTML & CSS", weight: 95, benchmark: 90 },
      { name: "TypeScript", weight: 90, benchmark: 80 },
      { name: "Next.js & SSR", weight: 80, benchmark: 70 },
      { name: "Performance & SEO", weight: 75, benchmark: 70 },
      { name: "Automated Testing", weight: 70, benchmark: 65 }
    ],
    recommendedCourses: [
      { title: "Modern Next.js 15 & Server Components", platform: "Vercel Academy", hours: "10 hrs", level: "Intermediate" },
      { title: "Web Performance & Core Web Vitals Deep Dive", platform: "web.dev", hours: "6 hrs", level: "Advanced" }
    ]
  },
  {
    id: "backend",
    title: "Backend Developer",
    category: "Systems & Cloud",
    description: "Design robust APIs, microservices, database schemas, message queues, and high-throughput server-side business logic.",
    avgSalary: "₹9.0 - 15 LPA",
    experienceLevels: ["Fresher", "1–2 Years", "3+ Years"],
    requiredSkills: [
      { name: "Node.js", weight: 95, benchmark: 85 },
      { name: "Express.js", weight: 90, benchmark: 80 },
      { name: "PostgreSQL / SQL", weight: 90, benchmark: 80 },
      { name: "MongoDB", weight: 80, benchmark: 75 },
      { name: "System Design", weight: 85, benchmark: 75 },
      { name: "Docker", weight: 80, benchmark: 70 },
      { name: "Redis Caching", weight: 75, benchmark: 65 }
    ],
    recommendedCourses: [
      { title: "Practical System Design for Backend Engineers", platform: "Educative", hours: "18 hrs", level: "Intermediate" },
      { title: "PostgreSQL High Performance & Query Optimization", platform: "Coursera", hours: "14 hrs", level: "Intermediate" }
    ]
  },
  {
    id: "aiml",
    title: "AI/ML Engineer",
    category: "Data Science & AI",
    description: "Develop, train, and deploy machine learning models, neural networks, natural language processing systems, and predictive pipelines.",
    avgSalary: "₹10.5 - 18 LPA",
    experienceLevels: ["Fresher", "1–2 Years", "3+ Years"],
    requiredSkills: [
      { name: "Python", weight: 100, benchmark: 90 },
      { name: "PyTorch / TensorFlow", weight: 90, benchmark: 80 },
      { name: "Scikit-Learn", weight: 85, benchmark: 80 },
      { name: "NLP & Transformers", weight: 85, benchmark: 75 },
      { name: "Data Preprocessing", weight: 90, benchmark: 85 },
      { name: "Model Deployment", weight: 80, benchmark: 70 }
    ],
    recommendedCourses: [
      { title: "Deep Learning Specialization", platform: "DeepLearning.AI", hours: "30 hrs", level: "Advanced" },
      { title: "Hugging Face Transformers for NLP", platform: "Hugging Face", hours: "10 hrs", level: "Intermediate" }
    ]
  },
  {
    id: "dataanalyst",
    title: "Data Analyst",
    category: "Analytics & BI",
    description: "Analyze complex business metrics, build executive BI dashboards, formulate SQL queries, and discover statistical growth patterns.",
    avgSalary: "₹7.5 - 12 LPA",
    experienceLevels: ["Fresher", "1–2 Years", "3+ Years"],
    requiredSkills: [
      { name: "SQL", weight: 100, benchmark: 90 },
      { name: "Python (Pandas)", weight: 90, benchmark: 80 },
      { name: "PowerBI / Tableau", weight: 90, benchmark: 85 },
      { name: "Data Visualization", weight: 85, benchmark: 80 },
      { name: "Statistical Analysis", weight: 80, benchmark: 75 }
    ],
    recommendedCourses: [
      { title: "Google Data Analytics Professional Certificate", platform: "Coursera", hours: "40 hrs", level: "Beginner" },
      { title: "Advanced SQL for Data Analysts", platform: "DataCamp", hours: "12 hrs", level: "Intermediate" }
    ]
  }
];

export const QUESTION_BANKS = {
  fullstack: [
    {
      id: 1,
      question: "Tell me about yourself and your journey with full-stack web development.",
      type: "HR & Introduction",
      expectedKeywords: ["education", "React", "Node.js", "full-stack", "projects", "passion", "problem solving"],
      idealAnswer: "I am a final-year Computer Science student passionate about building scalable full-stack applications. Over the past two years, I have built several production-like projects using React for responsive frontends and Node.js with MongoDB for backend APIs. For example, I developed a full-stack e-commerce system with secure authentication and payment workflows. I love solving real-world challenges through clean code.",
      sampleStrongAnswer: "Hello! I am a final-year Computer Science undergraduate with a deep focus on full-stack web development. My core technology stack revolves around React on the frontend and Node.js with Express and MongoDB on the backend. I have built end-to-end applications including an E-Commerce platform with payment integration and a Campus Placement portal. I am eager to apply my technical problem-solving skills and grow as a software engineer.",
      sampleWeakAnswer: "Hi, I am Rahul. I study Computer Science. I know HTML, CSS, JavaScript, and some React. I want a job as a developer to learn more things."
    },
    {
      id: 2,
      question: "What is the key architectural difference between frontend and backend development, and how do they communicate?",
      type: "Technical Core",
      expectedKeywords: ["client-side", "server-side", "UI/UX", "REST API", "HTTP/HTTPS", "database", "business logic", "JSON"],
      idealAnswer: "Frontend development refers to the client-side user interface that runs in the browser, handling user interaction, layout, and state rendering using HTML, CSS, and frameworks like React. Backend development represents the server-side environment responsible for business logic, authentication, and database operations. They communicate asynchronously across the network using protocols like HTTP/HTTPS through RESTful APIs or GraphQL, exchanging data serialized in JSON format.",
      sampleStrongAnswer: "The frontend is the client-side layer rendered inside the user's browser, focusing on user experience, state management, and interface reactivity using tools like React. The backend runs on servers or cloud environments, handling business rules, data persistence in databases like MongoDB or PostgreSQL, and security. They communicate via HTTP/HTTPS protocols through RESTful API endpoints exchanging structured JSON payloads with status codes and JWT authorization headers.",
      sampleWeakAnswer: "Frontend is what the user sees on the screen like buttons and colors. Backend is the database and server where files are stored. They connect using links and URLs."
    },
    {
      id: 3,
      question: "Explain a technical project you have worked on. What architectural decisions did you make, and how did you handle state or data flow?",
      type: "System & Projects",
      expectedKeywords: ["architecture", "React", "Node.js", "Redux/Context", "MongoDB", "authentication", "REST", "performance"],
      idealAnswer: "I built a full-stack E-Commerce web application. On the client side, I architected the UI using React with modular functional components and managed global cart state using Redux Toolkit to prevent unnecessary prop drilling. For the backend, I designed a RESTful API using Node.js and Express, connected to MongoDB with Mongoose schemas. I implemented JWT token authentication in HTTP-only cookies and integrated Stripe for checkout transactions.",
      sampleStrongAnswer: "In my Full-Stack E-Commerce project, I designed a decoupled client-server architecture. For state management, I utilized Redux Toolkit for global shopping cart and user authentication states, while using React query patterns for server data caching. On the backend, I built a modular Express.js architecture with separation of concerns between controllers, services, and Mongoose models, ensuring low latency and clean error handling.",
      sampleWeakAnswer: "I made an e-commerce website with React and Node.js. Users can login and add items to cart and buy them. I used MongoDB to store products and users."
    },
    {
      id: 4,
      question: "How do you approach debugging a difficult technical problem when an API request fails in production or development?",
      type: "Problem Solving",
      expectedKeywords: ["DevTools", "Network tab", "server logs", "status code", "payload", "reproduce", "breakpoints", "unit test"],
      idealAnswer: "My debugging methodology follows a systematic root-cause approach. First, I inspect the Browser DevTools Network tab to examine the exact HTTP status code (e.g., 400, 401, 500) and inspect the request payload and headers. Next, I check the server-side console logs and error stack traces. Once isolated, I reproduce the issue with unit tests or Postman, set breakpoints in code, verify database queries, and implement a targeted fix with validation.",
      sampleStrongAnswer: "When an API request fails, I start by inspecting the Network tab to check the HTTP status code, request headers, payload format, and CORS errors. Then I check server logs using Winston or console logs for runtime exceptions or unhandled promise rejections. I replicate the exact payload in Postman, step through the handler with debugger breakpoints, verify database connections, and once fixed, write automated regression tests to prevent recurrence.",
      sampleWeakAnswer: "If an API fails, I refresh the page and check the console. If it still fails, I look at the server code and add console.log everywhere until I find the error."
    },
    {
      id: 5,
      question: "Why should we hire you for this role, and how do your technical skills align with our engineering goals?",
      type: "Behavioral & Fit",
      expectedKeywords: ["passion", "full-stack", "fast learner", "teamwork", "scalable code", "ownership", "adaptability"],
      idealAnswer: "You should hire me because I combine solid computer science fundamentals with practical full-stack development experience. I have built and deployed end-to-end applications, demonstrating that I can take ownership of features from UI design down to backend API design. I am adaptable, eager to contribute to collaborative sprint environments, and committed to writing clean, maintainable code.",
      sampleStrongAnswer: "I bring a strong blend of foundational computer science knowledge and hands-on full-stack engineering experience. Having built real-world projects with React, Node.js, and databases, I can hit the ground running, communicate effectively across the stack, and continuously learn new technologies like TypeScript and Docker. I take immense pride in code quality and user-centric software design.",
      sampleWeakAnswer: "You should hire me because I am a hard worker and I want to work at your company. I have good marks in college and I am ready to work."
    },
    {
      id: 6,
      question: "How do you implement user authentication and authorization securely in a RESTful API?",
      type: "Technical Core",
      expectedKeywords: ["JWT", "bcrypt", "cookies", "refresh token", "HTTP-only", "middleware", "salting"],
      idealAnswer: "I hash passwords using bcrypt with a salt factor before saving to the database. For session management, I issue signed JWT access tokens with short TTLs and refresh tokens stored in secure, HTTP-only, SameSite cookies. I create authentication middleware to verify tokens and role-based authorization middleware to restrict endpoints.",
      sampleStrongAnswer: "I use bcrypt with salt rounds of 10 or 12 for password hashing. For authentication, I implement JSON Web Tokens with access and refresh token rotation. Access tokens are kept in memory and refresh tokens in HTTP-only cookies to prevent XSS. Endpoint authorization is enforced through Express middleware verifying role permissions.",
      sampleWeakAnswer: "I check if password matches in database and send a token to frontend."
    },
    {
      id: 7,
      question: "What is the difference between SQL and NoSQL databases, and when would you choose MongoDB over PostgreSQL?",
      type: "Technical Core",
      expectedKeywords: ["schema", "relational", "ACID", "documents", "scaling", "joins", "normalization"],
      idealAnswer: "SQL databases like PostgreSQL are relational, table-based, and enforce strict schemas with ACID guarantees, ideal for complex relationships like banking. NoSQL databases like MongoDB are document-oriented, schema-flexible, and horizontally scalable, well-suited for unstructured catalogs, real-time analytics, or rapid schema evolution.",
      sampleStrongAnswer: "PostgreSQL is relational with ACID compliance, relational foreign key constraints, and powerful indexing for structured data with heavy joins. MongoDB is document-based JSON (BSON), offering flexible schema models and simpler horizontal sharding. I choose MongoDB when documents represent natural aggregates, and Postgres when transactional integrity and complex joins are critical.",
      sampleWeakAnswer: "SQL uses tables and MongoDB uses documents. MongoDB is easier to use."
    },
    {
      id: 8,
      question: "Describe how the browser event loop works in JavaScript, including microtasks and macrotasks.",
      type: "Technical Core",
      expectedKeywords: ["call stack", "event loop", "callback queue", "microtask queue", "promises", "setTimeout"],
      idealAnswer: "JavaScript is single-threaded with a Call Stack. Synchronous code executes first. Asynchronous operations like Promises queue in the Microtask Queue, while setTimeout or DOM events queue in the Macrotask Queue. The Event Loop continuously checks if the Call Stack is empty; once clear, it drains all microtasks before picking the next macrotask.",
      sampleStrongAnswer: "JavaScript utilizes a single-threaded runtime with an execution stack and web APIs. When async tasks complete, promise resolutions enter the microtask queue, while timers enter the task queue. The event loop prioritizes draining all pending microtasks before processing the next macrotask from the queue.",
      sampleWeakAnswer: "The event loop runs async code in the background so the browser doesn't freeze."
    },
    {
      id: 9,
      question: "How do you optimize the loading speed and performance of a React application?",
      type: "Technical Core",
      expectedKeywords: ["lazy loading", "code splitting", "useMemo", "useCallback", "bundle size", "memo", "virtualization"],
      idealAnswer: "I optimize React by using React.lazy and Suspense for route-based code splitting, avoiding unnecessary re-renders with React.memo, useMemo, and useCallback, optimizing asset delivery with WebP images, utilizing list virtualization for long lists, and analyzing webpack/vite bundle sizes.",
      sampleStrongAnswer: "To optimize React performance, I implement route-level code splitting using React.lazy, memoize expensive calculations with useMemo, prevent child re-renders using useCallback, virtualize large data grids with react-window, and compress images and bundle chunks.",
      sampleWeakAnswer: "I make components smaller and remove extra console logs."
    },
    {
      id: 10,
      question: "Tell me about a time you had a technical disagreement with a team member. How did you resolve it?",
      type: "HR & Behavioral",
      expectedKeywords: ["collaboration", "communication", "listening", "trade-offs", "data-driven", "consensus"],
      idealAnswer: "In a college team project, my peer wanted to use raw state management while I advocated for Redux Toolkit. Instead of arguing, I proposed building a quick benchmark prototype of our shopping cart with both approaches. We compared boilerplate, readability, and debugging capabilities, and agreed on Redux Toolkit because it streamlined team collaboration.",
      sampleStrongAnswer: "During a semester project, a teammate wanted to use a NoSQL database while I suggested PostgreSQL for our transactional requirements. I scheduled a quick whiteboard discussion where we mapped out our entity relationships and transactional constraints. By focusing objectively on project requirements and benchmark trade-offs, we reached mutual consensus comfortably.",
      sampleWeakAnswer: "We disagreed on which database to use, but I convinced him that my choice was better."
    },
    {
      id: 11,
      question: "What are WebSockets, and how do they differ from standard HTTP REST polling?",
      type: "Technical Core",
      expectedKeywords: ["bi-directional", "full-duplex", "handshake", "TCP connection", "real-time", "latency", "headers"],
      idealAnswer: "HTTP is request-response and unidirectional, requiring repeated polling or long-polling with high header overhead. WebSockets provide a persistent, bi-directional, full-duplex TCP connection established via an HTTP upgrade handshake, enabling real-time low-latency messaging for applications like chat and live trading.",
      sampleStrongAnswer: "HTTP operates on a stateless client-initiated request-response cycle. In contrast, WebSockets initiate an HTTP handshake and upgrade to a persistent, full-duplex TCP socket connection, allowing either the server or client to push events instantaneously with minimal frame overhead.",
      sampleWeakAnswer: "WebSockets let servers send messages to frontend without refreshing the page."
    },
    {
      id: 12,
      question: "Explain the concept of Cross-Origin Resource Sharing (CORS) and how to configure it correctly.",
      type: "Security",
      expectedKeywords: ["same-origin policy", "preflight request", "OPTIONS", "Access-Control-Allow-Origin", "headers"],
      idealAnswer: "CORS is a browser security mechanism enforcing the Same-Origin Policy. When a web page requests resources from a different origin (domain, protocol, or port), the browser sends preflight OPTIONS requests. The server must return Access-Control-Allow-Origin headers specifying allowed domains, methods, and credentials.",
      sampleStrongAnswer: "CORS is a browser security protocol that prevents malicious websites from reading data from another origin without permission. For complex requests, browsers dispatch an OPTIONS preflight request. On the server side, I configure CORS middleware to whitelist specific trusted origins and specify permitted headers and credentials.",
      sampleWeakAnswer: "CORS is an error you get when your frontend and backend run on different ports."
    },
    {
      id: 13,
      question: "What is CI/CD, and how would you set up an automated deployment pipeline for a web app?",
      type: "DevOps & Deployment",
      expectedKeywords: ["Continuous Integration", "Continuous Deployment", "GitHub Actions", "automated tests", "docker", "build"],
      idealAnswer: "CI/CD automates software delivery. Continuous Integration automatically tests and builds code upon every pull request. Continuous Deployment automatically deploys passing builds to staging or production. I configure GitHub Actions workflows to lint, run Jest tests, build Docker containers, and deploy to cloud services like AWS or Render.",
      sampleStrongAnswer: "CI/CD stands for Continuous Integration and Continuous Deployment. I set up GitHub Actions workflows with stages: linting with ESLint, executing automated unit and integration tests, packaging artifacts into Docker containers, and pushing to cloud hosting like AWS ECS or Vercel on merged pull requests.",
      sampleWeakAnswer: "CI/CD is using GitHub to automatically deploy your website when you push code."
    },
    {
      id: 14,
      question: "Where do you see yourself professionally in the next 3 to 5 years?",
      type: "HR & Behavioral",
      expectedKeywords: ["growth", "mentorship", "system architecture", "leadership", "impact", "full-stack expertise"],
      idealAnswer: "Over the next 3 to 5 years, I aim to master distributed systems and cloud architecture as a Senior Full Stack Engineer. I want to take ownership of mission-critical user features, mentor junior developers, and contribute directly to technical architecture decisions that drive business growth.",
      sampleStrongAnswer: "In the next 3 to 5 years, I see myself growing into a senior engineering contributor who designs resilient system architectures. I look forward to taking end-to-end technical ownership, mentoring incoming college graduates, and deepening my expertise in scalable cloud platforms.",
      sampleWeakAnswer: "I see myself becoming a senior developer and leading a team."
    },
    {
      id: 15,
      question: "Do you have any questions for our engineering leadership or panel?",
      type: "HR & Behavioral",
      expectedKeywords: ["team culture", "engineering practices", "mentorship", "sprint cycles", "tech stack evolution"],
      idealAnswer: "Yes! What does a typical sprint cycle look like for an engineering team here, and what are the biggest technical challenges the team is currently working on scaling?",
      sampleStrongAnswer: "Thank you! I would love to learn how the engineering team approaches continuous learning and technical debt, and what successful impact looks like for a new engineer during their first 90 days.",
      sampleWeakAnswer: "No, I don't have any questions right now."
    }
  ],
  frontend: [
    {
      id: 1,
      question: "Tell me about yourself and why you chose to specialize in frontend development.",
      type: "HR & Introduction",
      expectedKeywords: ["React", "UI/UX", "JavaScript", "CSS", "responsiveness", "user experience", "components"],
      idealAnswer: "I am a frontend-focused developer passionate about creating responsive, accessible, and fluid user interfaces. I specialize in modern JavaScript and React, building reusable component design systems.",
      sampleStrongAnswer: "I am a web developer with a passion for frontend engineering. I specialize in React, JavaScript, CSS, and modern web APIs, focusing on creating seamless user experiences and responsive layouts.",
      sampleWeakAnswer: "I like making websites look good with HTML and CSS and React."
    },
    {
      id: 2,
      question: "How does the React Virtual DOM work, and how does React optimize UI rendering?",
      type: "Technical Core",
      expectedKeywords: ["Virtual DOM", "reconciliation", "diffing algorithm", "Fiber", "state change", "re-render", "keys"],
      idealAnswer: "React maintains a lightweight JavaScript representation of the actual DOM called the Virtual DOM. When state or props change, React creates a new Virtual DOM tree and runs a reconciliation diffing algorithm to compute the minimal set of changes needed before batch updating the real browser DOM.",
      sampleStrongAnswer: "The Virtual DOM is an in-memory representation of the real DOM. When state changes occur, React compares the previous Virtual DOM with the updated Virtual DOM using its reconciliation diffing algorithm. It calculates the exact patch needed and updates the real DOM in a batched, performant operation.",
      sampleWeakAnswer: "Virtual DOM is a copy of the HTML DOM that makes React run faster."
    },
    {
      id: 3,
      question: "What are React Hooks, and what is the difference between useState, useEffect, and useMemo?",
      type: "Technical Core",
      expectedKeywords: ["Hooks", "useState", "useEffect", "useMemo", "memoization", "lifecycle", "dependency array"],
      idealAnswer: "React Hooks allow functional components to manage state and lifecycle features. useState holds local component state. useEffect handles side effects like data fetching and subscriptions with a dependency array. useMemo caches expensive computational results across renders.",
      sampleStrongAnswer: "Hooks enable stateful logic in functional components. useState manages local reactive state, useEffect executes side effects after render based on its dependency array, and useMemo memoizes heavy calculations to prevent redundant execution on re-renders.",
      sampleWeakAnswer: "useState is for state, useEffect is for loading data, and useMemo is for remembering values."
    },
    {
      id: 4,
      question: "Explain the CSS Box Model and the difference between content-box and border-box sizing.",
      type: "CSS & Layout",
      expectedKeywords: ["margin", "border", "padding", "content", "box-sizing", "border-box", "dimensions"],
      idealAnswer: "The CSS Box Model consists of content, padding, border, and margin. In standard content-box, width applies only to content. In border-box, width includes padding and border, preventing unexpected layout overflows.",
      sampleStrongAnswer: "The Box Model governs element dimensions: content at core, wrapped by padding, border, and margin. With box-sizing: border-box, padding and border are contained within declared width and height, which simplifies responsive layout math.",
      sampleWeakAnswer: "Box model has padding, border, and margin. Border-box keeps size constant."
    },
    {
      id: 5,
      question: "Why should we hire you as a Frontend Developer?",
      type: "Behavioral & Fit",
      expectedKeywords: ["attention to detail", "accessibility", "clean code", "performance", "collaboration"],
      idealAnswer: "I bring a meticulous eye for UI aesthetics, deep respect for accessibility standards, and a systematic understanding of modern component architecture that elevates product quality.",
      sampleStrongAnswer: "I combine strong engineering foundations with design empathy. I write clean, maintainable, accessible React code and optimize web performance to deliver polished user experiences.",
      sampleWeakAnswer: "Because I am creative and good at writing frontend code."
    },
    {
      id: 6,
      question: "What is Next.js and what are the key differences between Server-Side Rendering (SSR) and Client-Side Rendering (CSR)?",
      type: "Technical Core",
      expectedKeywords: ["Next.js", "SSR", "CSR", "SEO", "hydration", "Server Components", "time to interactive"],
      idealAnswer: "CSR renders the application in the client's browser after downloading JavaScript bundles. SSR pre-renders HTML on the server for each request, delivering fast First Contentful Paint and superior SEO. Next.js supports SSR, Static Site Generation (SSG), and React Server Components.",
      sampleStrongAnswer: "Client-Side Rendering serves an empty HTML shell and renders DOM in the browser, which can delay initial content. Server-Side Rendering compiles HTML on the server before sending it to the client, providing faster initial paint and superior search engine crawlability. Next.js combines both with React Server Components.",
      sampleWeakAnswer: "SSR runs on server for SEO and CSR runs on client."
    },
    {
      id: 7,
      question: "How do you ensure web accessibility (a11y) and WCAG compliance when building web applications?",
      type: "Accessibility",
      expectedKeywords: ["semantic HTML", "ARIA", "contrast ratio", "keyboard navigation", "screen readers", "alt text"],
      idealAnswer: "I prioritize semantic HTML tags like button, nav, and main instead of non-semantic divs. I ensure color contrast meets WCAG AA standards (4.5:1), verify full keyboard navigability with visible focus indicators, provide descriptive alt text on images, and use ARIA attributes judiciously.",
      sampleStrongAnswer: "Accessibility begins with semantic HTML elements. I ensure all interactive elements are keyboard focusable with logical tab orders, provide ARIA labels where semantic tags are insufficient, verify 4.5:1 color contrast ratios, and test with screen readers like VoiceOver.",
      sampleWeakAnswer: "I add alt tags to images and check colors so everyone can read."
    },
    {
      id: 8,
      question: "What are Core Web Vitals (LCP, INP, CLS) and how do you optimize for them?",
      type: "Performance",
      expectedKeywords: ["LCP", "INP", "CLS", "Largest Contentful Paint", "Interaction to Next Paint", "Cumulative Layout Shift"],
      idealAnswer: "LCP measures loading speed of main content, INP measures page responsiveness to user interactions, and CLS measures visual layout stability. I optimize LCP with image preloading and CDN caching, INP by minimizing main thread blocking scripts, and CLS by reserving width and height attributes on images and embeds.",
      sampleStrongAnswer: "Largest Contentful Paint (LCP) tracks loading performance, Interaction to Next Paint (INP) measures responsiveness, and Cumulative Layout Shift (CLS) evaluates visual stability. I optimize LCP using modern image formats and priority hints, improve INP by offloading heavy JS, and eliminate CLS by reserving aspect ratios on dynamic media.",
      sampleWeakAnswer: "They are Google speed metrics to make web pages load faster and not jump around."
    },
    {
      id: 9,
      question: "How does TypeScript improve frontend development compared to plain JavaScript?",
      type: "Technical Core",
      expectedKeywords: ["static typing", "compile-time errors", "interfaces", "refactoring", "developer experience", "intellisense"],
      idealAnswer: "TypeScript introduces static type checking, catching type mismatches at compile time rather than runtime in production. It enhances developer experience with autocomplete, facilitates confident large-scale refactoring, and serves as self-documenting code through interfaces and types.",
      sampleStrongAnswer: "TypeScript provides static type analysis that catches bugs before execution. It defines explicit contracts for component props and API responses via interfaces, empowers IDE auto-completion and safe refactoring, and eliminates an entire class of undefined runtime exceptions.",
      sampleWeakAnswer: "TypeScript adds types to JavaScript so you know what data types variables are."
    },
    {
      id: 10,
      question: "Describe your approach to building a responsive, mobile-first design.",
      type: "CSS & Design",
      expectedKeywords: ["mobile-first", "media queries", "flexbox", "CSS grid", "viewport", "fluid typography"],
      idealAnswer: "I design for smaller mobile screens first with baseline fluid styles, then use min-width media queries to progressively enhance layout for tablets and desktops. I rely on modern CSS Grid and Flexbox with relative units like rem, clamp(), and viewport units.",
      sampleStrongAnswer: "Mobile-first means writing default styles for small viewports and using min-width media queries as screens expand. I utilize Flexbox and CSS Grid with clamp() for fluid typography and spacing, ensuring touch targets are at least 44x44px for touch usability.",
      sampleWeakAnswer: "I use media queries and flexbox to make websites fit on phones and laptops."
    },
    {
      id: 11,
      question: "What is state management in React, and when would you choose Zustand or Redux over React Context?",
      type: "State Management",
      expectedKeywords: ["Context API", "Redux Toolkit", "Zustand", "re-renders", "global state", "selectors"],
      idealAnswer: "React Context is built-in and great for low-velocity state like themes or auth. However, updating Context triggers re-renders across all consumers. Zustand or Redux Toolkit provide granular selectors and middleware, preventing unnecessary re-renders in high-velocity apps like e-commerce carts or complex dashboards.",
      sampleStrongAnswer: "React Context causes all consuming child components to re-render when any part of context value changes. For complex or frequently updating state, dedicated state libraries like Zustand or Redux Toolkit offer selective subscriptions, action devtools, and middleware without unnecessary render cascades.",
      sampleWeakAnswer: "Context is for small apps and Redux is for large apps with lots of data."
    },
    {
      id: 12,
      question: "How do you handle API errors and loading states gracefully in the UI?",
      type: "UX & Engineering",
      expectedKeywords: ["skeletons", "error boundaries", "toast notifications", "retry mechanisms", "empty states"],
      idealAnswer: "I design UI states proactively: loading skeletons instead of jarring spinners, clear empty states with calls to action, user-friendly error notifications, retry buttons, and React Error Boundaries to prevent full app crashes from isolated component errors.",
      sampleStrongAnswer: "I treat loading, error, empty, and success as first-class UI states. I use skeleton screens to preserve layout structure, React Error Boundaries to catch unhandled errors gracefully, user-friendly fallback messages with retry actions, and non-blocking toast alerts.",
      sampleWeakAnswer: "I show a spinner while loading and alert if it fails."
    },
    {
      id: 13,
      question: "Explain the difference between CSS Grid and Flexbox and when to use each.",
      type: "CSS & Layout",
      expectedKeywords: ["1D vs 2D", "rows and columns", "content-first", "layout-first", "flex-direction"],
      idealAnswer: "Flexbox is one-dimensional (content flows along either row OR column), ideal for toolbars, navbars, and aligning items. CSS Grid is two-dimensional (simultaneous rows AND columns), ideal for overall page layouts, card galleries, and complex dashboard structures.",
      sampleStrongAnswer: "Flexbox is designed for one-dimensional layouts along a single axis, making it perfect for component-level alignment like button groups and navigation bars. CSS Grid is two-dimensional, allowing control over rows and columns simultaneously, making it ideal for page scaffolding and card grids.",
      sampleWeakAnswer: "Flexbox is for 1D and Grid is for 2D layouts."
    },
    {
      id: 14,
      question: "Tell me about a difficult frontend bug you investigated and how you fixed it.",
      type: "Behavioral & Problem Solving",
      expectedKeywords: ["DevTools", "profiler", "memory leak", "re-render", "investigation", "solution"],
      idealAnswer: "In a React dashboard project, filtering a list of 500 items caused noticeable UI lag. I used React DevTools Profiler to record rendering flamecharts and discovered child components were re-rendering because inline arrow functions created new references on every render. I memoized callbacks with useCallback, cached filtered items with useMemo, and eliminated the frame drops.",
      sampleStrongAnswer: "I encountered a laggy dropdown search where typing froze the UI. Using Chrome DevTools Performance tab, I identified that every keystroke triggered expensive un-debounced filtering and re-renders. I implemented a 300ms debounce hook and virtualized the results list with react-window, reducing latency from 450ms down to 16ms.",
      sampleWeakAnswer: "A component was re-rendering too many times, so I looked at console errors and fixed the dependency array."
    },
    {
      id: 15,
      question: "How do you stay up-to-date with fast-evolving web standards and frameworks?",
      type: "HR & Growth",
      expectedKeywords: ["official documentation", "blogs", "web.dev", "GitHub releases", "experiments", "community"],
      idealAnswer: "I regularly follow TC39 proposals, web.dev updates, React and Next.js release notes, and build weekend experiments to test new features like CSS Subgrid and Server Actions firsthand.",
      sampleStrongAnswer: "I follow the official web.dev guidelines, GitHub release notes for tools I use, subscribe to newsletters like JavaScript Weekly, and reinforce my knowledge by testing new APIs in small personal proof-of-concept projects.",
      sampleWeakAnswer: "I read Twitter, YouTube tutorials, and tech blogs."
    }
  ],
  backend: [
    {
      id: 1,
      question: "Tell me about yourself and your experience building backend architectures.",
      type: "HR & Introduction",
      expectedKeywords: ["Node.js", "databases", "APIs", "scalability", "architecture", "microservices"],
      idealAnswer: "I am a backend engineer specializing in building high-performance REST APIs, database schemas, and microservices using Node.js, Express, PostgreSQL, and MongoDB.",
      sampleStrongAnswer: "I focus on backend systems, API architecture, database schema design, and asynchronous server workflows using Node.js and SQL/NoSQL databases with an emphasis on data integrity and security.",
      sampleWeakAnswer: "I write backend code using Node.js and Express to connect databases to frontends."
    },
    {
      id: 2,
      question: "How does the Node.js event loop and asynchronous non-blocking I/O model work?",
      type: "Technical Core",
      expectedKeywords: ["single-threaded", "libuv", "event loop", "non-blocking I/O", "thread pool", "call stack"],
      idealAnswer: "Node.js runs single-threaded JavaScript execution on the main thread, backed by libuv for asynchronous I/O. Non-blocking tasks like network requests or file reads are offloaded to OS kernel threads or the libuv thread pool, notifying the event loop via callback queues when complete.",
      sampleStrongAnswer: "Node.js employs a single-threaded event-driven architecture powered by V8 and libuv. Asynchronous operations are delegated to system kernels or libuv's internal thread pool. Upon completion, callback events are queued and processed sequentially without halting the main execution thread.",
      sampleWeakAnswer: "Node.js uses an event loop so it can handle many users at the same time without blocking."
    },
    {
      id: 3,
      question: "Explain database normalization (1NF, 2NF, 3NF) and when you might deliberately denormalize.",
      type: "Database Design",
      expectedKeywords: ["normalization", "redundancy", "1NF", "2NF", "3NF", "denormalization", "read performance"],
      idealAnswer: "Normalization reduces data redundancy and prevents update anomalies. 1NF eliminates repeating groups. 2NF removes partial key dependencies. 3NF removes transitive dependencies. Denormalization is applied intentionally in read-heavy architectures to reduce expensive SQL joins.",
      sampleStrongAnswer: "Normalization structures relational tables to eliminate redundancy: 1NF enforces atomic columns, 2NF requires full dependency on primary key, and 3NF removes transitive dependencies. In high-traffic read scenarios, denormalizing by duplicating aggregated counts reduces join costs and improves response time.",
      sampleWeakAnswer: "Normalization cleans database tables to avoid duplicate rows, and denormalization adds duplicate data to make queries faster."
    },
    {
      id: 4,
      question: "How do you secure a RESTful API against common vulnerabilities like SQL injection, XSS, and CSRF?",
      type: "Security",
      expectedKeywords: ["JWT", "CORS", "rate limiting", "input validation", "helmet", "parameterized queries", "hashing"],
      idealAnswer: "I secure APIs by enforcing HTTPS, validating and sanitizing all inputs with libraries like Joi/Zod, using parameterized queries to prevent SQL injection, implementing JWT authentication with expiry, setting CORS policies, applying rate-limiting with express-rate-limit, and hashing passwords using bcrypt with salt.",
      sampleStrongAnswer: "To secure APIs, I implement robust authentication using signed JWT tokens with short expiry, enforce role-based access control (RBAC), sanitize incoming payloads, use ORM/ODM parameterized queries against injection, apply Helmet.js security headers, rate-limiting, and bcrypt password hashing.",
      sampleWeakAnswer: "I use passwords and tokens and check if the user is logged in before giving data."
    },
    {
      id: 5,
      question: "Why should we hire you as a Backend Developer?",
      type: "Behavioral & Fit",
      expectedKeywords: ["clean architecture", "system thinking", "API design", "reliability", "curiosity"],
      idealAnswer: "I bring a strong grasp of data flow, API design principles, security fundamentals, and a passion for building reliable server systems that empower frontend applications.",
      sampleStrongAnswer: "My commitment to building robust, well-documented, and secure backend APIs, combined with my proficiency in Node.js and database modeling, makes me an impactful addition to your engineering team.",
      sampleWeakAnswer: "Because I enjoy working with servers and APIs."
    },
    {
      id: 6,
      question: "What is Redis and how do you use it for caching and session management in backend applications?",
      type: "Caching & Databases",
      expectedKeywords: ["in-memory", "key-value", "TTL", "cache invalidation", "latency", "session store"],
      idealAnswer: "Redis is an in-memory key-value data store offering microsecond read/write latencies. I use it as a cache-aside layer in front of relational databases, storing frequently accessed queries with Time-To-Live (TTL) expiration, and as a centralized session store for distributed servers.",
      sampleStrongAnswer: "Redis provides high-throughput in-memory data structures. In our backend, I implement a cache-aside pattern where read requests query Redis first. On cache miss, data is retrieved from PostgreSQL and saved to Redis with an appropriate TTL. It also serves as a shared session store across containerized instances.",
      sampleWeakAnswer: "Redis is an in-memory database that makes queries faster by saving them in RAM."
    },
    {
      id: 7,
      question: "Explain the ACID properties in database transactions with a practical financial transfer example.",
      type: "Transactions & ACID",
      expectedKeywords: ["Atomicity", "Consistency", "Isolation", "Durability", "transaction", "rollback", "commit"],
      idealAnswer: "Atomicity ensures all steps succeed or all rollback (if money is debited from account A, it must reach account B or transaction cancels). Consistency ensures data adheres to database constraints. Isolation prevents concurrent transactions from interfering. Durability guarantees committed changes survive system crashes.",
      sampleStrongAnswer: "ACID guarantees transactional reliability: Atomicity executes all operations as a single unit or aborts completely. Consistency enforces valid database invariants before and after transactions. Isolation manages concurrency without dirty reads. Durability writes committed transactions to persistent disk storage.",
      sampleWeakAnswer: "ACID means Atomicity, Consistency, Isolation, and Durability so money transfers don't lose money halfway."
    },
    {
      id: 8,
      question: "What are microservices, and how do they compare with monolithic architectures?",
      type: "Architecture",
      expectedKeywords: ["decoupling", "monolith", "independent deployment", "service discovery", "API gateway", "complexity"],
      idealAnswer: "A monolith bundles all modules into a single unified deployment, offering simpler deployment and debugging for early-stage apps. Microservices decompose functionality into independently deployable, loosely coupled services communicating via HTTP/gRPC or message brokers, enhancing scalability at the cost of operational complexity.",
      sampleStrongAnswer: "Monoliths package the entire backend into a single codebase and deployment unit, making local development and transactions straightforward. Microservices divide domain boundaries into standalone services with independent databases, allowing teams to scale and deploy separately, though requiring robust observability and network orchestration.",
      sampleWeakAnswer: "Monolith is one big application and microservices are many small services connected together."
    },
    {
      id: 9,
      question: "How do message queues like RabbitMQ or Apache Kafka help build scalable backend systems?",
      type: "Message Queues",
      expectedKeywords: ["asynchronous", "decoupling", "backpressure", "producers", "consumers", "event-driven", "fault tolerance"],
      idealAnswer: "Message queues decouple producers from consumers, enabling asynchronous background processing for heavy operations like sending emails, processing videos, or generating PDF invoices. They smooth out traffic spikes through buffer queues and guarantee message delivery even if consumers temporarily go offline.",
      sampleStrongAnswer: "Message brokers enable asynchronous event-driven architectures. Producers publish messages to topics or queues without blocking user HTTP requests. Consumers process jobs at their own pace, providing backpressure handling, system decoupling, and fault-tolerant retry mechanisms.",
      sampleWeakAnswer: "Message queues let you send tasks to the background so the user doesn't wait."
    },
    {
      id: 10,
      question: "Describe how you design RESTful API endpoints adhering to standard conventions and HTTP status codes.",
      type: "API Design",
      expectedKeywords: ["HTTP verbs", "GET POST PUT DELETE", "status codes 200 201 400 404 500", "nouns", "idempotency"],
      idealAnswer: "I use plural resource nouns (e.g., /api/v1/users), standard HTTP verbs for actions (GET to read, POST to create, PUT/PATCH to update, DELETE to remove), correct status codes (200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error), and consistent JSON error shapes.",
      sampleStrongAnswer: "I structure REST APIs using resource-centric nouns and standard HTTP verbs. GET and DELETE operations are idempotent. I return meaningful HTTP status codes with consistent payload structures including success flags, data objects, and descriptive error messages for client integration.",
      sampleWeakAnswer: "I use nouns for paths, verbs like GET and POST, and status codes like 200 and 404."
    },
    {
      id: 11,
      question: "What is database indexing and how do B-Trees accelerate query lookup times?",
      type: "Database Performance",
      expectedKeywords: ["B-Tree", "index", "O(log n)", "full table scan", "write overhead", "composite index"],
      idealAnswer: "An index is a data structure, typically a balanced B-Tree, that maintains sorted pointers to table rows. Instead of performing an O(n) full table scan, the database traverses the B-Tree in O(log n) time. However, excessive indexes add write overhead on INSERT and UPDATE operations.",
      sampleStrongAnswer: "Indexes create ordered lookup data structures over specific table columns, allowing the query planner to replace full table sequential scans with logarithmic B-Tree searches. While reading improves dramatically, indexes incur additional storage and write latency during inserts and updates.",
      sampleWeakAnswer: "Indexes work like a book index to find records faster without reading every row."
    },
    {
      id: 12,
      question: "Explain the difference between authentication and authorization in an enterprise backend system.",
      type: "Security & Auth",
      expectedKeywords: ["identity", "permissions", "who you are", "what you can do", "RBAC", "tokens"],
      idealAnswer: "Authentication verifies who the user is (e.g., username/password, OTP, SSO). Authorization determines what resources the authenticated user is allowed to access or mutate (e.g., role-based access control where an admin can delete users but a candidate can only view their own profile).",
      sampleStrongAnswer: "Authentication is the process of verifying a user's identity through credentials, biometric keys, or JWT tokens. Authorization occurs after identity is confirmed, evaluating whether that specific identity possesses the necessary roles or permissions (RBAC/ABAC) to execute a specific API action.",
      sampleWeakAnswer: "Authentication is verifying who you are, authorization is what permissions you have."
    },
    {
      id: 13,
      question: "How do you handle graceful shutdowns and uncaught exceptions in a Node.js production server?",
      type: "Production Engineering",
      expectedKeywords: ["SIGTERM", "SIGINT", "process.on", "server.close", "cleanup", "database disconnect"],
      idealAnswer: "I listen for OS termination signals (SIGTERM, SIGINT) and process events like unhandledRejection and uncaughtException. When a signal is received, I stop accepting new HTTP requests with server.close(), finish ongoing in-flight requests, close database connections cleanly, and exit with code 0.",
      sampleStrongAnswer: "In production, I intercept SIGTERM and SIGINT signals. I trigger server.close() to refuse new traffic while draining existing connections within a configured timeout, disconnect Redis and database pools cleanly, and log shutdown events before invoking process.exit(0).",
      sampleWeakAnswer: "I use process.on for SIGTERM and close the server and database before quitting."
    },
    {
      id: 14,
      question: "Tell me about a time you had to optimize a slow backend endpoint or database query.",
      type: "Behavioral & Performance",
      expectedKeywords: ["EXPLAIN ANALYZE", "indexing", "N+1 query problem", "caching", "profiling"],
      idealAnswer: "In a college portal project, the student grade report endpoint took over 3 seconds to load. I ran EXPLAIN ANALYZE on PostgreSQL and spotted an N+1 query problem where grades were being queried in a loop for each subject. I rewrote the logic into a single JOIN with an index on student_id, reducing response time to 85ms.",
      sampleStrongAnswer: "An API fetching student submissions took 2.4 seconds due to sequential database calls inside a map loop. Using query logging and EXPLAIN ANALYZE, I identified the N+1 pattern and missing foreign key indexes. I refactored it into an eager JOIN with Redis caching for static course metadata, cutting response time to 60ms.",
      sampleWeakAnswer: "A query was taking too long, so I checked the slow queries and added an index to fix it."
    },
    {
      id: 15,
      question: "How do you test your backend APIs to guarantee reliability?",
      type: "Testing & QA",
      expectedKeywords: ["unit tests", "integration tests", "Jest", "Supertest", "mocking", "CI pipeline"],
      idealAnswer: "I write unit tests using Jest to test isolated business logic functions and service classes with mocked database calls. For API endpoints, I write integration tests using Supertest against a test database to verify HTTP status codes, payload structures, and authorization guards.",
      sampleStrongAnswer: "I maintain a test pyramid: unit tests with Jest for isolated validation and calculation logic, integration tests using Supertest to verify routes, middleware, and database operations against a test container, and automated postman/newman contract checks in CI pipelines.",
      sampleWeakAnswer: "I test endpoints in Postman and write Jest tests for important functions."
    }
  ],
  aiml: [
    {
      id: 1,
      question: "Tell me about your background in Artificial Intelligence, Machine Learning, and Python.",
      type: "HR & Introduction",
      expectedKeywords: ["Python", "machine learning", "neural networks", "PyTorch", "NLP", "data analysis", "models"],
      idealAnswer: "I am an aspiring AI/ML Engineer with experience building predictive models, computer vision classifiers, and NLP pipelines using Python, PyTorch, Scikit-learn, and Hugging Face transformers.",
      sampleStrongAnswer: "I specialize in Machine Learning and Natural Language Processing using Python, PyTorch, and Scikit-Learn. I have built projects covering text classification, transformer fine-tuning, and multimodal analysis.",
      sampleWeakAnswer: "I like AI and I know Python and how to use ML libraries."
    },
    {
      id: 2,
      question: "What is the difference between supervised, unsupervised, and reinforcement learning? Give real-world examples.",
      type: "ML Fundamentals",
      expectedKeywords: ["labeled data", "classification", "clustering", "reward function", "agent", "regression", "unlabeled"],
      idealAnswer: "Supervised learning trains on labeled input-output pairs to perform classification or regression (e.g. spam detection). Unsupervised learning discovers hidden patterns in unlabeled data using clustering or dimensionality reduction (e.g. customer segmentation). Reinforcement learning trains an autonomous agent to maximize cumulative rewards through trial-and-error in an environment (e.g. game playing or robotics).",
      sampleStrongAnswer: "In supervised learning, models learn mappings from labeled features to target labels (e.g., fraud detection). Unsupervised learning identifies latent structures in unlabeled datasets via methods like K-Means or PCA. Reinforcement learning optimizes an agent's policy through rewards and penalties in a Markov Decision Process.",
      sampleWeakAnswer: "Supervised has labels, unsupervised does not have labels, and reinforcement learning uses rewards."
    },
    {
      id: 3,
      question: "How do you detect and mitigate overfitting in a deep neural network?",
      type: "Deep Learning",
      expectedKeywords: ["overfitting", "validation loss", "dropout", "regularization L1/L2", "data augmentation", "early stopping", "cross-validation"],
      idealAnswer: "Overfitting occurs when training loss decreases while validation loss increases. I detect it by tracking learning curves across epochs. To mitigate it, I use Dropout layers, L1/L2 weight decay regularization, Early Stopping callbacks, Data Augmentation, and cross-validation.",
      sampleStrongAnswer: "I detect overfitting by monitoring the divergence between training and validation loss curves. Mitigation strategies include applying Dropout, L2 weight decay regularization, Data Augmentation to increase training variance, Batch Normalization, and Early Stopping based on validation loss.",
      sampleWeakAnswer: "Overfitting is when the model memorizes data. You fix it by adding more data and reducing epochs."
    },
    {
      id: 4,
      question: "Explain the core intuition behind Transformer architectures and the Self-Attention mechanism.",
      type: "Transformers & NLP",
      expectedKeywords: ["Transformers", "Self-Attention", "Query Key Value", "parallelization", "embeddings", "context", "BERT/GPT"],
      idealAnswer: "Transformers replace recurrent sequential processing with parallel self-attention. The self-attention mechanism maps input token embeddings into Query, Key, and Value vectors. By calculating the dot product of Queries and Keys, the model dynamically computes attention weights to capture relationships between all tokens regardless of distance.",
      sampleStrongAnswer: "Transformers leverage multi-head self-attention to process entire sequences concurrently. Each token generates Query, Key, and Value vectors. Attention scores are calculated via scaled dot-product attention: softmax((Q*K^T)/sqrt(d_k))*V, enabling the network to weigh contextual dependencies across long distances.",
      sampleWeakAnswer: "Transformers use attention to look at words in a sentence and process them simultaneously."
    },
    {
      id: 5,
      question: "Why should we choose you for this AI/ML engineering role?",
      type: "Behavioral & Fit",
      expectedKeywords: ["mathematical intuition", "experimentation", "clean pipelines", "model deployment", "ethics"],
      idealAnswer: "I bring a strong mathematical foundation in linear algebra and probability, combined with rigorous experimentation habits and the ability to build clean, reproducible ML pipelines.",
      sampleStrongAnswer: "I blend solid theoretical foundations in machine learning algorithms with practical coding skills in Python, PyTorch, and data engineering, enabling me to transition research ideas into working solutions.",
      sampleWeakAnswer: "Because I have a high interest in AI and learn quickly."
    },
    {
      id: 6,
      question: "What is the bias-variance tradeoff in machine learning and how does it relate to model complexity?",
      type: "ML Fundamentals",
      expectedKeywords: ["bias", "variance", "underfitting", "overfitting", "tradeoff", "model complexity", "error"],
      idealAnswer: "High bias causes underfitting because the model is too simple to capture true relationships. High variance causes overfitting because the model is sensitive to training noise. The tradeoff aims to find the sweet spot of model complexity that minimizes total generalization error on unseen test data.",
      sampleStrongAnswer: "Bias represents erroneous assumptions causing underfitting, while variance captures sensitivity to fluctuations in training data leading to overfitting. Total error is the sum of bias squared, variance, and irreducible noise. Finding optimal model capacity balances these opposing errors.",
      sampleWeakAnswer: "Bias is underfitting and variance is overfitting, and you want to balance them."
    },
    {
      id: 7,
      question: "How do Convolutional Neural Networks (CNNs) process image data and why are they superior to fully connected networks for vision?",
      type: "Computer Vision",
      expectedKeywords: ["kernels", "filters", "spatial hierarchy", "pooling", "parameter sharing", "translation invariance"],
      idealAnswer: "Fully connected networks ignore spatial structure and require millions of weights for images. CNNs use shared kernel weights and convolutions to extract local visual patterns like edges and textures, maintaining translation invariance and reducing parameters through pooling layers.",
      sampleStrongAnswer: "CNNs exploit spatial locality and translation invariance through convolutional kernels and parameter sharing. Rather than flattening 2D/3D pixel matrices into dense layers, convolutions extract hierarchical feature maps from edges to complex semantic shapes with significantly fewer parameters.",
      sampleWeakAnswer: "CNNs use filters to scan images and find shapes instead of connecting every pixel."
    },
    {
      id: 8,
      question: "What evaluation metrics do you use for imbalanced classification datasets (e.g. fraud detection)?",
      type: "Evaluation Metrics",
      expectedKeywords: ["precision", "recall", "F1 score", "ROC AUC", "confusion matrix", "accuracy paradox"],
      idealAnswer: "Accuracy is misleading for imbalanced datasets (e.g., 99% accuracy by predicting non-fraud every time). I use Precision (positive predictive value), Recall (sensitivity to catching fraud), F1-Score (harmonic mean), and PR-AUC or ROC-AUC to evaluate trade-offs.",
      sampleStrongAnswer: "In severe class imbalance, accuracy suffers from the accuracy paradox. I rely on Precision, Recall, F1-Score, and the Area Under the Precision-Recall Curve (PR-AUC). For fraud or medical diagnoses, maximizing Recall is critical to avoid costly false negatives.",
      sampleWeakAnswer: "Accuracy is bad for imbalanced data, so I use F1-score and confusion matrix."
    },
    {
      id: 9,
      question: "Explain the purpose of learning rate schedules and gradient descent optimizers like Adam and SGD.",
      type: "Optimization",
      expectedKeywords: ["SGD", "Adam", "momentum", "adaptive learning rate", "convergence", "minima", "scheduler"],
      idealAnswer: "Gradient descent adjusts model weights proportional to the negative gradient of the loss. Standard SGD can oscillate or get trapped in saddle points. Adam combines momentum with adaptive per-parameter learning rates based on first and second gradient moments for faster convergence.",
      sampleStrongAnswer: "Stochastic Gradient Descent (SGD) updates weights in the direction of steepest loss descent. Adam incorporates momentum to dampen oscillations and RMSProp to adapt individual parameter learning rates based on running averages of squared gradients, accelerating convergence.",
      sampleWeakAnswer: "Adam is faster than SGD because it automatically changes learning rates."
    },
    {
      id: 10,
      question: "What is transfer learning and how do you fine-tune a pre-trained model like BERT or ResNet?",
      type: "Deep Learning & Transfer Learning",
      expectedKeywords: ["pre-trained weights", "fine-tuning", "freeze layers", "feature extractor", "Hugging Face"],
      idealAnswer: "Transfer learning reuses weights from a model trained on massive datasets (like ImageNet or Wikipedia). I freeze early general feature extraction layers, replace the final classification head with a custom task-specific layer, and fine-tune on target data with a low learning rate.",
      sampleStrongAnswer: "Transfer learning leverages representations learned on large foundation corpora. I take a pre-trained backbone, freeze earlier layers that capture universal features, attach task-specific heads, and fine-tune with a reduced learning rate to prevent catastrophic forgetting.",
      sampleWeakAnswer: "You take an existing trained model and train the last layer on your own data."
    },
    {
      id: 11,
      question: "Describe the steps you take to clean, preprocess, and tokenize text data for NLP models.",
      type: "NLP Preprocessing",
      expectedKeywords: ["tokenization", "Byte-Pair Encoding", "lemmatization", "stop words", "padding", "attention masks"],
      idealAnswer: "For classical NLP, I lower-case text, strip HTML/special characters, remove stop words, and apply lemmatization. For transformer models, I use subword tokenizers like Byte-Pair Encoding (BPE) or WordPiece, generate input IDs and attention masks, and truncate or pad sequences to uniform lengths.",
      sampleStrongAnswer: "For modern NLP pipelines, text is normalized, stripped of artifacts, and tokenized using subword algorithms like Byte-Pair Encoding (BPE) or WordPiece. The tokenizer maps subwords to vocabulary IDs and generates attention masks to distinguish content tokens from padding tokens.",
      sampleWeakAnswer: "I clean the text, remove symbols, and use a tokenizer to turn words into numbers."
    },
    {
      id: 12,
      question: "What is Large Language Model (LLM) Retrieval-Augmented Generation (RAG)?",
      type: "GenAI & LLMs",
      expectedKeywords: ["RAG", "vector database", "embeddings", "cosine similarity", "hallucination", "context window"],
      idealAnswer: "RAG connects an LLM to external authoritative knowledge without retraining. User queries are converted to vector embeddings, searched against a vector database (like Chroma or Pinecone) via cosine similarity, and the most relevant document chunks are injected into the LLM prompt context to eliminate hallucinations.",
      sampleStrongAnswer: "Retrieval-Augmented Generation enhances LLM responses by retrieving relevant external context. User prompts are converted to vector embeddings, matched against indexed documents in a vector store via semantic similarity, and appended to the context window to ground responses in verifiable facts.",
      sampleWeakAnswer: "RAG searches a vector database for documents and gives them to an LLM so it answers accurately."
    },
    {
      id: 13,
      question: "How do you deploy machine learning models to production as REST APIs or microservices?",
      type: "MLOps & Deployment",
      expectedKeywords: ["FastAPI", "Docker", "ONNX", "latency", "serialization", "batching", "monitoring"],
      idealAnswer: "I serialize trained models with ONNX or TorchScript for optimized inference runtime. I wrap inference endpoints using FastAPI, containerize the environment with Docker, implement batching or GPU acceleration where applicable, and monitor data drift in production.",
      sampleStrongAnswer: "I export model weights to TorchScript or ONNX for optimized inference execution. I build lightweight asynchronous endpoints using FastAPI, package dependencies into Docker containers, and deploy to Kubernetes or AWS ECS with Prometheus monitoring for prediction latency and data drift.",
      sampleWeakAnswer: "I save the model with pickle and build a FastAPI or Flask app inside Docker."
    },
    {
      id: 14,
      question: "Tell me about an AI/ML project you built. What was the objective, architecture, and measured result?",
      type: "Behavioral & Technical Experience",
      expectedKeywords: ["dataset", "baseline", "model choice", "evaluation metrics", "hyperparameters", "outcome"],
      idealAnswer: "I developed an automated resume skill extraction model using Hugging Face transformers. I fine-tuned a DistilBERT model for Named Entity Recognition (NER) on annotated technical resumes, achieving an F1-score of 0.91 and reducing manual candidate screening time by 60%.",
      sampleStrongAnswer: "I built an NLP document analysis pipeline using fine-tuned BERT for entity extraction. Using a labeled dataset of 1,200 candidate profiles, I tuned hyper-parameters with Optuna, achieving a 92% precision score on technical skill entities and serving inference in under 120ms per document.",
      sampleWeakAnswer: "I built an ML project that predicted student grades using regression with 85% accuracy."
    },
    {
      id: 15,
      question: "How do you address bias and ethical considerations in AI systems?",
      type: "Ethics & Responsible AI",
      expectedKeywords: ["dataset diversity", "fairness metrics", "explainability", "SHAP", "transparency", "governance"],
      idealAnswer: "I audit training datasets for demographic representation, calculate fairness metrics across sub-populations, employ explainable AI tools like SHAP or LIME to verify decisions aren't based on protected attributes, and ensure human-in-the-loop oversight on critical decisions.",
      sampleStrongAnswer: "Responsible AI requires inspecting datasets for historical bias and disparate impact. I evaluate fairness metrics across subgroups, utilize explainability frameworks like SHAP to understand feature contributions, and establish validation guardrails to ensure transparent, ethical deployment.",
      sampleWeakAnswer: "I make sure data is balanced and doesn't discriminate against people."
    }
  ],
  dataanalyst: [
    {
      id: 1,
      question: "Tell me about yourself and your passion for data analysis and storytelling.",
      type: "HR & Introduction",
      expectedKeywords: ["data", "SQL", "insights", "visualizations", "business decisions", "PowerBI", "Python"],
      idealAnswer: "I am a Data Analyst driven by uncovering actionable business insights from raw data. I leverage SQL, Python, and BI tools to transform complex numbers into executive dashboards.",
      sampleStrongAnswer: "I am a data analyst who loves transforming raw, messy datasets into clear visual stories and business insights using SQL, Python (Pandas), and interactive BI dashboards.",
      sampleWeakAnswer: "I analyze data using Excel and SQL to make charts."
    },
    {
      id: 2,
      question: "What is the difference between INNER JOIN, LEFT JOIN, and FULL OUTER JOIN in SQL? Provide a practical scenario.",
      type: "SQL & Data Modeling",
      expectedKeywords: ["INNER JOIN", "LEFT JOIN", "FULL OUTER JOIN", "keys", "null values", "matching rows"],
      idealAnswer: "INNER JOIN returns only rows that have matching values in both tables. LEFT JOIN returns all rows from the left table and matched rows from the right, with NULLs for unmatched right rows (e.g. all customers, even those without orders). FULL OUTER JOIN returns all rows from both tables, filling NULLs wherever matches do not exist.",
      sampleStrongAnswer: "INNER JOIN matches rows present in both tables. LEFT JOIN preserves every row from the primary left table while pulling matching attributes from the right table. FULL OUTER JOIN combines all records from both tables regardless of match.",
      sampleWeakAnswer: "Inner join matches both, left join keeps all left rows, full join keeps everything."
    },
    {
      id: 3,
      question: "How do you handle missing values, outliers, and corrupted data in an analytical dataset?",
      type: "Data Cleaning",
      expectedKeywords: ["imputation", "mean/median", "IQR", "outliers", "data distribution", "cleaning", "pandas"],
      idealAnswer: "First, I analyze the missing data mechanism (MCAR, MAR, MNAR). For numerical data with normal distribution, I impute using mean; for skewed data, I use median. I detect outliers using IQR or Z-score methods, and inspect whether they are genuine anomalies or measurement errors before capping or removing.",
      sampleStrongAnswer: "I assess missing data proportions and impute using median or mode depending on skewness, or drop rows if missingness is critical. For outlier detection, I use box plots and IQR calculations (1.5 * IQR) or Z-scores, handling them with winsorization or domain-specific filtering.",
      sampleWeakAnswer: "I delete rows with null values and remove very big numbers."
    },
    {
      id: 4,
      question: "What key metrics and visual charts would you choose to present user retention and churn to executive stakeholders?",
      type: "Business Intelligence",
      expectedKeywords: ["cohort analysis", "churn rate", "retention curve", "KPIs", "bar chart", "line trend", "dashboard"],
      idealAnswer: "I would use a Cohort Retention Heatmap to show retention curves over time, a Line Chart showing Monthly Active Users (MAU) and Churn Rate trends, and KPI Metric Cards displaying Customer Lifetime Value (CLV) and Net Churn.",
      sampleStrongAnswer: "I design an executive dashboard featuring a Cohort Heatmap for retention decay, trend lines for Churn Rate and Customer Acquisition Cost (CAC), and summary KPI tiles highlighting Net Revenue Retention (NRR).",
      sampleWeakAnswer: "I make a pie chart of churned users and a line chart of sales."
    },
    {
      id: 5,
      question: "Why should we hire you as our Data Analyst?",
      type: "Behavioral & Fit",
      expectedKeywords: ["business impact", "curiosity", "precision", "communication", "insights"],
      idealAnswer: "I bridge the gap between technical data query engineering and executive business decision-making with high attention to statistical accuracy and visual clarity.",
      sampleStrongAnswer: "I combine rigorous analytical thinking with the ability to translate technical queries into strategic recommendations that directly improve business operations.",
      sampleWeakAnswer: "Because I am good with numbers and SQL queries."
    },
    {
      id: 6,
      question: "What are SQL Window Functions (e.g. ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD)?",
      type: "Advanced SQL",
      expectedKeywords: ["OVER", "PARTITION BY", "ORDER BY", "RANK", "DENSE_RANK", "LAG", "LEAD"],
      idealAnswer: "Window functions perform calculations across a set of table rows related to the current row without collapsing rows like GROUP BY. ROW_NUMBER gives consecutive integers, RANK leaves gaps on ties, DENSE_RANK leaves no gaps, while LAG and LEAD access preceding or following row values.",
      sampleStrongAnswer: "Window functions evaluate aggregates and rankings over partitions without grouping records. Using OVER (PARTITION BY ... ORDER BY ...), ROW_NUMBER assigns sequential indexes, RANK handles ties with gaps, while LAG and LEAD calculate period-over-period differences directly.",
      sampleWeakAnswer: "Window functions let you calculate rankings and running totals without group by."
    },
    {
      id: 7,
      question: "How do you design a Star Schema versus Snowflake Schema in a Data Warehouse?",
      type: "Data Warehousing",
      expectedKeywords: ["fact table", "dimension table", "star schema", "snowflake schema", "normalization", "BI performance"],
      idealAnswer: "A Star Schema surrounds a central Fact Table with de-normalized Dimension Tables, providing simpler queries and faster BI performance. A Snowflake Schema normalizes dimension tables into sub-dimensions, reducing storage redundancy but increasing join complexity.",
      sampleStrongAnswer: "Star schemas organize data marts with central numerical fact tables linked directly to denormalized dimension tables, optimizing read speed for BI tools. Snowflake schemas normalize dimension hierarchies to reduce storage redundancy at the expense of additional table joins.",
      sampleWeakAnswer: "Star schema looks like a star with fast queries, snowflake schema normalizes dimensions."
    },
    {
      id: 8,
      question: "Explain the difference between Correlation and Causation with an example.",
      type: "Statistical Thinking",
      expectedKeywords: ["correlation", "causation", "confounding variable", "A/B testing", "spurious correlation"],
      idealAnswer: "Correlation indicates a statistical association between two variables (e.g. ice cream sales and sunburns both rise in summer). Causation proves that changes in one variable directly cause changes in the other. A confounding variable (summer heat) drives both. To prove causation, we run randomized controlled experiments (A/B testing).",
      sampleStrongAnswer: "Correlation measures mutual dependency between two variables, but does not imply a causal link. Spurious correlations frequently arise from lurking confounders. Establishing causation requires controlled experiments or A/B testing where extraneous factors are randomized.",
      sampleWeakAnswer: "Correlation means two things happen together, causation means one thing caused the other."
    },
    {
      id: 9,
      question: "How do you calculate Customer Lifetime Value (CLV) and Customer Acquisition Cost (CAC)?",
      type: "Business Analytics",
      expectedKeywords: ["CLV", "CAC", "churn rate", "average order value", "marketing spend", "ratio 3:1"],
      idealAnswer: "CAC is total marketing and sales costs divided by the number of new customers acquired. CLV is average purchase value multiplied by purchase frequency multiplied by average customer lifespan (or divided by churn rate). A healthy SaaS benchmark is a CLV to CAC ratio of at least 3:1.",
      sampleStrongAnswer: "Customer Acquisition Cost is total acquisition marketing spend divided by acquired customers. Customer Lifetime Value estimates gross profit contributed over a customer's tenure, calculated as Average Revenue Per User divided by Churn Rate. A 3:1 CLV-to-CAC ratio indicates sustainable unit economics.",
      sampleWeakAnswer: "CAC is marketing cost per user, and CLV is how much money a user spends in total."
    },
    {
      id: 10,
      question: "What is an A/B test and how do you calculate statistical significance (p-value)?",
      type: "Experimentation & Statistics",
      expectedKeywords: ["hypothesis testing", "p-value", "alpha 0.05", "null hypothesis", "sample size", "control vs variant"],
      idealAnswer: "An A/B test splits users into a control group (A) and variant (B) to test a specific hypothesis. We establish a Null Hypothesis (no difference) and calculate a p-value. If p < 0.05, we reject the null hypothesis, concluding the observed uplift is statistically significant and not random chance.",
      sampleStrongAnswer: "An A/B test is a randomized controlled experiment. We define a null hypothesis and choose a significance threshold (alpha = 0.05). After gathering sufficient sample size to achieve statistical power, we compute the test statistic and p-value. A p-value below alpha allows us to reject the null hypothesis with 95% confidence.",
      sampleWeakAnswer: "A/B test splits users between two designs to see which has a higher conversion rate with a p-value under 0.05."
    },
    {
      id: 11,
      question: "Which Python libraries do you rely on for data manipulation and visualization, and why?",
      type: "Python for Analytics",
      expectedKeywords: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly", "vectorized operations"],
      idealAnswer: "I use Pandas for dataframes and data cleaning, NumPy for fast vectorized mathematical operations, Seaborn and Matplotlib for statistical distribution plots, and Plotly for interactive web charts.",
      sampleStrongAnswer: "Pandas and NumPy form the core of my data transformation workflow, leveraging vectorized C-optimized arrays. For exploratory visualization, I use Seaborn for statistical distributions and Plotly for interactive stakeholder visuals.",
      sampleWeakAnswer: "I use Pandas for tables, NumPy for numbers, and Matplotlib and Seaborn for charts."
    },
    {
      id: 12,
      question: "How do you ensure data quality and integrity across analytical pipelines?",
      type: "Data Governance",
      expectedKeywords: ["schema validation", "null checks", "duplicate detection", "data contracts", "automated tests"],
      idealAnswer: "I implement automated data checks at ingestion: verifying schema types, enforcing non-null constraints on primary keys, checking foreign key referential integrity, detecting duplicate records, and alerting on anomaly thresholds.",
      sampleStrongAnswer: "Data quality requires automated validation rules: null value thresholds, uniqueness assertions on IDs, range checks on numerical columns, and reconciling row counts between source systems and analytics warehouses.",
      sampleWeakAnswer: "I check for nulls, remove duplicate rows, and write tests for data sanity."
    },
    {
      id: 13,
      question: "Tell me about a time you found an unexpected insight in data that changed a decision.",
      type: "Behavioral & Storytelling",
      expectedKeywords: ["data discovery", "hypothesis", "stakeholder communication", "business impact"],
      idealAnswer: "While analyzing user onboarding drop-offs for a campus app, stakeholders assumed drop-offs were due to a long signup form. My cohort analysis revealed that 75% of drop-offs happened specifically on mobile devices during SMS verification because the SMS gateway was failing in certain carrier regions. Fixing the gateway restored conversions by 35%.",
      sampleStrongAnswer: "In a student project portal, management believed users left because of pricing. Digging into user session funnel analytics, I discovered a mobile UI bug on the checkout button that caused silent failures. Demonstrating the data to stakeholders shifted priorities toward UI responsiveness, lifting checkouts immediately.",
      sampleWeakAnswer: "I found that users were leaving because a button was broken on mobile, so we fixed it."
    },
    {
      id: 14,
      question: "How do you decide between a bar chart, line chart, scatter plot, and pie chart?",
      type: "Data Visualization Principles",
      expectedKeywords: ["categories", "trends over time", "correlation", "proportions", "visual best practices"],
      idealAnswer: "I use Bar Charts to compare discrete categories, Line Charts to show continuous trends over time, Scatter Plots to visualize correlation between two continuous variables, and avoid 3D pie charts in favor of donut charts with 5 or fewer categories.",
      sampleStrongAnswer: "Bar charts are optimal for comparing categorical dimensions. Line charts highlight temporal progression. Scatter plots identify multi-variable relationships and clusters. Pie charts are reserved strictly for whole-part distributions with very few slices.",
      sampleWeakAnswer: "Bar chart for categories, line chart for time, scatter plot for relationships."
    },
    {
      id: 15,
      question: "How do you present data findings to non-technical stakeholders who struggle with numbers?",
      type: "HR & Communication",
      expectedKeywords: ["storytelling", "executive summary", "actionable recommendations", "clarity", "avoid jargon"],
      idealAnswer: "I start with the 'so what?'—an executive summary highlighting the business impact in plain language. I present simple, uncluttered visual charts, focus on recommendations rather than complex formulas, and invite questions.",
      sampleStrongAnswer: "I lead with key takeaways and actionable business decisions rather than technical query jargon. I use clean charts with bold callout annotations, guide stakeholders through the narrative arc, and outline concrete next steps.",
      sampleWeakAnswer: "I keep charts simple, avoid technical words, and explain what actions they should take."
    }
  ]
};

// Simulation engine for Multimodal NLP & Speech & Visual Analysis
export function analyzeCandidateAnswer(questionObj, answerText, _options = {}) {
  const text = (answerText || "").trim();
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  
  // Keyword extraction matching
  const expectedKeywords = questionObj.expectedKeywords || [];
  const detectedKeywords = expectedKeywords.filter(keyword => 
    new RegExp(keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(text)
  );
  
  const keywordRatio = expectedKeywords.length > 0 ? (detectedKeywords.length / expectedKeywords.length) : 0.7;
  
  // Scoring algorithm simulation based on length, keywords, and structural indicators
  let baseScore = Math.min(95, Math.max(45, Math.round(50 + keywordRatio * 35 + Math.min(wordCount, 100) * 0.15)));
  if (wordCount < 15) baseScore = Math.min(baseScore, 52);
  
  const answerRelevance = Math.min(96, Math.max(50, Math.round(baseScore + (keywordRatio > 0.5 ? 4 : -5))));
  const technicalScore = Math.min(95, Math.max(48, Math.round(baseScore + (detectedKeywords.length >= 3 ? 6 : -4))));
  const communication = Math.min(94, Math.max(55, Math.round(65 + Math.min(wordCount, 60) * 0.4)));
  const fluency = Math.min(92, Math.max(60, Math.round(70 + (wordCount > 30 ? 12 : 0))));
  const eyeContactScore = Math.min(92, Math.max(72, Math.round(80 + (Math.random() * 10 - 5))));
  const speakingPaceWpm = Math.round(130 + (Math.random() * 20 - 10)); // 120-145 is optimal
  
  // Feedback generator
  let feedbackVerdict = "Good Response";
  let feedbackNotes = [];
  let strengths = [];
  let improvements = [];
  
  if (keywordRatio >= 0.6 && wordCount >= 35) {
    feedbackVerdict = "Strong & Comprehensive Answer";
    strengths.push("Excellent technical articulation and relevant vocabulary.");
    strengths.push(`Successfully covered key concepts: ${detectedKeywords.slice(0, 3).join(", ")}.`);
    improvements.push("Can add a brief concrete metric or personal anecdote to maximize impact.");
    feedbackNotes.push("The candidate demonstrated solid conceptual clarity with structured sentences.");
  } else if (wordCount >= 20) {
    feedbackVerdict = "Satisfactory — Could Be More Detailed";
    strengths.push("Understood the core question premise.");
    if (detectedKeywords.length > 0) {
      strengths.push(`Detected relevant keywords: ${detectedKeywords.join(", ")}.`);
    }
    improvements.push("Expand on the architectural or practical implications.");
    improvements.push(`Missing key terminology such as: ${expectedKeywords.filter(k => !detectedKeywords.includes(k)).slice(0, 3).join(", ")}.`);
    feedbackNotes.push("Answer is on track but would benefit from deeper technical specificity and examples.");
  } else {
    feedbackVerdict = "Needs Improvement — Too Brief";
    strengths.push("Initiated an attempt at the question.");
    improvements.push("Elaborate on your thought process using the STAR method.");
    improvements.push(`Incorporate essential keywords like ${expectedKeywords.slice(0, 3).join(", ")}.`);
    feedbackNotes.push("The response is too short to fully evaluate depth of knowledge.");
  }
  
  return {
    relevance: answerRelevance,
    technical: technicalScore,
    communication: communication,
    fluency: fluency,
    eyeContact: eyeContactScore,
    speakingPace: `${speakingPaceWpm} WPM (Optimal)`,
    detectedKeywords,
    missingKeywords: expectedKeywords.filter(k => !detectedKeywords.includes(k)),
    verdict: feedbackVerdict,
    feedbackNotes,
    strengths,
    improvements,
    wordCount,
    confidenceLabel: baseScore >= 80 ? "High Confidence" : baseScore >= 65 ? "Moderate Confidence" : "Hesitant / Low Confidence"
  };
}

export const PAST_INTERVIEWS_MOCK = [
  {
    id: "int-101",
    role: "Full Stack Developer",
    roleId: "fullstack",
    type: "Technical & System Design",
    date: "06 Oct 2026",
    duration: "18 mins",
    score: 78,
    status: "Completed",
    technicalScore: 82,
    communicationScore: 74,
    relevanceScore: 80,
    fluencyScore: 76,
    recommendation: "Strong candidate for junior full stack positions. Upskill in TypeScript & AWS.",
    strengths: [
      "Solid understanding of asynchronous JavaScript and React state",
      "Clear explanation of project architecture and RESTful endpoint design",
      "Good use of domain terminology"
    ],
    improvements: [
      "Structure behavioral responses using STAR format",
      "Practice typing / vocalizing edge case handling in API errors",
      "Strengthen familiarity with containerization (Docker)"
    ]
  },
  {
    id: "int-102",
    role: "Frontend Developer",
    roleId: "frontend",
    type: "Technical UI/UX",
    date: "02 Oct 2026",
    duration: "15 mins",
    score: 72,
    status: "Completed",
    technicalScore: 75,
    communicationScore: 70,
    relevanceScore: 74,
    fluencyScore: 71,
    recommendation: "Good foundation in React and CSS. Work on Core Web Vitals optimization.",
    strengths: [
      "Comfortable with React component lifecycles and standard hooks",
      "Understanding of responsive layout principles"
    ],
    improvements: [
      "Review SSR vs CSR trade-offs in Next.js",
      "Elaborate on performance profiling tools"
    ]
  },
  {
    id: "int-103",
    role: "Backend Developer",
    roleId: "backend",
    type: "API & DB Architecture",
    date: "28 Sep 2026",
    duration: "22 mins",
    score: 81,
    status: "Completed",
    technicalScore: 84,
    communicationScore: 78,
    relevanceScore: 82,
    fluencyScore: 79,
    recommendation: "Strong database schema thinking. Introduce caching techniques.",
    strengths: [
      "Accurate explanation of Node.js event loop and asynchronous I/O",
      "Security best practices (JWT, sanitization, hashing)"
    ],
    improvements: [
      "Explore distributed caching with Redis",
      "Study microservice communication patterns"
    ]
  }
];

export const SAMPLE_RESUMES = [
  {
    id: "res-1",
    filename: "Rahul_Sharma_FullStack_Resume.pdf",
    role: "Full Stack Developer",
    extractedData: {
      name: "Rahul Sharma",
      email: "rahul.sharma@university.edu",
      degree: "B.Tech in Computer Science and Engineering",
      college: "National Institute of Technology",
      cgpa: "8.6",
      extractedSkills: ["React", "JavaScript", "Node.js", "Express.js", "MongoDB", "HTML5", "CSS3", "Git", "REST APIs"],
      suggestedRole: "Full Stack Developer",
      extractedProjects: [
        "E-Commerce Microservices Storefront (React, Node, Mongo, Stripe)",
        "Campus Automated Placement Portal (React, PostgreSQL, Express)"
      ],
      nlpConfidenceScore: 94
    }
  },
  {
    id: "res-2",
    filename: "Priya_Nair_AIML_Resume.pdf",
    role: "AI/ML Engineer",
    extractedData: {
      name: "Priya Nair",
      email: "priya.nair@tech.edu",
      degree: "B.Tech Computer Science (AI Specialization)",
      college: "Indian Institute of Information Technology",
      cgpa: "9.1",
      extractedSkills: ["Python", "PyTorch", "Pandas", "Scikit-Learn", "NLP", "Hugging Face", "SQL", "Docker"],
      suggestedRole: "AI/ML Engineer",
      extractedProjects: [
        "Multimodal Emotion Recognition with CNN & BiLSTM",
        "Transformer-based Document Question Answering System"
      ],
      nlpConfidenceScore: 96
    }
  },
  {
    id: "res-3",
    filename: "Aman_Verma_DataAnalyst_Resume.pdf",
    role: "Data Analyst",
    extractedData: {
      name: "Aman Verma",
      email: "aman.verma@college.edu",
      degree: "B.Tech Information Technology",
      college: "Government College of Engineering",
      cgpa: "8.4",
      extractedSkills: ["SQL", "Python", "PowerBI", "Tableau", "Pandas", "NumPy", "Excel", "Data Cleaning"],
      suggestedRole: "Data Analyst",
      extractedProjects: [
        "E-Commerce Customer Retention & Cohort Analysis Dashboard",
        "Hospital Logistics & Supply Chain Predictive Reporting"
      ],
      nlpConfidenceScore: 92
    }
  }
];

// Academic Admin Dataset for Demo
export const MOCK_ADMIN_CANDIDATES = [
  {
    id: "cand-1",
    name: "Rahul Sharma",
    email: "rahul.sharma@university.edu",
    branch: "Computer Science & Engineering",
    cgpa: "8.6",
    targetRole: "Full Stack Developer",
    readinessScore: 78,
    interviewsCompleted: 3,
    status: "Interview Ready",
    lastActive: "Today"
  },
  {
    id: "cand-2",
    name: "Priya Nair",
    email: "priya.nair@tech.edu",
    branch: "CSE (AI & ML Specialization)",
    cgpa: "9.1",
    targetRole: "AI/ML Engineer",
    readinessScore: 88,
    interviewsCompleted: 5,
    status: "Highly Recommended",
    lastActive: "Yesterday"
  },
  {
    id: "cand-3",
    name: "Aman Verma",
    email: "aman.verma@college.edu",
    branch: "Information Technology",
    cgpa: "8.4",
    targetRole: "Data Analyst",
    readinessScore: 82,
    interviewsCompleted: 4,
    status: "Interview Ready",
    lastActive: "2 days ago"
  },
  {
    id: "cand-4",
    name: "Sneha Reddy",
    email: "sneha.reddy@univ.edu",
    branch: "Electronics & Communication",
    cgpa: "8.8",
    targetRole: "Frontend Developer",
    readinessScore: 74,
    interviewsCompleted: 2,
    status: "Developing",
    lastActive: "3 days ago"
  },
  {
    id: "cand-5",
    name: "Rohan Gupta",
    email: "rohan.g@engineering.edu",
    branch: "Computer Science & Engineering",
    cgpa: "8.2",
    targetRole: "Backend Developer",
    readinessScore: 84,
    interviewsCompleted: 4,
    status: "Interview Ready",
    lastActive: "4 days ago"
  },
  {
    id: "cand-6",
    name: "Ananya Singh",
    email: "ananya.s@univ.edu",
    branch: "Information Science",
    cgpa: "9.3",
    targetRole: "Full Stack Developer",
    readinessScore: 92,
    interviewsCompleted: 6,
    status: "Top Talent",
    lastActive: "1 week ago"
  }
];

export const MOCK_ADMIN_ACTIVITY_LOGS = [
  {
    id: "act-1",
    time: "10 mins ago",
    candidate: "Rahul Sharma",
    action: "Completed Full Stack Mock Round",
    score: "78%",
    type: "success"
  },
  {
    id: "act-2",
    time: "45 mins ago",
    candidate: "Priya Nair",
    action: "Uploaded & Parsed Resume (NLP NER)",
    score: "96% Confidence",
    type: "info"
  },
  {
    id: "act-3",
    time: "2 hours ago",
    candidate: "Aman Verma",
    action: "Completed Data Analyst SQL Round",
    score: "85%",
    type: "success"
  },
  {
    id: "act-4",
    time: "4 hours ago",
    candidate: "Placement Cell Admin",
    action: "Added 3 New System Design Interview Questions",
    score: "System Event",
    type: "neutral"
  },
  {
    id: "act-5",
    time: "Yesterday",
    candidate: "Rohan Gupta",
    action: "Completed Backend API Round",
    score: "81%",
    type: "success"
  }
];
