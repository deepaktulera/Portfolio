import Portfolio from "../models/Portfolio.model.js";
import Project from "../models/Project.model.js";

export const defaultPortfolioData = {
    singletonKey: "main",
    personalInfo: {
        fullName: "Deepak Singh",
        shortLogo: "DS",
        title: "Full Stack Developer",
        subtitle: "Aspiring Full Stack Developer | MERN Stack Developer",
        email: "deepakstulera003@gmail.com",
        github: "https://github.com/deepaktulera",
        linkedin: "https://www.linkedin.com/in/deepak-singh-a063832b3/",
        location: "Delhi, India",
        status:
            "MCA Student | Actively Looking for Entry-Level Software Developer and Full Stack Developer Opportunities",
        availabilityBadge: "MCA Student • Open to Entry-Level Full Stack Roles",
        educationBadge: "BCA Graduate (2025) & Pursuing MCA (MJU)",
        resumePath: "/Deepak_Singh_Resume.pdf",
        resumeFileName: "Deepak_Singh_Full_Stack_Developer_Resume.pdf",
        heroIntro:
            "BCA graduate pursuing MCA at Manipal University Jaipur (MJU), focused on building full-stack web applications with React.js, Node.js, Express.js, and MongoDB. Passionate about clean REST APIs, authentication, and responsive user interfaces.",
        aboutParagraphs: [
            "I am a BCA graduate currently pursuing my Master of Computer Applications (MCA) from Manipal University Jaipur (MJU). As an aspiring Full Stack Developer, I focus on building practical, user-friendly web applications using the MERN stack.",
            "Through hands-on personal projects, I have gained practical experience across frontend development, RESTful backend API design, MongoDB database modeling, JWT-based authentication, responsive UI engineering, and third-party API integrations.",
            "I enjoy breaking down technical problems, debugging edge cases, and continuously expanding my engineering toolkit. My primary career goal is to join a software engineering team as an entry-level Full Stack or MERN Stack Developer and contribute to scalable, reliable web applications.",
        ],
        targetRoles: [
            "Junior Full Stack Developer",
            "MERN Stack Developer",
            "React.js Developer",
            "JavaScript Developer",
            "Frontend Developer",
            "Backend Developer",
            "Software Developer",
            "Web Developer",
        ],
    },
    skillCategories: [
        {
            id: "frontend",
            title: "Frontend Development",
            description: "Building responsive, accessible, component-driven interfaces",
            icon: "Layout",
            accent: "indigo",
            note: "",
            skills: [
                { name: "HTML5", tag: "Semantic Markup" },
                { name: "CSS3", tag: "Modern Layouts" },
                { name: "JavaScript", tag: "ES6+" },
                { name: "React.js", tag: "SPA & Components" },
                { name: "Tailwind CSS", tag: "Utility-First UI" },
                { name: "Responsive Web Design", tag: "Mobile-First" },
            ],
        },
        {
            id: "backend",
            title: "Backend Development",
            description: "Designing structured server logic and secure REST APIs",
            icon: "Server",
            accent: "cyan",
            note: "",
            skills: [
                { name: "Node.js", tag: "Runtime" },
                { name: "Express.js", tag: "REST Framework" },
                { name: "RESTful APIs", tag: "API Design" },
                { name: "JWT Authentication", tag: "Stateless Auth" },
                { name: "Backend Development", tag: "MVC Architecture" },
                { name: "CRUD Operations", tag: "Data Workflows" },
            ],
        },
        {
            id: "database",
            title: "Database",
            description: "Data modeling, persistence, and schema validation",
            icon: "Database",
            accent: "emerald",
            note: "",
            skills: [
                { name: "MongoDB", tag: "NoSQL Document DB" },
                { name: "Mongoose", tag: "ODM & Schemas" },
            ],
        },
        {
            id: "programming",
            title: "Programming & Development",
            description: "Core engineering practices across the full stack",
            icon: "Code2",
            accent: "violet",
            note: "",
            skills: [
                { name: "JavaScript", tag: "Core Language" },
                { name: "React Hooks", tag: "State & Effects" },
                { name: "API Integration", tag: "Axios & Fetch" },
                { name: "Frontend-Backend Integration", tag: "End-to-End" },
                { name: "Authentication & Authorization", tag: "Protected Routes" },
                { name: "Debugging & Error Handling", tag: "Reliability" },
            ],
        },
        {
            id: "tools",
            title: "Tools & Platforms",
            description: "Version control, API testing, media storage, and build tools",
            icon: "Wrench",
            accent: "amber",
            note: "",
            skills: [
                { name: "Git", tag: "Version Control" },
                { name: "GitHub", tag: "Repositories" },
                { name: "VS Code", tag: "IDE" },
                { name: "Postman", tag: "API Testing" },
                { name: "Cloudinary", tag: "Media Hosting" },
                { name: "Vite", tag: "Frontend Bundler" },
            ],
        },
        {
            id: "additional",
            title: "Additional Knowledge",
            description: "Foundational familiarity and active exploration",
            icon: "Sparkles",
            accent: "sky",
            note: "Foundational / Working Familiarity",
            skills: [
                { name: "AI API Integration", tag: "Prompt & Chat Flows" },
                { name: "Gemini API", tag: "Generative AI" },
                { name: "Third-Party API Integration", tag: "External Services" },
                { name: "Basic TypeScript", tag: "Foundational" },
                { name: "Basic Next.js", tag: "Foundational" },
            ],
        },
    ],
    experiences: [
        {
            id: "tajsats",
            company: "TajSATS Flight Catering Services",
            location: "Delhi Aerocity",
            position: "Temperature Controller",
            department: "Quality Department",
            duration: "January 2025 – September 2025",
            type: "Quality & Compliance Operations",
            summary:
                "Worked within the Quality Department in a high-compliance aviation catering environment, ensuring strict adherence to food safety protocols, documentation accuracy, and operational accountability.",
            responsibilities: [
                "Monitored food temperatures across production and dispatch stages to maintain strict aviation quality and safety standards.",
                "Performed regular chilled, frozen, and hot food temperature checks using calibrated monitoring procedures.",
                "Maintained accurate temperature monitoring records and HACCP compliance documentation.",
                "Identified temperature deviations promptly and supported corrective actions with the quality team.",
                "Strengthened attention to detail, operational responsibility, and structured problem-solving under deadlines.",
            ],
        },
    ],
    educationList: [
        {
            id: "mca",
            degree: "Master of Computer Applications (MCA)",
            institution: "Manipal University Jaipur (MJU)",
            status: "Currently Pursuing",
            period: "Ongoing",
            score: "",
            highlight: true,
            details:
                "Advancing core computer science foundations, software engineering principles, database systems, and modern web application development.",
        },
        {
            id: "bca",
            degree: "Bachelor of Computer Applications (BCA)",
            institution: "Undergraduate Computer Applications Program",
            status: "Graduated",
            period: "2025",
            score: "Approximately 64%",
            highlight: false,
            details:
                "Completed undergraduate studies covering programming fundamentals, data structures, databases, networking, and web technologies.",
        },
    ],
    certifications: [
        {
            id: "internshala-mern",
            title: "Full Stack Development (MERN)",
            issuer: "Internshala",
            period: "Started February 2026",
            status: "Completed",
            mode: "Online Training",
            description:
                "Hands-on full-stack training covering frontend engineering with React.js and backend development with Node.js, Express.js, and MongoDB.",
        },
        {
            id: "nsdc-fsd",
            title: "Full Stack Development",
            issuer: "NSDC (National Skill Development Corporation)",
            period: "Certified Program",
            status: "Completed",
            mode: "Skill Certification",
            description:
                "Industry-aligned training in full-stack web development concepts, frontend-backend integration, and modern web workflows.",
        },
        {
            id: "inamigos-ai-web",
            title: "AI Web Development Internship",
            issuer: "InAmigos Foundation",
            period: "2 Weeks",
            status: "Completed",
            mode: "Remote",
            description:
                "Worked on an AI-assisted WordPress website, utilized AI tools alongside Figma-related design workflows, and completed website improvement and analysis tasks.",
        },
    ],
};

