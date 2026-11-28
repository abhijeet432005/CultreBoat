# Cultreboat Website Redesign

## Assignment Overview

This project is a redesign of two pages from Cultreboat's original website:

- **About page** — `/about`
- **Contact page** — `/contact`

The redesign preserves the company's brand-oriented creative content while providing a more modern, responsive, and visually engaging interface. The home route automatically redirects to the redesigned About page.

## Live Pages

| Page | Route | Description |
| --- | --- | --- |
| About | `/about` | Brand story, studio, gallery, team, process, and call to action |
| Contact | `/contact` | Project enquiry form, contact details, process, FAQ, and social links |

## Tech Stack

- **Next.js 15** — App Router
- **React 19** — Component-based UI
- **GSAP** — Interface and scroll animations
- **Three.js** — Visual effects
- **Lenis** — Smooth scrolling
- **CSS** — Custom responsive styling

## Getting Started

### Prerequisites

- Node.js 18.18 or later
- npm

### Installation

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The home page redirects to:

- [http://localhost:3000/about](http://localhost:3000/about)
- [http://localhost:3000/contact](http://localhost:3000/contact)

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```text
cultreboat/
├── public/
│   ├── images/about/       # About page photography and SVG assets
│   ├── logo2.png
│   └── logo3.png
├── src/
│   ├── app/
│   │   ├── about/          # Redesigned About route
│   │   ├── contact/        # Redesigned Contact route
│   │   ├── api/contact/    # Contact form API route
│   │   ├── globals.css     # Global and page styles
│   │   ├── layout.js
│   │   └── page.js         # Redirects to /about
│   ├── components/         # Page sections and shared UI components
│   ├── data/
│   │   ├── about.js        # About page content
│   │   └── contact.js      # Contact page content
│   └── lib/                # GSAP utilities
├── next.config.mjs
└── package.json
```

## Customization

### About Page

Update copy, navigation, gallery data, team details, statistics, social links, and calls to action in:

```text
src/data/about.js
```

Add or replace images in:

```text
public/images/about/
```

Then update the corresponding image paths in `src/data/about.js`.

### Contact Page

Update contact information, form fields, services, budget options, process steps, FAQs, and social links in:

```text
src/data/contact.js
```

### Contact Form Delivery

The form submits to:

```text
src/app/api/contact/route.js
```

The current route validates enquiries and logs successful submissions on the server. To receive real email or CRM submissions, connect the route to a service such as Resend, Nodemailer, or Google Sheets.

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create an optimized production build |
| `npm start` | Run the production server |

## Responsive and Accessibility Considerations

- Layout adapts across desktop, tablet, and mobile screen sizes
- Navigation and page CTAs link to real application routes
- Form fields include labels and required-field validation
- Interactive controls include keyboard-accessible HTML elements
- Meaningful images use descriptive alternative text
- Animation and visual effects are accompanied by normal page content

## Assignment Deliverables

- Two redesigned pages using one consistent Cultreboat visual direction
- Responsive implementation for multiple screen sizes
- Editable content structure with centralized data files
- Working navigation and contact form flow
- Production-ready Next.js setup
