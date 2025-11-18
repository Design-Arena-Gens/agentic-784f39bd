export type OutreachDifficulty = "Easy" | "Moderate" | "Advanced";

export type LinkOpportunity = {
  id: string;
  name: string;
  url: string;
  domainAuthority: number;
  category:
    | "Foundational Directory"
    | "Niche Directory"
    | "Thought Leadership"
    | "Community"
    | "Press & PR"
    | "Academic";
  geoFocus: "Global" | "MENA" | "US" | "EU" | "Asia";
  anchorStrategy: string;
  pitchAngle: string;
  submissionTips: string;
  estimatedCost: "Free" | "Freemium" | "Paid";
  outreachDifficulty: OutreachDifficulty;
};

export const opportunities: LinkOpportunity[] = [
  {
    id: "crunchbase",
    name: "Crunchbase",
    url: "https://www.crunchbase.com/",
    domainAuthority: 91,
    category: "Press & PR",
    geoFocus: "Global",
    anchorStrategy: "Brand name anchors that highlight product differentiators.",
    pitchAngle:
      "Highlight IslamBuddy's AI-driven study plans and community impact for Muslim learners.",
    submissionTips:
      "Build a complete company profile with logo, funding information (if any), team, and product screenshots.",
    estimatedCost: "Freemium",
    outreachDifficulty: "Moderate",
  },
  {
    id: "producthunt",
    name: "Product Hunt",
    url: "https://www.producthunt.com/post/submit",
    domainAuthority: 90,
    category: "Press & PR",
    geoFocus: "Global",
    anchorStrategy:
      "Use contextual anchors inside launch post (e.g., 'Islamic learning assistant').",
    pitchAngle:
      "Position IslamBuddy as a productivity copilot for Muslims managing their studies.",
    submissionTips:
      "Secure a hunter with strong following; prepare launch assets like video and testimonials.",
    estimatedCost: "Free",
    outreachDifficulty: "Advanced",
  },
  {
    id: "betalist",
    name: "BetaList",
    url: "https://betalist.com/submit",
    domainAuthority: 74,
    category: "Press & PR",
    geoFocus: "Global",
    anchorStrategy: "Homepage URL with descriptive anchor inside product blurb.",
    pitchAngle:
      "Emphasize early access to personalized Quranic study workflows and reminders.",
    submissionTips:
      "Short, benefit-led copy and clear differentiator vs existing Islamic study apps.",
    estimatedCost: "Freemium",
    outreachDifficulty: "Moderate",
  },
  {
    id: "minds",
    name: "Minds",
    url: "https://www.minds.com/",
    domainAuthority: 78,
    category: "Community",
    geoFocus: "Global",
    anchorStrategy: "Branded anchor inside long-form post linking to resource hub.",
    pitchAngle: "Share educational insight on blending AI with faith-based learning.",
    submissionTips:
      "Repurpose blog posts; schedule them for Ramadan and other high-engagement periods.",
    estimatedCost: "Free",
    outreachDifficulty: "Easy",
  },
  {
    id: "medium",
    name: "Medium Publications",
    url: "https://medium.com/",
    domainAuthority: 96,
    category: "Thought Leadership",
    geoFocus: "Global",
    anchorStrategy:
      "Contextual anchor to landing page within in-depth article on Islamic ed-tech trends.",
    pitchAngle:
      "Position IslamBuddy as a case study for how AI supports personalized faith learning.",
    submissionTips:
      "Target publications like 'The Startup' or 'Towards Data Science' with data-backed narratives.",
    estimatedCost: "Freemium",
    outreachDifficulty: "Moderate",
  },
  {
    id: "hackernoon",
    name: "HackerNoon",
    url: "https://hackernoon.com/",
    domainAuthority: 91,
    category: "Thought Leadership",
    geoFocus: "Global",
    anchorStrategy:
      "Use keyword-rich anchor such as 'AI Islamic study assistant' in author bio.",
    pitchAngle:
      "Discuss engineering challenges behind IslamBuddy's personalized lesson scheduling.",
    submissionTips:
      "Apply as contributing writer; include credentials and previous engineering content.",
    estimatedCost: "Freemium",
    outreachDifficulty: "Moderate",
  },
  {
    id: "musliminc",
    name: "MuslimInc Business Directory",
    url: "https://musliminc.com/business-directory/",
    domainAuthority: 53,
    category: "Niche Directory",
    geoFocus: "Global",
    anchorStrategy: "Exact-match anchor targeting 'Islamic learning platform'.",
    pitchAngle:
      "Share how IslamBuddy serves global Muslim professionals seeking structured learning.",
    submissionTips:
      "Complete all fields, upload logo, and add social proof like Trustpilot reviews.",
    estimatedCost: "Paid",
    outreachDifficulty: "Easy",
  },
  {
    id: "halalfocus",
    name: "Halal Focus",
    url: "https://halalfocus.net/",
    domainAuthority: 64,
    category: "Press & PR",
    geoFocus: "Global",
    anchorStrategy:
      "Contextual anchor within contributed article about digital Islamic education.",
    pitchAngle:
      "Highlight IslamBuddy's compliance with scholarly oversight and curated content.",
    submissionTips:
      "Pitch editor with outline and emphasize community benefit; include bios of advisors.",
    estimatedCost: "Free",
    outreachDifficulty: "Moderate",
  },
  {
    id: "fastcompany",
    name: "Fast Company Middle East",
    url: "https://fastcompanyme.com/",
    domainAuthority: 88,
    category: "Press & PR",
    geoFocus: "MENA",
    anchorStrategy:
      "Brand anchor inside founder interview or innovation feature.",
    pitchAngle:
      "Position IslamBuddy as regional innovation solving educational gaps for Muslim youth.",
    submissionTips:
      "Leverage press kit with metrics (users, retention); pitch via editorial contact form.",
    estimatedCost: "Free",
    outreachDifficulty: "Advanced",
  },
  {
    id: "unesco",
    name: "UNESCO Open Educational Resources",
    url: "https://www.oercommons.org/paras/search?f.provider=UNESCO",
    domainAuthority: 92,
    category: "Academic",
    geoFocus: "Global",
    anchorStrategy:
      "Cite IslamBuddy as supplementary resource within submitted educational module.",
    pitchAngle:
      "Frame IslamBuddy as inclusive tool bridging traditional scholarship and digital delivery.",
    submissionTips:
      "Submit lesson plan or open resource referencing IslamBuddy, ensuring non-commercial tone.",
    estimatedCost: "Free",
    outreachDifficulty: "Advanced",
  },
  {
    id: "growthhackers",
    name: "GrowthHackers Community",
    url: "https://growthhackers.com/",
    domainAuthority: 83,
    category: "Community",
    geoFocus: "Global",
    anchorStrategy:
      "Contextual link within case study post about acquisition strategies.",
    pitchAngle:
      "Share retention metrics and growth loops around community-driven learning.",
    submissionTips:
      "Engage with existing threads before posting; focus on actionable insights.",
    estimatedCost: "Free",
    outreachDifficulty: "Moderate",
  },
  {
    id: "linkedin",
    name: "LinkedIn Articles",
    url: "https://www.linkedin.com/pulse/",
    domainAuthority: 100,
    category: "Thought Leadership",
    geoFocus: "Global",
    anchorStrategy:
      "Use branded anchors inside LinkedIn newsletter or featured article.",
    pitchAngle:
      "Discuss professional development for Muslim knowledge workers and link to IslamBuddy.",
    submissionTips:
      "Cross-promote via relevant LinkedIn groups; schedule posts around Jumu'ah.",
    estimatedCost: "Free",
    outreachDifficulty: "Easy",
  },
  {
    id: "google-business",
    name: "Google Business Profile",
    url: "https://www.google.com/business/",
    domainAuthority: 100,
    category: "Foundational Directory",
    geoFocus: "Global",
    anchorStrategy: "Use brand anchors in profile website and post updates linking back.",
    pitchAngle:
      "Communicate local availability of digital coaching sessions or webinars.",
    submissionTips:
      "Verify business, upload high-quality images, schedule weekly Q&A posts.",
    estimatedCost: "Free",
    outreachDifficulty: "Easy",
  },
  {
    id: "notion-templates",
    name: "Notion Template Gallery",
    url: "https://www.notion.so/templates",
    domainAuthority: 89,
    category: "Thought Leadership",
    geoFocus: "Global",
    anchorStrategy:
      "Link within template description guiding users to IslamBuddy's onboarding.",
    pitchAngle:
      "Offer complementary habit-tracking template for Quran memorization workflows.",
    submissionTips:
      "Create polished template preview; integrate IslamBuddy-specific prompts.",
    estimatedCost: "Free",
    outreachDifficulty: "Moderate",
  },
];
