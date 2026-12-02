import reactNativeIcon from "../assets/ReactNative.png";
import reactJsIcon from "../assets/Reactjs.png";
import homies from "../assets/homies.png";
import iline from "../assets/iline.png";
import eggozIcon from "../assets/eggoz-icon.png";
import fincrifLogo from "../assets/fincrif-logo.png";
import mobulousLogo from "../assets/mobulous-logo.png";
import teamcomputers from "../assets/t.jpeg";
import rkgit from "../assets/R.png";
import archIcon from "../assets/ooo.png";
import devopsIcon from "../assets/devops.png";
import github from "../assets/github.png";

export const navLinks = [
    {
        id: "about",
        title: "About",
    },
    {
        id: "skills",
        title: "Skills",
    },
    {
        id: "experience",
        title: "Experience",
    },
    {
        id: "work",
        title: "Projects",
    },
    {
        id: "contact",
        title: "Contact",
    },
];

export const services = [
    {
        title: "React Native (iOS & Android)",
        icon: reactNativeIcon,
    },
    {
        title: "Next.js & React.js Web",
        icon: reactJsIcon,
    },
    {
        title: "New Architecture (Fabric / JSI)",
        icon: archIcon,
    },
    {
        title: "GenAI (RAG, MCP) & CI/CD",
        icon: devopsIcon,
    },
];

export const technologies = [
    {
        name: "React Native",
        icon: "reactnative",
    },
    {
        name: "React JS",
        icon: "reactjs",
    },
    {
        name: "JavaScript",
        icon: "javascript",
    },
    {
        name: "TypeScript",
        icon: "typescript",
    },
    {
        name: "Redux Toolkit",
        icon: "redux",
    },
    {
        name: "Tailwind CSS",
        icon: "tailwind",
    },
    {
        name: "Firebase",
        icon: "firebase",
    },
    {
        name: "Git",
        icon: "git",
    },
    {
        name: "Figma",
        icon: "figma",
    },
    {
        name: "HTML 5",
        icon: "html",
    },
    {
        name: "CSS 3",
        icon: "css",
    },
    {
        name: "Node JS",
        icon: "nodejs",
    },
    {
        name: "MongoDB",
        icon: "mongodb",
    },
    {
        name: "GitHub",
        icon: github,
    },
];

export const skillCategories = [
    {
        category: "Languages",
        items: [
            "JavaScript (ES6+)",
            "TypeScript",
            "Java",
            "Kotlin",
            "Swift",
            "Python",
            "SQL",
            "HTML5",
            "CSS3",
            "Data Structures & Algorithms",
        ],
    },
    {
        category: "React Native & UI",
        items: [
            "React Native",
            "React.js",
            "Reanimated",
            "Gesture Handler",
            "React Hooks",
            "Memoization (React.memo, useMemo, useCallback)",
            "Virtualization",
            "Offline Support",
            "Deep/Universal Links",
            "Tailwind CSS",
            "Formik",
            "Yup",
            "Figma",
        ],
    },
    {
        category: "Architecture & Native",
        items: [
            "React Native New Architecture (Fabric, TurboModules, Codegen, JSI)",
            "Bridgeless Mode",
            "Native Bridge",
            "CocoaPods",
            "Podfile",
            "Info.plist",
            "Code Signing",
            "Gradle",
            "Android SDK",
            "Android Manifest",
            "ADB",
            "ProGuard/R8",
        ],
    },
    {
        category: "State & Storage",
        items: [
            "Redux Toolkit",
            "RTK Query",
            "Zustand",
            "MobX",
            "TanStack Query",
            "Redux Persist",
            "MMKV",
            "AsyncStorage",
            "Context API",
        ],
    },
    {
        category: "Web & Next.js",
        items: [
            "Next.js (App Router, Server Components, Server Actions, Route Handlers, SSR/SSG/ISR)",
            "SEO",
            "Core Web Vitals",
            "Vercel",
        ],
    },
    {
        category: "Backend & APIs",
        items: [
            "Node.js",
            "Express.js",
            "REST APIs",
            "GraphQL",
            "WebSockets",
            "Socket.io",
            "Firebase (Auth, Firestore, FCM)",
            "PostgreSQL",
            "MongoDB",
            "JWT",
        ],
    },
    {
        category: "GenAI & Agentic",
        items: [
            "OpenAI API",
            "LLM Integration",
            "RAG",
            "Embeddings",
            "Vector DB",
            "Semantic Search",
            "Function/Tool Calling",
            "Structured Outputs",
            "AI Agents",
            "Agentic Workflows",
            "MCP (Linear, GitHub, Figma, Slack)",
            "Claude Code",
            "Cursor",
        ],
    },
    {
        category: "Testing & Debug",
        items: [
            "Jest",
            "Detox",
            "Unit & Integration Testing",
            "React DevTools",
            "Flipper",
            "Crashlytics",
            "Xcode Instruments",
            "Android Profiler",
        ],
    },
    {
        category: "CI/CD & Release",
        items: [
            "Fastlane",
            "GitHub Actions",
            "GitLab CI",
            "Bitrise",
            "TestFlight",
            "App Store Connect",
            "Google Play Console (APK/AAB)",
            "Jira",
        ],
    },
    {
        category: "Third-Party SDKs",
        items: [
            "Razorpay",
            "Stripe",
            "AppsFlyer",
            "Branch.io",
            "Firebase Push Notifications",
            "Google Maps",
            "Analytics",
        ],
    },
];

