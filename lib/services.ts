export type ServiceGroup = { title?: string; items: string[] };
export type Service = {
  id: number;
  short: string;
  name: string;
  description: string;
  groups: ServiceGroup[];
  note?: { lead: string; text: string };
  partner?: { text: string; name: string; url: string };
  image?: string;
};

export const services: Service[] = [
  {
    "id": 1,
    "image": "/assets/svc-01.jpg",
    "short": "Digital marketing",
    "name": "Digital marketing",
    "description": "Complete digital marketing solutions to build your brand presence and generate business opportunities.",
    "groups": [
      {
        "items": [
          "Digital Marketing Strategy",
          "Business Growth Strategies",
          "Online Brand Promotion",
          "Lead Generation Campaigns",
          "Performance Marketing",
          "Google Ads Management",
          "Meta Ads (Facebook & Instagram)",
          "YouTube Advertising",
          "Search Engine Marketing (SEM)",
          "Search Engine Optimisation (SEO)",
          "Website Traffic Campaigns",
          "Audience Targeting & Retargeting",
          "Marketing Analytics & Reporting",
          "Campaign Planning & Execution"
        ]
      }
    ]
  },
  {
    "id": 2,
    "image": "/assets/svc-02.jpg",
    "short": "Social media",
    "name": "Social media management",
    "description": "Complete social media handling for businesses, brands, celebrities and entrepreneurs.",
    "groups": [
      {
        "items": [
          "Instagram Management",
          "Facebook Management",
          "YouTube Channel Management",
          "LinkedIn Management",
          "Social Media Strategy",
          "Monthly Content Calendars",
          "Creative Post Designing",
          "Reels & Short-Form Videos",
          "Story Creation & Management",
          "Caption & Hashtag Research",
          "Page Growth Strategies",
          "Community Management",
          "Influencer Collaborations",
          "Social Media Advertising",
          "Monthly Performance Reports"
        ]
      }
    ]
  },
  {
    "id": 3,
    "image": "/assets/svc-03.jpg",
    "short": "Video production",
    "name": "Video production",
    "description": "Professional video production services from concept development to final delivery.",
    "groups": [
      {
        "items": [
          "Corporate Videos",
          "Company Profile Videos",
          "Brand Introduction Films",
          "Promotional Videos",
          "Product Advertisement Videos",
          "Business Promotional Films",
          "Industrial Videos",
          "Real Estate Promotional Videos",
          "Construction & Architecture Films",
          "Testimonial Videos",
          "Interview Videos",
          "Event Highlight Films",
          "Explainer Videos",
          "Training & Educational Videos",
          "Recruitment Videos"
        ]
      }
    ]
  },
  {
    "id": 4,
    "image": "/assets/fmt-commercials.jpg",
    "short": "TVC & commercials",
    "name": "TVC & commercial advertising",
    "description": "Creative television commercials and advertising films that make brands memorable.",
    "groups": [
      {
        "items": [
          "Television Commercials (TVC)",
          "Digital Commercials",
          "Brand Advertisement Films",
          "Product Advertisement Films",
          "Corporate TVCs",
          "Lifestyle Commercials",
          "Celebrity Advertisement Campaigns",
          "Influencer Advertisement Films",
          "Story-Based Commercials",
          "Campaign Concept Development",
          "Advertising Scriptwriting",
          "Casting & Talent Management",
          "Direction & Cinematography",
          "Complete Ad Film Production"
        ]
      }
    ]
  },
  {
    "id": 5,
    "image": "/assets/fmt-reels.jpg",
    "short": "Ad films & campaigns",
    "name": "Ad films & brand campaigns",
    "description": "We transform brand ideas into powerful visual campaigns.",
    "groups": [
      {
        "items": [
          "Creative Concept Development",
          "Advertising Campaign Planning",
          "Creative Scriptwriting",
          "Storyboarding",
          "Brand Storytelling",
          "Product Launch Campaigns",
          "Lifestyle Campaigns",
          "Fashion Campaigns",
          "Real Estate Campaigns",
          "Social Media Ad Films",
          "Promotional Campaigns",
          "Campaign Video Production"
        ]
      }
    ]
  },
  {
    "id": 6,
    "image": "/assets/svc-06.jpg",
    "short": "Weddings",
    "name": "Wedding photography & cinematography",
    "description": "Complete wedding shoot solutions capturing every beautiful moment.",
    "groups": [
      {
        "title": "Pre-wedding",
        "items": [
          "Pre-Wedding Cinematic Films",
          "Couple Photoshoots",
          "Save The Date Videos",
          "Concept-Based Couple Shoots",
          "Outdoor & Destination Shoots"
        ]
      },
      {
        "title": "Wedding photography",
        "items": [
          "Candid Photography",
          "Traditional Photography",
          "Cinematic Videography",
          "Wedding Highlight Films",
          "Full Wedding Documentary",
          "Bride & Groom Portraits",
          "Family Photography"
        ]
      },
      {
        "title": "Wedding events",
        "items": [
          "Engagement Ceremonies",
          "Haldi Ceremonies",
          "Mehendi Functions",
          "Sangeet Events",
          "Reception Coverage",
          "Wedding Day Coverage",
          "Destination Weddings"
        ]
      },
      {
        "title": "Post-wedding",
        "items": [
          "Wedding Teaser Films",
          "Wedding Trailer Films",
          "Wedding Highlight Films",
          "Full-Length Wedding Films",
          "Premium Wedding Albums",
          "Cinematic Wedding Reels",
          "Social Media Wedding Edits"
        ]
      }
    ],
    "note": {
      "lead": "Complete end-to-end wedding management.",
      "text": "From planning and creative concepts to photography, cinematography, editing, albums and final delivery."
    }
  },
  {
    "id": 7,
    "image": "/assets/dream.jpg",
    "short": "Film & entertainment",
    "name": "Film & entertainment production",
    "description": "Creative storytelling for the entertainment industry.",
    "groups": [
      {
        "items": [
          "Short Film Production",
          "Feature Film Production",
          "Independent Film Production",
          "Music Video Production",
          "Documentary Films",
          "Web Series Production",
          "Artist Portfolio Films",
          "Casting & Audition Videos",
          "Actor Introduction Videos",
          "Behind-The-Scenes Films",
          "Film Direction",
          "Script & Story Development",
          "Production Management"
        ]
      }
    ]
  },
  {
    "id": 8,
    "image": "/assets/svc-08.jpg",
    "short": "Photography",
    "name": "Photography services",
    "description": "Professional photography for businesses, brands and individuals.",
    "groups": [
      {
        "items": [
          "Product Photography",
          "Corporate Photography",
          "Fashion Photography",
          "Model Portfolio Photography",
          "Food Photography",
          "Jewellery Photography",
          "Architecture Photography",
          "Interior & Exterior Photography",
          "Real Estate Photography",
          "Industrial Photography",
          "Lifestyle Photography",
          "Event Photography",
          "Personal Branding Photography"
        ]
      }
    ]
  },
  {
    "id": 9,
    "image": "/assets/fmt-lyrical.jpg",
    "short": "Post-production",
    "name": "Post-production & creative editing",
    "description": "Professional post-production to bring every visual project to life.",
    "groups": [
      {
        "items": [
          "Professional Video Editing",
          "Cinematic Editing",
          "Colour Grading",
          "Colour Correction",
          "Visual Effects (VFX)",
          "2D Animation",
          "3D Animation",
          "Motion Graphics",
          "Logo Animation",
          "Intro & Outro Creation",
          "Green Screen Editing",
          "Sound Design",
          "Audio Mixing & Mastering",
          "Voice-Over Recording",
          "Subtitles & Typography",
          "Reels & Shorts Editing"
        ]
      }
    ]
  },
  {
    "id": 10,
    "image": "/assets/svc-10.jpg",
    "short": "Branding & design",
    "name": "Branding & graphic design",
    "description": "Building unique and memorable brand identities.",
    "groups": [
      {
        "items": [
          "Logo Design",
          "Brand Identity Development",
          "Brand Guidelines",
          "Business Profile Design",
          "Company Presentation",
          "Brochure Design",
          "Catalogue Design",
          "Social Media Creatives",
          "Advertising Posters",
          "Billboard & Hoarding Designs",
          "Standee & Exhibition Designs",
          "Packaging Design",
          "Visiting Card Design",
          "Marketing Collateral"
        ]
      }
    ]
  },
  {
    "id": 11,
    "image": "/assets/svc-11.jpg",
    "short": "Websites & SaaS",
    "name": "Website, SaaS design & development",
    "description": "Creating professional digital experiences for businesses.",
    "groups": [
      {
        "items": [
          "Business Website Development",
          "Corporate Websites",
          "Portfolio Websites",
          "Landing Page Development",
          "E-Commerce Websites",
          "SaaS Product Design & Development",
          "Website UI/UX Design",
          "Website Maintenance",
          "Website Content Creation",
          "Domain & Hosting Assistance",
          "Lead Generation Landing Pages",
          "SEO-Friendly Website Development"
        ]
      }
    ],
    "partner": {
      "text": "Development work is done by our technology partner",
      "name": "Liznat Labs",
      "url": "https://liznatlabs.com"
    }
  },
  {
    "id": 12,
    "image": "/assets/founder-1.jpg",
    "short": "Personal branding",
    "name": "Influencer & personal branding",
    "description": "Helping individuals and business leaders establish a strong digital identity.",
    "groups": [
      {
        "items": [
          "Founder Personal Branding",
          "CEO Branding",
          "Entrepreneur Branding",
          "Influencer Marketing",
          "Celebrity Portfolio Shoots",
          "Professional Profile Films",
          "Personal Introduction Videos",
          "Thought Leadership Content",
          "Podcast Production",
          "Interview Series",
          "Personal Social Media Management",
          "Brand Collaboration Campaigns"
        ]
      }
    ]
  },
  {
    "id": 13,
    "image": "/assets/fmt-corporate.jpg",
    "short": "Events & live",
    "name": "Event & live production",
    "description": "Complete visual coverage and production for special occasions and corporate events.",
    "groups": [
      {
        "items": [
          "Corporate Event Coverage",
          "Product Launch Events",
          "Business Conferences",
          "Award Ceremonies",
          "Fashion Shows",
          "College Events",
          "Concerts & Live Shows",
          "Exhibition Coverage",
          "Promotional Event Films",
          "Multi-Camera Live Production",
          "Event Photography",
          "Event Highlight Videos"
        ]
      }
    ]
  },
  {
    "id": 14,
    "image": "/assets/phoenix.jpg",
    "short": "AI production",
    "name": "AI & next-generation creative production",
    "description": "Modern creative solutions using AI-powered production workflows.",
    "groups": [
      {
        "items": [
          "AI Commercial Videos",
          "AI Product Advertisements",
          "AI Explainer Videos",
          "AI Avatar Videos",
          "AI Voiceovers",
          "AI Image Generation",
          "AI Video Generation",
          "3D Product Visualisation",
          "CGI Advertisement Films",
          "AI-Powered Motion Graphics",
          "Creative Visual Effects",
          "AI-Assisted Content Production"
        ]
      }
    ]
  }
];
