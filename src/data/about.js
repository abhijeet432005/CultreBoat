// ALL about-page content lives here. Edit text, images, links and stats freely.
export const brand = { name: "Cultreboat", logoIcons: ["src/app/logo.png", "src/app/logo2.png", "src/app/logo3.png"] };

export const nav = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const hero = {
  label: "Who we are",
  title: "Everybody loves a good story and we love to build them.",
};

export const studio = {
  label: "Our studio",
  statement:
    "We're a creative studio that specializes in brand strategy and digital creation, who enjoy a close working relationship with each of our clients and engaging in meaningful digital experiences.",
};

export const gallery = {
  label: "Behind the scenes",
  // col: 1 = left column, 2 = right column (top to bottom in array order)
  // ratio: width / height of your photo
  images: [
    { col: 1, src: "/images/about/studio.jpg", alt: "Setting up a dining room shoot", ratio: 1.5 },
    { col: 1, src: "/images/about/styling.jpg", alt: "Styling the model", ratio: 0.7 },
    { col: 2, src: "/images/about/light.jpg", alt: "Adjusting a studio light", ratio: 0.83 },
    // { col: 2, src: "/images/about/crew.jpg",    alt: "The crew between takes",         ratio: 1.3 },
  ],
};

export const people = {
  label: "Our people",
  roles: ["Marketers", "Copywriters", "Thinkers", "Social media enthusiasts", "Visual designers"],
  statement:
    "We're marketers, copywriters, thinkers, social media enthusiasts, visual designers and most importantly, communicators.",
  stats: [
    { value: 10, suffix: "+", label: "Years" },
    { value: 50, suffix: "+", label: "Brands served" },
  ],
};

export const process = {
  label: "How we work",
  steps: [
    { title: "Decode the brand", text: "Brand positioning and strategy that defines who the brand is and who it speaks to." },
    { title: "Shape the identity", text: "Brand identity, visual vocabulary and tone of voice that carry the story consistently." },
    { title: "Create across media", text: "Print and digital design, campaigns and collaterals built from one brand system." },
    { title: "Amplify and grow", text: "Content creation and management, influencer collaboration and creative consultancy to build retention." },
  ],
};

export const socials = [
  { label: "Facebook", href: "https://facebook.com/" },
  { label: "Instagram", href: "https://instagram.com/" },
  { label: "LinkedIn", href: "https://linkedin.com/" },
];

// Images used by the cursor image-trail in the hero
export const trail = ["/images/about/studio.jpg", "/images/about/light.jpg", "/images/about/styling.jpg"];

export const marquee = ["Brand strategy", "Digital creation", "Social media", "Visual identity", "Content", "Campaigns"];
export const cta = { note: "Have a project in mind?", text: "Let's build your story", href: "/contact" };