export const experiences = [
    {
        title: "SDE-1, React Native (iOS & Android)",
        company_name: "Eggoz • Gurugram, Haryana",
        icon: eggozIcon,
        iconBg: "#ffffff",
        date: "Nov 2026 – Present",
        points: [
            "Building and scaling production React Native mobile applications across Android and iOS.",
        ],
    },
    {
        title: "SDE, React Native (iOS & Android)",
        company_name: "FINCRIF • Noida, UP",
        icon: fincrifLogo,
        iconBg: "#ffffff",
        date: "Mar 2026 – Nov 2026",
        points: [
            "Architected and maintained production React Native applications across Android and iOS with TypeScript, Redux Toolkit, MMKV, and offline sync.",
            "Integrated Next.js server components and REST APIs, optimizing data contracts, state hydration, and network caching across critical journeys.",
            "Reduced app crash rates by 25% through proactive debugging, performance profiling (Android Studio/Xcode), and Crashlytics issue resolution.",
            "Accelerated development and debugging cycles utilizing AI-native agentic workflows (Claude Code, Cursor, Codex, MCP tools, Prompt Engineering).",
            "Configured CI/CD release pipelines (Fastlane, GitHub Actions) and managed end-to-end TestFlight, App Store Connect, and Google Play Console store releases.",
        ],
    },
    {
        title: "SDE, React Native (iOS & Android)",
        company_name: "MOBULOUS TECHNOLOGY • Noida, UP",
        icon: mobulousLogo,
        iconBg: "#ffffff",
        date: "Sept 2024 – Mar 2026",
        points: [
            "Built and shipped 4+ cross-platform apps utilizing React Native, TypeScript, Reanimated, Gesture Handler, and modular component design.",
            "Implemented state architecture with Redux Toolkit, RTK Query, and Zustand; integrated Razorpay, Stripe, AppsFlyer, WebSockets, and deep linking.",
            "Delivered native module bridging, configured Gradle, CocoaPods, and ProGuard/R8, optimizing APK/AAB bundle size and startup time.",
            "Spearheaded store compliance, Code Signing, Provisioning Profiles, and automated TestFlight/Play Console deployment pipelines.",
        ],
    },
    {
        title: "Software Trainee",
        company_name: "TEAM COMPUTERS • New Delhi",
        icon: teamcomputers,
        iconBg: "#ffffff",
        date: "Feb 2023 – Dec 2023",
        points: [
            "Developed responsive React Native & React.js interfaces with reusable UI components, custom hooks, and REST API integrations.",
            "Engineered an inventory barcode scanning app using React Native, Firebase Firestore, and Scandit SDK with automated error logging.",
            "Contributed unit test suites with Jest, validated UI flows using Flipper and native profilers, ensuring zero-regression releases.",
        ],
    },
    {
        title: "B.Tech, Computer Science & Engineering",
        company_name: "RAJ KUMAR GOEL INSTITUTE OF TECHNOLOGY",
        icon: rkgit,
        iconBg: "#ffffff",
        date: "2019 – 2023",
        points: [
            "Bachelor of Technology in Computer Science & Engineering.",
        ],
    },
];

export const projects = [
    {
        name: "FINCRIF",
        subtitle: "Financial Services Platform",
        description:
            "Production financial app with live analytics, payment processing, FCM push notifications, and biometric authentication. Increased retention by 20% through optimized checkout flows.",
        tags: [
            { name: "React Native", color: "blue-text-gradient" },
            { name: "Redux", color: "green-text-gradient" },
            { name: "Firebase", color: "pink-text-gradient" },
            { name: "Razorpay", color: "blue-text-gradient" },
            { name: "AppsFlyer", color: "green-text-gradient" },
        ],
        stores: ["Play Store"],
        image: fincrifLogo,
        isLogo: true,
        source_code_link: "https://fincrif.com/",
    },
    {
        name: "HOMIES4U",
        subtitle: "Hotel & PG Booking Platform",
        description:
            "On-demand hotel & PG booking platform featuring interactive Google Maps property search, instant owner chat via WebSockets/Socket.io, and secure Razorpay payment workflows, boosting booking conversion by 40%.",
        tags: [
            { name: "React Native", color: "blue-text-gradient" },
            { name: "WebSockets", color: "green-text-gradient" },
            { name: "Google Maps", color: "pink-text-gradient" },
            { name: "Razorpay", color: "blue-text-gradient" },
        ],
        stores: ["Play Store", "App Store"],
        image: homies,
        source_code_link: "https://play.google.com/store/apps/details?id=com.homiesUserapp&hl=en_IN",
    },
    {
        name: "ILINE",
        subtitle: "Logistics Platform",
        description:
            "Full-stack logistics system with live route tracking, driver dispatch, and automated partner onboarding, reducing application verification turnaround by 35%.",
        tags: [
            { name: "React Native", color: "blue-text-gradient" },
            { name: "Next.js", color: "green-text-gradient" },
            { name: "Node.js", color: "pink-text-gradient" },
            { name: "REST APIs", color: "blue-text-gradient" },
        ],
        stores: ["Play Store", "App Store"],
        image: iline,
        source_code_link: "https://play.google.com/store/apps/details?id=com.iline.user&hl=en_IN",
    },
];
