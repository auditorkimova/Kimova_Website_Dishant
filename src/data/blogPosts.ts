export interface BlogPost {
    id: number;
    title: string;
    excerpt: string;
    category: string;
    date: string;
    image: string;
    slug: string;
    content?: string; // Optional full content for detail view
}

export const POSTS: BlogPost[] = [
    {
        id: 1,
        title: "The Future of AI Governance: What to Expect in 2026",
        excerpt: "As regulations tighten globally, how can enterprises stay ahead? We explore the upcoming landscape of AI compliance.",
        category: "Compliance",
        date: "Dec 12, 2025",
        image: "/images/gallery/image1.jpg",
        slug: "future-ai-governance",
        content: "Detailed content about the future of AI governance goes here..."
    },
    {
        id: 2,
        title: "ISO 42001 Explained: A Practical Guide",
        excerpt: "Everything you need to know about the world's first comprehensive AI management system standard.",
        category: "Standards",
        date: "Nov 28, 2025",
        image: "/images/bento/iso-cert.png",
        slug: "iso-42001-guide",
        content: "Detailed content about ISO 42001 goes here..."
    },
    {
        id: 3,
        title: "Mitigating Bias in Large Language Models",
        excerpt: "Technical strategies for detecting and reducing demographic bias in training datasets and model outputs.",
        category: "AI Safety",
        date: "Nov 15, 2025",
        image: "/images/bento/bias-detection.png",
        slug: "mitigating-bias-llms",
        content: "Detailed content about mitigating bias goes here..."
    },
    {
        id: 4,
        title: "Shadow AI: The Silent Threat to Enterprise Security",
        excerpt: "Unlock visibility into unauthorized AI usage within your corporate network before it becomes a breach.",
        category: "Security",
        date: "Oct 30, 2025",
        image: "/images/bento/shadow-ai.png",
        slug: "shadow-ai-threat",
        content: "Detailed content about Shadow AI goes here..."
    },
    {
        id: 5,
        title: "Kimova Raises Series A to Scale AI Auditing",
        excerpt: "We are thrilled to announce our latest funding round led by top-tier investors to accelerate our mission.",
        category: "Company",
        date: "Oct 10, 2025",
        image: "/images/gallery/image3.jpg",
        slug: "kimova-series-a",
        content: "Detailed content about Kimova Series A goes here..."
    },
    {
        id: 6,
        title: "Automating Evidence Collection for GDPR",
        excerpt: "Stop manually screenshotting settings. See how TurboAudit automates the evidence gathering process.",
        category: "Product",
        date: "Sept 25, 2025",
        image: "/images/gallery/image4.jpg",
        slug: "automating-evidence-gdpr",
        content: "Detailed content about GDPR automation goes here..."
    },
    {
        id: 7,
        title: "Automating Evidence Collection for GDPR",
        excerpt: "Stop manually screenshotting settings. See how TurboAudit automates the evidence gathering process.",
        category: "Product",
        date: "Sept 25, 2025",
        image: "/images/gallery/image4.jpg",
        slug: "automating-evidence-gdpr",
        content: "Detailed content about GDPR automation goes here..."
    },
    {
        id: 8,
        title: "Automating Evidence Collection for GDPR",
        excerpt: "Stop manually screenshotting settings. See how TurboAudit automates the evidence gathering process.",
        category: "Product",
        date: "Sept 25, 2025",
        image: "/images/gallery/image4.jpg",
        slug: "automating-evidence-gdpr",
        content: "Detailed content about GDPR automation goes here..."
    },
];
