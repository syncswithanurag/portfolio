import KickcallAI from "../../assets/images/kickcallAI.jpg";
import iTrust from "../../assets/images/iTRUST.png";

export type Project = {
  id: string;
  title: string;
  client: string;
  year: string;
  image: string;
  description: string[];
  technologies: string[];
  featuresWorkedOn: string[];
};

export const projects: Project[] = [
  {
    id: "kickcall-ai",
    title: "Kickcall AI",
    client: "Bluebash Consulting Pvt Ltd",
    year: "Dec 2024 - Present",
    image: KickcallAI,
    description: [
      "Kickcall AI is an AI-powered communication platform focused on voice-first workflows for modern business teams. I worked on building intuitive frontend interfaces for call flows, live collaboration, and workflow orchestration. The goal was to keep complex interactions simple while maintaining clarity and performance. A strong emphasis was placed on responsive behavior and polished user interactions across screens.",
      "I contributed to scalable UI architecture using React and TypeScript, integrated real-time communication experiences, and optimized rendering for data-heavy views. I also improved form reliability and validation patterns in critical workflows. Alongside feature development, I helped strengthen monitoring and test coverage to support production stability. This enabled faster iteration while keeping the user experience smooth and dependable.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "React Query",
      "React Flow",
      "LiveKit",
      "Material UI",
      "React Hook Form",
      "Zod",
      "Jest",
      "Sentry",
    ],
    featuresWorkedOn: [
      "Built real-time call workflow interfaces with clear interaction states.",
      "Implemented dynamic node-based flow builder experiences for operations.",
      "Optimized large table and panel rendering for better runtime performance.",
      "Developed robust validated forms for multi-step product workflows.",
      "Improved UI consistency and responsiveness across major breakpoints.",
    ],
  },
  {
    id: "itrust",
    title: "iTRUST",
    client: "Bluebash Consulting Pvt Ltd",
    year: "Jul 2023 - Nov 2024",
    image: iTrust,
    description: [
      "iTRUST is a healthcare communication and payments platform designed to support seamless interactions between providers and patients. I worked on frontend experiences for secure messaging, calling journeys, and transaction-related interfaces. The product required a careful balance between usability, reliability, and domain-specific workflow complexity. Every interaction was designed to reduce friction in high-priority healthcare communication paths.",
      "My work included integrating real-time communication features and improving client-side performance for data-driven screens. I collaborated on payment flow interfaces and enhanced reliability around asynchronous operations. I also focused on refining responsiveness and state handling in core modules. These improvements helped deliver a more stable, predictable, and user-friendly application experience.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Twilio",
      "Bandwidth",
      "WebRTC",
      "Stripe",
      "PayArc",
      "Material UI",
      "React Query",
    ],
    featuresWorkedOn: [
      "Developed calling and messaging UI flows for real-time communication.",
      "Implemented payment journey screens with clear status and error handling.",
      "Improved asynchronous data handling for better responsiveness.",
      "Enhanced component-level state management in key user journeys.",
      "Refined UI behavior to improve accessibility and mobile experience.",
    ],
  },
];
