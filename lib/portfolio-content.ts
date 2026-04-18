export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type HeroImage = {
  image: string;
  alt: string;
};

export type WorkRecord = {
  id: string;
  title: string;
  subtitle: string;
  image_url: string;
  tags: string[];
  is_featured_tab: string;
  sort_order: number;
  created_at?: string;
};

export type CaseStudyRecord = {
  id: number;
  hero_title: string;
  hero_subtitle: string;
  hero_image_url: string;
  category: string;
  role: string;
  client: string;
  overview_body: string;
  challenge_body: string;
  objectives: string[];
  role_description: string;
  image_mid_left_url: string;
  image_mid_right_url: string;
  outcome_quote: string;
  reflection_body: string;
  updated_at?: string;
};

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const navItems: NavItem[] = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Case Study", href: "/case-study" },
  { label: "Tools", href: "/#tools" },
];

export const socialLinks: SocialLink[] = [
  { label: "LinkedIn", href: "#" },
  { label: "Read.cv", href: "#" },
  { label: "Email", href: "mailto:deny@example.com" },
];

export const heroImages: HeroImage[] = [
  {
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAigynUuMw-PIi9fW-J5qtR_qpuZWul9sXJYybshuy30dhe59fnm0A8fdqtyaV067p5MFmutpiCFJQH7UCy9FPMuK6fs6Ib3S7nLPzUPgZYwGzcd6-EA9cqO_fZ3itdiOA52MkrdXhJ_xENZRCCAi2SeG6BKOn15GIfTp8kPeTrQLwNrtpPhet5ZwoAfzAe4av8DVyspS5JRUvtCtKC-7LZskxbJcdwZRRP1CLBE5mmPqn0ofhq73OaxAVEl1dDNqD42_aH885gyWw",
    alt: "Editorial desk setup",
  },
  {
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB1pKaFD5I5GgJDrTvdqEg0GKew55r623RIgYMkxq3l74YIVsLsdXVgRSXa78H9_eR24-9roJimCPdmVZXId9FBn0YWrkfO6cq3JruCoYDc2GAee0KJjG91lplZ_oJLfMhQMV0cHVV0yQylGJe0sNrWbHFczJVFCeIK8SoLJoD2sF3o-b6DfJLYogFAYjF5EYWdRia44I6K3vxvfBjXnWifw3iKQOkN2u61iYCYNCZnG21VzPSdRVqySCzbewx5IBhHF_Be-ry09_U",
    alt: "Structured abstract",
  },
];

export const methodologySteps: ProcessStep[] = [
  {
    number: "01",
    title: "Research",
    description:
      "Understanding user personas and business objectives before writing a single word.",
  },
  {
    number: "02",
    title: "Content Structuring",
    description: "Mapping the information architecture and creating visual hierarchy.",
  },
  {
    number: "03",
    title: "Drafting",
    description:
      "Creating the initial copy with a focus on tone of voice and clarity.",
  },
  {
    number: "04",
    title: "Revising",
    description:
      "Tightening the message through rounds of feedback and testing.",
  },
  {
    number: "05",
    title: "Publishing",
    description: "Final optimization for digital platforms and handoff.",
  },
];

export const caseStudyProcessSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Research",
    description:
      "Analyzing competitor gaps and identifying high-intent keywords that align with user needs.",
  },
  {
    number: "02",
    title: "Topic Framing",
    description:
      "Setting the angle and narrative voice to ensure the article resonates with the target demographic.",
  },
  {
    number: "03",
    title: "Content Outline",
    description:
      "Building a logical hierarchy of H1-H4 tags to facilitate readability and SEO indexing.",
  },
  {
    number: "04",
    title: "Writing Draft",
    description:
      "Translating research into engaging prose that balances information density with clarity.",
  },
  {
    number: "05",
    title: "Revising & Refining",
    description:
      "Polishing the language and ensuring keyword density feels natural and helpful.",
  },
  {
    number: "06",
    title: "Final Publishing",
    description:
      "Optimizing metadata and visual assets for a complete, search-ready package.",
  },
];

export const tools = [
  "Figma",
  "Notion",
  "Google Docs",
  "FigJam",
  "ChatGPT",
  "Grammarly",
] as const;

