export const site = {
  name: 'Burj Studio',
  tagline: 'Focus. Frame. Create new life.',
  phones: [
    { tel: '+919113063817', label: '+91 91130 63817' },
    { tel: '+919964749779', label: '+91 99647 49779' },
  ],
  whatsapp: '919113063817',
  email: 'burjstudio07@gmail.com',
  instagram: { handle: '@burjstudio', url: 'https://www.instagram.com/burjstudio' },
  developer: { name: 'Liznat Labs', url: 'https://liznatlabs.com' },
};

export const nav = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/rates', label: 'Rates' },
];

export const whatsappLink = (text = "Hi Burj Studio, I'd like to discuss a project.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const process = [
  { title: 'Discovery', text: 'Understanding the client, business, audience and objectives.' },
  { title: 'Strategy', text: 'Developing creative concepts and production strategies.' },
  { title: 'Pre-production', text: 'Scripting, storyboarding, planning, casting and scheduling.' },
  { title: 'Production', text: 'Professional shoots, direction, photography and cinematography.' },
  { title: 'Post-production', text: 'Editing, colour grading, VFX, animation and sound design.' },
  { title: 'Marketing', text: 'Advertising, social media publishing and promotional campaigns.' },
  { title: 'Growth & analytics', text: 'Performance tracking, reporting and continuous improvement.' },
];

export const reasons = [
  { text: 'Complete end-to-end creative solutions', image: '/assets/fmt-reels.jpg', position: '50% 40%' },
  { text: 'Professional production team', image: '/assets/fmt-corporate.jpg', position: '30% 30%' },
  { text: 'Creative & strategic approach', image: '/assets/svc-03.jpg', position: '45% 50%' },
  { text: 'Cinematic visual storytelling', image: '/assets/dream.jpg', position: '42% 30%' },
  { text: 'Modern production technology', image: '/assets/fmt-commercials.jpg', position: '40% 45%' },
  { text: 'Digital-first marketing strategies', image: '/assets/svc-02.jpg', position: '55% 50%' },
  { text: 'Dedicated project management', image: '/assets/svc-01.jpg', position: '40% 50%' },
  { text: 'Customised business solutions', image: '/assets/fmt-lyrical.jpg', position: '50% 55%' },
];

export const formats = [
  { title: 'Commercials & TVC', text: 'Broadcast-grade ad films, concept to master.', image: '/assets/fmt-commercials.jpg', alt: 'A cinema camera operator on a lit set', position: '50% 45%' },
  { title: 'Corporate films', text: 'Brand, culture and product stories.', image: '/assets/fmt-corporate.jpg', alt: 'A film crew interviewing executives', position: '50% 30%' },
  { title: 'Reels & social', text: 'Short-form content built for the feed.', image: '/assets/fmt-reels.jpg', alt: 'A crew shooting in a studio with an orange backdrop', position: '50% 40%' },
  { title: 'Documentaries', text: 'Real people, real stories, told with care.', image: '/assets/dream.jpg', alt: 'A figure in an empty cinema facing the screen', position: '50% 30%' },
  { title: 'Lyrical videos', text: 'Song-based storytelling in sync with the music.', image: '/assets/fmt-lyrical.jpg', alt: 'A warm-lit sound studio', position: '50% 55%' },
  { title: 'Motion posters', text: 'Promotional visuals that move.', image: '/assets/phoenix.jpg', alt: 'A phoenix made of golden particles', position: '50% 50%' },
];

export const rates = [
  { kicker: 'Admit one', title: 'Instagram Reels', detail: 'Pack of 5 videos', from: '₹35,000', to: '₹45,000' },
  { kicker: 'Admit one', title: 'Long format', detail: '1 to 2 minute film', from: '₹85,000', to: '₹1,00,000' },
  { kicker: 'Premiere', title: 'Commercial TVC ads', detail: 'Broadcast-grade ad film', from: '₹3,00,000', to: '₹10,00,000', feature: true },
];
