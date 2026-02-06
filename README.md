# React Portfolio

A modern, responsive portfolio website built with React and Vite. Features a beautiful UI with smooth animations and sections for showcasing projects, skills, and contact information.

## Features

✨ **Modern Design** - Clean and professional UI with gradient effects
🎨 **Smooth Animations** - Fade-in and slide animations on scroll
📱 **Responsive** - Mobile-friendly design that works on all devices
⚡ **Fast Performance** - Built with Vite for instant development and optimized builds
🎯 **Complete Sections**:

- Hero/Landing section
- About section
- Skills showcase with progress bars
- Featured projects grid
- Contact form
- Social media links

## Tech Stack

- **React** 18.2.0
- **Vite** - Fast build tool
- **CSS3** - Modern styling with animations
- **React Icons** - Beautiful icon library

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:

```bash
cd ReactPortfolio
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## Project Structure

```
ReactPortfolio/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── *.css (component styles)
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── public/
├── index.html
├── vite.config.js
└── package.json
```

## Customization

### Update Your Information

1. **Hero Section** - Edit [src/components/Hero.jsx](src/components/Hero.jsx)
2. **About Section** - Edit [src/components/About.jsx](src/components/About.jsx)
3. **Skills** - Edit [src/components/Skills.jsx](src/components/Skills.jsx)
4. **Projects** - Edit [src/components/Projects.jsx](src/components/Projects.jsx)
5. **Contact Info** - Edit [src/components/Contact.jsx](src/components/Contact.jsx)

### Color Scheme

The portfolio uses a purple gradient color scheme:

- Primary: `#4f46e5` (Indigo)
- Secondary: `#7c3aed` (Purple)

To change colors, update the CSS variables in the component CSS files.

## Build

To create a production build:

```bash
npm run build
```

The optimized build will be in the `dist/` folder.

## Preview Build

To preview the production build locally:

```bash
npm run preview
```

## License

This project is free to use and modify for your personal portfolio.

## Support

For questions or issues, feel free to open an issue or reach out!