export const testimonials: Testimonial[] = [
  {
    quote:
      "Deny's ability to simplify technical jargon into relatable content is unparalleled. He didn't just write copy; he refined our product's entire identity.",
    name: "Sarah Jenkins",
    role: "Product Manager, TechNexus",
  },
  {
    quote:
      "The SEO strategy Deny implemented transformed our organic presence. He understands the balance between writing for humans and writing for algorithms perfectly.",
    name: "Michael Chen",
    role: "Founder, Dualangka",
  },
];

export const defaultWorks: WorkRecord[] = [
  {
    id: "f4a8d31c-75d7-4b7f-a39d-8a48d9bc6001",
    title: "Fintech Onboarding Flow",
    subtitle:
      "Simplifying complex registration for a global payment gateway to reduce churn rate by 15%.",
    image_url:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAt_5ba2KLF2Np6JAInCBxGQN6_JOY5beaaSf7rJmAQEuVzXsOoDOolokMifoZwRZR1mlLGyENC8R1kKNJkHn2GKB5Dhd4MHD6hvPKB34V23pPhlpRPj3b460QfyjJkbxo2XhaPyHk3yUw-v4N4_Vfnbx2HsmWCN83RrDkW5oA0gxTkCJreXQBGGz7tqX2hiNaHV-J_mbPC5BRbFoK3-pLoqA-KVjv31DQzB9Peo3ChJFI1o-3B_ODdinEUMa8BDH_3BYwM4rsHhRk",
    tags: ["UX Copy", "Fintech"],
    is_featured_tab: "Mobile App",
    sort_order: 1,
  },
  {
    id: "0cb03228-e230-4e4f-af5e-c4ab198d2a4e",
    title: "E-commerce Brand Story",
    subtitle:
      "Crafting an authentic narrative for a sustainable lifestyle brand to increase organic engagement.",
    image_url:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB-5UeBddZVfnwsazKu4jEKXM29blqoGrsHlHP-evmTNG-JGiT4giBoyvaCy5-iMOUYzC0kxF-M3LpyOHJUfll5OwrEgJJmNVa3hP6myIC_MjR_fG9VsvlCSAsJ9Ub3MxL_KlpmCpAMSS0Ap3VrLEVHcwg9ZfqPulGUNHTMexya4s7wJWk2TGFoZ3ibnmyHyxfTMdwfU1wzevd5TE6spyecyzcJibHSfi59wlZzUWcVKKSmVUeIZ8x9h-Vi8z9iTTfmueqSliZKQ70",
    tags: ["Content Writing", "E-commerce"],
    is_featured_tab: "Blog",
    sort_order: 2,
  },
  {
    id: "3e36f965-c507-4a02-b197-3f4fd66c8a22",
    title: "SaaS Campaign Series",
    subtitle:
      "High-conversion LinkedIn copy for a project management tool's quarterly growth campaign.",
    image_url:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBvy-6GpnoRrc0dKxrFe-vs-juIFvrEh6ptcA00QQbXGRR-K93D0JmXXXABV6yUC_MjD3YsNMZ-8nfwwKha61-8ofD7AMCmM6JnB0-INybCnFsk3QH1ffcDvTAhukKdKCewq_VE0_1dTq9JJL62cqadtq8QT7BWVLGD3PHl7_X1k6Jp8xbB0TVc8Mx49mo_IIK4b-EPWWABriAHeM2fBtaNDz034WrAhywO987_VbOjraWd7bQzp8VdvPEjImyp6jxTqXV5Uo61Y3k",
    tags: ["Social Media", "SaaS"],
    is_featured_tab: "Social Media",
    sort_order: 3,
  },
  {
    id: "a9f367ca-0a87-47f1-b29a-e70612e72653",
    title: "Dualangka SEO Article",
    subtitle:
      "Building a technical article system that turned zero blog visibility into a credible search presence.",
    image_url:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAUrqXL9zYhanzloJ5MQZal9OrAy9lH5ODnGxDeLi2FjIn_W9kKX8MQz_BA5rRFMhwArdX59DiSpxu6xg4BsBIz9nGjO14jE2URkdyN9KCcoAFUTy7sAv5gYYkq2-w4N0eUHsA_9q9S7fbwdCxm6iiWb8Z34QDpdVVCZVyV06jaqop6apG_oFVNr9-auxI1YNKqyUy1JY_v793McTaLA0oV3tcS-EDN8Jsod-RC9v73u0GSV3HoE-6xWXBXwirqNK2QVJX8u4tR80s",
    tags: ["SEO", "Content Writing"],
    is_featured_tab: "Case Study",
    sort_order: 4,
  },
];

