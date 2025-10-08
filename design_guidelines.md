# Personal Portfolio Design Guidelines

## Design Approach
**Reference-Based Approach**: Exact replication of the provided screenshot aesthetic with modern portfolio enhancements. This design draws from contemporary portfolio trends featuring bold split-screen layouts, neon accents, and professional minimalism.

## Core Design Principles
1. **Split-Screen Impact**: Contrasting visual zones creating memorable first impression
2. **Professional Minimalism**: Clean layouts emphasizing content over decoration
3. **Atmospheric Depth**: Dark workspace imagery paired with crisp white typography
4. **Scroll-Driven Narrative**: Smooth progression through professional story

---

## Color Palette

### Light Mode (Primary)
- **Background Primary**: Pure White (0 0% 100%)
- **Background Secondary**: Light Gray (210 20% 98%)
- **Text Primary**: Deep Charcoal (220 20% 20%)
- **Text Secondary**: Medium Gray (220 10% 50%)
- **Neon Accent**: Electric Cyan/Blue (190 85% 60%) - for neon text effects
- **Shadows**: Soft Black with transparency (0 0% 0% / 0.15)

### Dark Mode (Secondary Zones)
- **Background**: Rich Navy/Black (220 25% 10%)
- **Atmospheric Overlay**: Gradient from transparent to dark (220 20% 5%)

---

## Typography

### Font Families
- **Display/Headline**: Handwritten or script-style font (e.g., "Pacifico", "Satisfy", "Dancing Script") for "Create. Think. Innovate."
- **Body/Professional**: Modern sans-serif (e.g., "Inter", "DM Sans", "Poppins") for all other text
- **Neon Text**: Bold sans-serif (e.g., "Montserrat Bold", "Raleway ExtraBold") for atmospheric overlay text

### Hierarchy
- **Hero Headline**: 48-64px, handwritten font, line-height 1.2
- **Name/Title**: 32-40px, bold sans-serif
- **Body Text**: 16-18px, regular weight, line-height 1.6
- **Button Text**: 14-16px, medium weight, uppercase tracking
- **Neon Overlay**: 72-96px, extra bold, letter-spacing wide

---

## Layout System

### Spacing Primitives
Core Tailwind units: **4, 6, 8, 12, 16, 24** (p-4, p-6, p-8, m-12, py-16, gap-24)

### Grid Structure
- **Hero Section**: 50/50 split on desktop (grid-cols-2), stacked on mobile
- **Content Sections**: Max-width container (max-w-7xl) with 2-3 column grids
- **Project Showcase**: 2-column grid on desktop, single column on mobile
- **Skills/Experience**: Flexible grid adapting to content density

---

## Component Library

### Hero Section (Split-Screen)
**Left Panel**:
- White background with centered content
- Handwritten headline "Create. Think. Innovate." with subtle animation
- Professional name and title (Full Stack Developer equivalent)
- Brief introduction paragraph (2-3 lines)
- Horizontal social icon row (GitHub, LinkedIn, Email, Portfolio icons)
- "View Resume" button with visible shadow effect
- Subtle scroll indicator at bottom

**Right Panel**:
- Full-height atmospheric workspace image (desk, laptop, ambient lighting)
- Dark overlay gradient from top
- Large neon-style text overlay "THINK INNOVATE CREATE" (semi-transparent)
- "About Me" label in corner
- "SCROLL DOWN" indicator with down arrow

### Navigation
- Fixed header with logo/name on left
- Navigation links on right (About, Projects, Skills, Contact)
- Transparent background over hero, solid white after scroll
- Mobile: Hamburger menu

### Project Cards
- Image thumbnail with hover overlay
- Project title and brief description
- Technology tags as pills/badges
- "View Live Demo" and "View Code" buttons
- Grid layout: 2 columns desktop, 1 mobile

### Skills Section
- Icon-based skill cards in grid (3-4 columns)
- Each card: Technology icon, name, proficiency indicator
- Visual progress bars or circular progress indicators
- Categorized by type (Frontend, Backend, Tools)

### Experience Timeline
- Vertical timeline with company logos
- Job title, company name, date range
- Bullet points of responsibilities/achievements
- Alternating left/right layout on desktop

### Contact Form
- Clean form design with floating labels
- Fields: Name, Email, Subject, Message
- Large "Send Message" button
- Alternative contact methods displayed alongside (email, phone)
- Social media links repeated

### Footer
- Simple centered layout
- Copyright text and year
- Quick navigation links
- Social media icons
- Subtle top border separator

---

## Interactive Elements

### Buttons
- **Primary (View Resume)**: White background, dark text, prominent shadow (0 4px 14px rgba(0,0,0,0.15))
- **Secondary (Links)**: Transparent with border, hover fills with color
- **Outline on Images**: Blurred background (backdrop-blur-sm), white border, white text

### Animations
- **Hero Headline**: Fade-in with slight upward movement on load
- **Scroll Indicator**: Gentle bounce animation
- **Project Cards**: Subtle scale on hover (scale-105)
- **Social Icons**: Color transition on hover
- **Neon Text**: Subtle glow pulse effect

### Hover States
- Social icons: Scale slightly, change to brand colors
- Navigation links: Underline animation from center
- Project cards: Lift effect with shadow increase
- Buttons: Subtle background color shift

---

## Images

### Required Images
1. **Hero Background (Right Panel)**: Atmospheric workspace photo - dark moody lighting, laptop/desk setup, professional aesthetic. Dimensions: 1920x1080 minimum. Should feel cinematic and aspirational.

2. **Project Thumbnails**: 6-8 project screenshots or mockups, 16:9 aspect ratio, high quality (1200x675 minimum)

3. **About Section**: Professional headshot or workspace photo (optional but recommended)

---

## Responsive Behavior

### Desktop (1024px+)
- Full split-screen hero maintaining 50/50 ratio
- Multi-column project grid (2-3 columns)
- Side-by-side contact form and info

### Tablet (768-1023px)
- Hero splits vertically (left content on top, image below)
- 2-column project grid
- Stacked contact section

### Mobile (<768px)
- Single column throughout
- Hero content first, image second (reduced height)
- Full-width buttons and forms
- Hamburger navigation

---

## Accessibility & Dark Mode

### Consistency
- Maintain dark atmospheric zones throughout (right panel pattern continues in sections)
- Light content zones stay bright and clean
- Consistent neon accent usage for emphasis

### Contrast
- Ensure 4.5:1 minimum contrast ratios
- Neon text readable against dark backgrounds
- Form inputs clearly visible on white

This design creates a striking, professional portfolio that balances creative flair with functional clarity, perfectly showcasing technical expertise while maintaining memorable visual impact.