export const defaultProjects = [
    {
        title: "CareerFlow AI",
        category: "Full Stack MERN Application",
        statusBadge: "Active Development",
        description:
            "CareerFlow AI is a career management platform designed to help job seekers organize their resumes, professional profiles, job applications, and career development activities in one unified workspace.",
        tags: [
            "React.js",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Mongoose",
            "Tailwind CSS",
            "JWT Authentication",
            "Cloudinary",
            "Gemini AI (Planned)",
        ],
        features: [
            "User registration and login with JWT-based authentication and protected routes",
            "User profile management with Cloudinary profile picture upload",
            "Resume creation and management supporting multiple resume templates",
            "MongoDB and Mongoose persistence for user data, resumes, and applications",
            "Job application tracking and application status management",
            "Responsive user interface designed for desktop and mobile devices",
        ],
        plannedFeatures: [
            "Company and recruiter job posting workflow",
            "Direct job application functionality and dedicated recruiter dashboard",
            "ATS resume checker and resume PDF export",
            "AI-powered Career Assistant integrated with Gemini API",
            "Enhanced public landing page experience",
        ],
        githubLink: "https://github.com/deepaktulera",
        liveLink: "",
        featured: true,
        order: 1,
    },
    {
        title: "YouTube Clone",
        category: "Full Stack MERN Application",
        statusBadge: "Implemented",
        description:
            "A full-stack YouTube-inspired video-sharing platform featuring user authentication, cloud-hosted video uploads, interactive engagement, channel pages, and dynamic search and filtering.",
        tags: [
            "React.js",
            "Vite",
            "Tailwind CSS",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Mongoose",
            "JWT",
            "Multer",
            "Cloudinary",
        ],
        features: [
            "User authentication with JWT-based protected backend APIs",
            "Video upload pipeline powered by Multer and Cloudinary media storage",
            "Smooth video playback with dynamic home feed, search, and category filtering",
            "Dedicated creator channel pages",
            "Full Comments CRUD (create, read, update, delete) and like/dislike interactions",
            "Comprehensive loading, error, and responsive layout states",
        ],
        plannedFeatures: [],
        githubLink: "https://github.com/deepaktulera",
        liveLink: "",
        featured: true,
        order: 2,
    },
    {
        title: "Shoppy Globe",
        category: "E-commerce Application",
        statusBadge: "Implemented",
        description:
            "A modern e-commerce storefront focused on intuitive product discovery, dynamic API-driven catalogs, and predictable shopping cart state management with Redux Toolkit.",
        tags: [
            "React.js",
            "Tailwind CSS",
            "Redux Toolkit",
            "JavaScript",
            "Product API Integration",
        ],
        features: [
            "Dynamic product listing and detailed product browsing views",
            "Interactive shopping cart functionality (add, remove, quantity updates)",
            "Centralized application state management using Redux Toolkit",
            "External Product API integration with responsive Tailwind CSS layout",
        ],
        plannedFeatures: [],
        githubLink: "https://github.com/deepaktulera",
        liveLink: "",
        featured: true,
        order: 3,
    },
    {
        title: "Weather Application",
        category: "Frontend Web Application",
        statusBadge: "Implemented",
        description:
            "A responsive weather forecasting web application delivering real-time conditions, geolocation detection, multi-day forecasts, and quick access to recently searched cities.",
        tags: [
            "HTML",
            "JavaScript",
            "Tailwind CSS",
            "OpenWeather API",
        ],
        features: [
            "Real-time current weather metrics powered by OpenWeather API",
            "Browser geolocation-based local weather lookup",
            "City search with persisted recently searched cities list",
            "Five-day weather forecast view",
            "Instant Celsius (°C) and Fahrenheit (°F) temperature conversion",
            "Clean, mobile-responsive interface",
        ],
        plannedFeatures: [],
        githubLink: "https://github.com/deepaktulera",
        liveLink: "",
        featured: false,
        order: 4,
    },
    {
        title: "Real-Time Chat Application",
        category: "Full Stack Application",
        statusBadge: "Implemented",
        description:
            "A full-stack messaging application enabling authenticated users to exchange messages, store conversation history in MongoDB, and customize user profiles with cloud-hosted avatars.",
        tags: [
            "React.js",
            "Node.js",
            "Express.js",
            "MongoDB",
            "JWT",
            "Cloudinary",
        ],
        features: [
            "Secure user registration and JWT authentication",
            "User-to-user messaging functionality",
            "Persistent MongoDB message storage",
            "User profile pictures managed via Cloudinary integration",
        ],
        plannedFeatures: [],
        githubLink: "https://github.com/deepaktulera",
        liveLink: "",
        featured: false,
        order: 5,
    },
    {
        title: "Personal Portfolio Website",
        category: "Full Stack MERN Application",
        statusBadge: "Implemented",
        description:
            "A full-stack personal developer portfolio engineered with React, Node.js, Express, and MongoDB—complete with a JWT-protected Admin CMS for dynamic project and profile management plus an integrated Gemini AI portfolio assistant.",
        tags: [
            "React.js",
            "Node.js",
            "Express.js",
            "MongoDB",
            "JWT",
            "Gemini AI",
        ],
        features: [
            "Modern dark-themed responsive developer portfolio backed by MongoDB",
            "JWT-protected Admin Dashboard with full CRUD for projects, profile, skills, experience, education, and certifications",
            "Automatic MongoDB seeding and REST API persistence across all portfolio sections",
            "Context-aware AI portfolio assistant powered by Google Gemini API",
        ],
        plannedFeatures: [],
        githubLink: "https://github.com/deepaktulera",
        liveLink: "",
        featured: false,
        order: 6,
    },
];