export const defaultCaseStudy: CaseStudyRecord = {
  id: 1,
  hero_title: "Dualangka SEO Article.",
  hero_subtitle:
    "Strategizing and executing a content ecosystem for Dualangka to bridge the gap between technical authority and organic search visibility through editorial excellence.",
  hero_image_url:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuB_hSDTt8kkOCjQkJYiuwS3t-waC-G98o1a0K1MTmgYaOrJb6QE7Fy1opiML5JBHduu-szTJUaw6c2nghpHRHHxQ4XHt2RhneX1l7Y3zua-r-eNBd5Nvp1CWSSlL7Lw8JiMR32qICVqujwg3d0Sc_WI2oXT02uandaCf9vO9KdUUvyv2OSEM5LzC7kOSs2ZOedG4Sf3Oxjg3REFsYjMEvXsjVfj0l94QBzda2gH1b3MUVQoZshDhKVjf9IU48dIuvJ5ApUadsGcS5c",
  category: "SEO Content Writing",
  role: "SEO Content Writer",
  client: "Real Project",
  overview_body:
    "Dualangka faced a significant challenge in its digital footprint. While the core product was robust, the lack of original blog content created a content vacuum that hindered organic discovery.\n\nThe primary goal was to establish a content foundation that didn't just exist to fill space, but actively worked as a lead generation engine through strategic SEO visibility.",
  challenge_body:
    "Zero blog presence meant no entry points for informational search queries. The brand needed to transition from being a silent utility to an industry voice while ensuring all content perfectly aligned with brand identity and technical accuracy.",
  objectives: [
    "Create authoritative SEO-optimized articles",
    "Build a sustainable content ecosystem",
    "Expand brand reach via long-tail keywords",
  ],
  role_description:
    "Owned the entire content lifecycle: from the initial spark of an idea through deep keyword research, structuring complex information, drafting, and final SEO refinement.",
  image_mid_left_url:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCHz7QkHuc7-q4d8lMEeFJnl25EoKAozHRH8AvZg359TZOpeEwH-p09NOLSAhBzX7-2qJr97pTT93MoYPAA7ICYiraozKwtsqg_MTttYFiAUVHpLAf1B7m51dWPafuJ2HHhy50npzS05hQzHSCeEyqyxGOnD-hWTC_g4gkucXbVbUhcLtUhyOngk8PGdqUV-CqStJO7xMXX0XQ-ZfsJ8G_3m-elbQQ11SyMTsWQxrLQKwUvgGy_LmkbZGtPQQtPTSFRfosB7Dfd29c",
  image_mid_right_url:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAlhTwl19-JN0TreGPYCax0MrM_o9-hK9CuCinJQ-pg-LQC_oFMO-o08Qtq4qLYlYDdREW9Y8QORpSx2uXKX2Z_eppSSW8O5es7VTxwXjBVkJmbg7PXzgTYXTHlg3f6WOYKF9G7ZB1KQoGFBzFxsDhSGeI7YJQ0tdEx-LGR2ibhQMhqTy6pOJPwxy0F75xHmM-EubcOezolCQqmUjvSds5eqwSfDd6NWIWXbnodGriDV6A_qzas5Qycell9mPyGcxSWYeTMxMWvGCs",
  outcome_quote:
    "The published article helped strengthen the website's content foundation and contributed to improved SEO visibility.",
  reflection_body:
    "Writing for Dualangka was an exercise in balancing algorithmic demands with human utility. It reaffirmed that SEO isn't just about keywords; it's about building trust. By answering the user's questions thoroughly, we satisfied both the search engine and the potential client.",
};
