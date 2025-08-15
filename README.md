# Next.js Portfolio Website

A modern, responsive portfolio website built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🚀 **Next.js 14** with App Router
- ⚡ **TypeScript** for type safety
- 🎨 **Tailwind CSS** for styling
- 📱 **Responsive Design** for all devices
- 🖼️ **Optimized Images** with Next.js Image component
- 🔗 **Smooth Scrolling** navigation
- 📧 **Contact Form** ready for integration
- 🎯 **SEO Optimized** with metadata

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
portfolio/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Projects.tsx
│   └── Contact.tsx
├── public/
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## Customization

### Personal Information

1. Update personal details in `components/Hero.tsx`
2. Modify about section in `components/About.tsx`
3. Update contact information in `components/Contact.tsx`

### Projects

Add your projects to the `projectList` array in `components/Projects.tsx`:

```typescript
const projectList = [
  {
    title: 'Your Project Name',
    description: 'Project description',
    link: 'https://github.com/your-username/your-project',
  },
  // Add more projects...
]
```

### Styling

- Colors can be customized in `tailwind.config.js`
- Global styles are in `app/globals.css`
- Component-specific styles use Tailwind CSS classes

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy with zero configuration

### Other Platforms

This Next.js app can be deployed to any platform that supports Node.js:
- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Railway

## Contact

For questions or suggestions, please reach out to:
- Email: john.doe@example.com
- GitHub: [your-username](https://github.com/your-username)
- LinkedIn: [your-profile](https://linkedin.com/in/your-profile)

## License

This project is open source and available under the [MIT License](LICENSE).
