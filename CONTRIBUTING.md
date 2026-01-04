# Contributing to A Cup Story Website

Thank you for your interest in contributing to the A Cup Story website! This guide will help you understand how to make changes and contribute effectively.

## Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm or yarn package manager
- Basic knowledge of React, Next.js, and TypeScript

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd a-cup-story-cafe

# Install dependencies
npm install

# Start development server
npm run dev
```

## Development Workflow

### Running the Project
```bash
# Development mode (with hot reload)
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Project Structure
```
a-cup-story/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Main page
│   └── globals.css        # Global styles and animations
├── components/            # React components
│   ├── Navbar.tsx         # Navigation component
│   ├── Hero.tsx           # Hero section
│   ├── About.tsx          # About section
│   ├── Hours.tsx          # Opening hours
│   ├── Gallery.tsx        # Gallery section
│   ├── Location.tsx       # Location with map
│   ├── Contact.tsx        # Contact section
│   ├── Footer.tsx         # Footer component
│   └── Button.tsx         # Reusable button
├── lib/                   # Utilities and constants
│   └── constants.ts       # Business data
└── public/                # Static assets
    └── images/            # Image files
```

## Making Changes

### Updating Business Information
All business data is centralized in `/lib/constants.ts`. To update:
- Business name, address, hours
- Contact information
- Social media links
- Gallery items

### Adding New Sections
1. Create a new component in `/components/`
2. Import and add to `/app/page.tsx`
3. Update navigation in `/lib/constants.ts`
4. Follow existing component patterns

### Styling Guidelines
- Use Tailwind CSS utility classes for styling
- Custom animations in `globals.css`
- Follow the established color palette:
  - Primary: `#6F4E37` (Coffee Brown)
  - Secondary: `#D2691E` (Warm Orange)
  - Background: `#FDFAF5` (Off-White)
  - Accent: `#F5DEB3` (Cream)

### Component Guidelines
- Use TypeScript for all components
- Add `"use client"` directive for client-side features
- Use React hooks (useState, useEffect, useRef) appropriately
- Implement IntersectionObserver for scroll animations
- Ensure components are responsive (mobile-first)
- Add proper ARIA labels for accessibility

### Animation Guidelines
- Use CSS animations defined in `globals.css`
- Common animations: `animate-fade-in`, `animate-slide-in-left`, `animate-slide-in-right`, `animate-scale-in`
- Add animation delays with utility classes: `animate-delay-100`, `animate-delay-200`, etc.
- Trigger animations on scroll using IntersectionObserver

## Code Style

### TypeScript
- Use explicit types where possible
- Define interfaces for props
- Avoid `any` type

### React
- Functional components with hooks
- Use `React.FC` for component types
- Destructure props for clarity

### Naming Conventions
- Components: PascalCase (e.g., `Hero.tsx`, `ContactForm.tsx`)
- Files: PascalCase for components, camelCase for utilities
- CSS classes: Tailwind utilities or kebab-case for custom classes

### Example Component
```typescript
"use client";

import React, { useEffect, useRef, useState } from "react";
import { BUSINESS_INFO } from "@/lib/constants";

interface MyComponentProps {
  title: string;
  description?: string;
}

const MyComponent: React.FC<MyComponentProps> = ({ title, description }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`section-padding ${isVisible ? "animate-fade-in" : "opacity-0"}`}
    >
      <h2 className="text-4xl font-bold text-[#6F4E37]">{title}</h2>
      {description && <p className="text-[#2C1810]">{description}</p>}
    </section>
  );
};

export default MyComponent;
```

## Testing

Before submitting changes:
1. Test on multiple screen sizes (mobile, tablet, desktop)
2. Check browser compatibility
3. Verify all links and navigation work
4. Ensure no console errors
5. Run production build: `npm run build`

## SEO Considerations

When making changes:
- Update meta tags in `app/layout.tsx` if content changes significantly
- Maintain semantic HTML structure
- Keep structured data (JSON-LD) updated
- Ensure images have proper alt text
- Maintain heading hierarchy (h1, h2, h3...)

## Accessibility

- Use semantic HTML elements
- Add ARIA labels where needed
- Ensure keyboard navigation works
- Maintain color contrast ratios
- Test with screen readers

## Performance

- Optimize images before adding
- Use Next.js Image component for images
- Minimize client-side JavaScript
- Test with Lighthouse
- Keep bundle size small

## Pull Request Process

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Update documentation if needed
5. Submit pull request with clear description
6. Respond to review feedback

## Questions?

If you have questions or need help:
- Check the README.md for general information
- Review existing components for patterns
- Contact: hello@acupstory.cafe

---

Thank you for contributing to A Cup Story! ☕❤️
