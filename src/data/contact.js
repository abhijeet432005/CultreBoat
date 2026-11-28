// ALL contact-page content. Edit freely.
export const contact = {
  availability: "Taking new projects",
  title: "Tell us about your project and find out how we can help your business grow",
  badge: "Say hello • Start a project • ",
  email: "hello@cultreboat.in",
  phone: "+91 98765 43210",
  officeLabel: "Our office",
  office: "Delhi, India",
  timezone: "Asia/Kolkata",
  timeLabel: "local time",

  form: {
    heading: "Start a project",
    servicesLabel: "What do you need?",
    services: ["Brand strategy", "Visual identity", "Social media", "Content & campaigns", "Website & digital", "Not sure yet"],
    budgetLabel: "Budget",
    budgets: ["Under ₹1L", "₹1L – ₹3L", "₹3L – ₹10L", "₹10L+"],
    submit: "Send message",
    sending: "Sending…",
    success: "Thanks! We'll get back to you within one working day.",
    error: "Something went wrong. Please check the fields and try again.",
  },
  fields: [
    { name: "name", label: "Your name", type: "text", required: true },
    { name: "email", label: "Email ID", type: "email", required: true },
    { name: "phone", label: "Contact number", type: "tel" },
    { name: "message", label: "Tell us about your project", type: "textarea", required: true },
  ],

  nextLabel: "What happens next",
  steps: [
    { title: "We reply", text: "Within one working day, a real person reads your message and writes back." },
    { title: "We talk", text: "A short call to understand your brand, goals and timeline. No pitch deck." },
    { title: "We propose", text: "A clear scope, timeline and quote. You decide if we're the right fit." },
  ],

  faqLabel: "Good to know",
  faqs: [
    { q: "What kind of brands do you work with?", a: "From young startups to established businesses. If you care about a clear story and consistent branding, we're a good match." },
    { q: "How long does a project take?", a: "A brand identity usually takes 4 to 6 weeks. Ongoing social and content work runs monthly. We'll give you a clear timeline in the proposal." },
    { q: "Do you work with clients outside Delhi?", a: "Yes. We work with brands across India and abroad, with calls and shared boards keeping everything close." },
    { q: "Can I hire you for just one thing?", a: "Absolutely. Strategy only, a single campaign or a monthly content plan are all fine." },
  ],

  marquee: ["Say hello", "Start a project", "Let's talk"],
  socials: [
    { label: "Facebook", short: "f", href: "https://facebook.com/" },
    { label: "Instagram", short: "ig", href: "https://instagram.com/" },
    { label: "LinkedIn", short: "in", href: "https://linkedin.com/" },
  ],
};