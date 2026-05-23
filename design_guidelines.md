# HealthMate Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern health tech platforms like Notion (clean interface), Linear (precision), and healthcare-focused apps for trust and professionalism.

## Core Design Principles
- **Medical Trust**: Clean, professional aesthetic that inspires confidence
- **Accessibility First**: High contrast, clear navigation, keyboard-friendly
- **Progressive Disclosure**: Show essential information first, details on demand
- **Emergency Priority**: Critical features (SOS) always prominently accessible

## Color Palette

### Primary Colors
- **Light Mode**: Primary: 220 85% 45% (deep blue for trust), Surface: 0 0% 98%
- **Dark Mode**: Primary: 220 75% 65% (lighter blue), Surface: 220 15% 8%

### Accent Colors
- **Success/Health**: 140 60% 45% (medical green)
- **Warning/Caution**: 35 85% 55% (warm amber)
- **Emergency/Critical**: 0 75% 55% (medical red)

### Gradients
- **Hero Background**: Subtle gradient from primary to lighter shade
- **Card Overlays**: Semi-transparent gradients for depth without distraction

## Typography
- **Primary Font**: Inter or Poppins via Google Fonts (medical clarity)
- **Display**: 2.5rem-4rem (headers), 600 weight
- **Body**: 1rem-1.125rem, 400-500 weight
- **Small**: 0.875rem for secondary info

## Layout System
**Tailwind Spacing**: Consistent use of 4, 8, 12, 16, 24 units
- Container max-width: 1200px with proper margins
- Card spacing: p-8 for content, m-4 for gaps
- Component spacing: mb-8 between sections

## Component Library

### Navigation
- **Sticky Header**: Clean, minimal with emergency SOS always visible
- **Active States**: Subtle background highlight, not heavy borders
- **Language Selector**: Dropdown in top-right corner

### Cards & Containers
- **Glass Effect**: backdrop-blur-md with rgba backgrounds
- **Border Radius**: 16px for cards, 8px for smaller elements
- **Drop Shadows**: Subtle, medical-grade clean shadows

### Interactive Elements
- **Primary Buttons**: Rounded, solid fills with subtle gradients
- **Emergency Button**: Large, high-contrast red with pulsing animation
- **Form Inputs**: Clean borders, proper focus states, medical-grade precision

### Data Visualization
- **Charts**: Clean lines, medical color coding
- **Health Metrics**: Card-based display with clear progress indicators
- **Status Indicators**: Color-coded health levels (green/amber/red)

### File Upload Areas
- **Drag Zones**: Dashed borders, clear visual feedback
- **Medical Document Icons**: Professional medical iconography
- **Progress Indicators**: Clean, medical-grade progress bars

## Images Section
- **No Large Hero Image**: Clean, minimal header focusing on functionality
- **Medical Icons**: Use Heroicons or similar for consistency
- **Illustration Style**: Simple, medical-focused line art where needed
- **Avatar Placeholders**: Professional, healthcare-appropriate imagery

## Mobile Responsiveness
- **Mobile-First**: Healthcare workers often use mobile devices
- **Touch Targets**: Minimum 48px for medical precision
- **Emergency Access**: SOS button prominent on all screen sizes
- **Readable Text**: 16px minimum on mobile for medical accuracy

## Accessibility Features
- **High Contrast Mode**: Full support for visual impairments
- **Screen Reader**: Comprehensive ARIA labels for medical terms
- **Keyboard Navigation**: Full keyboard access for disability compliance
- **Focus Indicators**: Medical-grade clear focus states

## Animation Guidelines
- **Minimal Animations**: Subtle, professional movements only
- **Loading States**: Medical-appropriate spinners and progress indicators
- **Emergency Animations**: Pulsing SOS button, urgent but not distracting
- **Transitions**: Smooth, 200ms for professional feel

## Key UX Patterns
- **Progressive Disclosure**: Show basic info first, details on click
- **Emergency Priority**: Red SOS button always visible, large touch target
- **Clear Hierarchy**: Medical information organized by importance
- **Confirmation Steps**: Critical actions (emergency) require confirmation
- **Multi-language**: Seamless switching without layout breaks

This design system prioritizes medical trust, accessibility, and emergency functionality while maintaining a modern, professional appearance suitable for healthcare applications.