export async function ensurePortfolioSeeded({ forceReset = false } = {}) {
    try {
        if (forceReset) {
            await Portfolio.findOneAndUpdate(
                { singletonKey: "main" },
                defaultPortfolioData,
                { upsert: true, new: true, runValidators: true }
            );

            for (const proj of defaultProjects) {
                const escapedTitle = proj.title.replace(
                    /[.*+?^${}()|[\]\\]/g,
                    "\\$&"
                );

                await Project.findOneAndUpdate(
                    {
                        title: {
                            $regex: `^${escapedTitle}$`,
                            $options: "i",
                        },
                    },
                    proj,
                    { upsert: true, new: true, runValidators: true }
                );
            }

            console.log("[MongoDB] Synced/reset default portfolio and projects.");
            return;
        }

        const existingPortfolio = await Portfolio.findOne({
            singletonKey: "main",
        });

        if (!existingPortfolio) {
            await Portfolio.create(defaultPortfolioData);
            console.log("[MongoDB] Seeded default portfolio profile data.");
        }

        const projectCount = await Project.countDocuments();

        if (projectCount === 0) {
            await Project.insertMany(defaultProjects);
            console.log(
                `[MongoDB] Seeded ${defaultProjects.length} default projects.`
            );
        }
    } catch (error) {
        console.error("[MongoDB] Error seeding portfolio data:", error);
        throw error;
    }
}

