# Website Layout Generator

A simple and powerful UI layout generator designed for designers who need quick layout inspiration. Answer a few questions and get beautiful, responsive layouts instantly!

## Features

- **Quick Generation**: Answer 5 simple questions to get a custom layout
- **Multiple Layout Types**: Landing pages, portfolios, blogs, dashboards, contact pages, and more
- **Smart Styling**: Choose from Minimal, Bold, Elegant, or Playful visual styles
- **Color Schemes**: Pre-built color palettes for different moods (Blue, Purple, Green, Warm, Monochrome)
- **Responsive Preview**: Toggle between Desktop, Tablet, and Mobile views
- **Regenerate**: Don't like the colors? Click regenerate for a new variation
- **Screenshot-Ready**: Beautiful output ready to capture and import into Figma

## Getting Started

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173/`

### Build for Production

```bash
npm run build
```

## How to Use

1. **Select Page Type**: Choose what you're designing (Landing Page, Portfolio, Blog, etc.)
2. **Choose Content Type**: Pick the main content (Hero, Features, Gallery, Forms, etc.)
3. **Pick Visual Style**: Select your preferred aesthetic (Minimal, Bold, Elegant, Playful)
4. **Set Layout Preference**: Choose how content should be arranged (Centered, Full-width, Sidebar, Grid, or Surprise Me!)
5. **Choose Color Mood**: Pick a color palette (or go Random!)
6. **Generate**: Click "Generate My Layout" and see your design!

### After Generation

- **View Different Devices**: Toggle between Desktop, Tablet, and Mobile views
- **Regenerate**: Get a new color variation with the same settings
- **Take a Screenshot**: Capture the layout and import it into Figma or your design tool
- **Go Back**: Return to the form to try different options

## Built With

- **React** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Vite** - Build tool

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── QuestionForm.tsx
│   └── LayoutDisplay.tsx
├── layouts/          # Pre-built layout templates
│   ├── HeroWithCTA.tsx
│   ├── FeatureShowcase.tsx
│   ├── GalleryGrid.tsx
│   ├── PricingCards.tsx
│   ├── ContactForm.tsx
│   ├── BlogLayout.tsx
│   └── DashboardLayout.tsx
├── types/            # TypeScript type definitions
├── utils/            # Helper functions (color schemes, etc.)
└── App.tsx           # Main application
```

## Available Layouts

- **Hero with CTA**: Perfect for landing pages with call-to-action buttons
- **Feature Showcase**: Display product features in 3-column grid or list
- **Gallery Grid**: Beautiful image galleries with masonry layout
- **Pricing Cards**: Pricing table with plan comparisons
- **Contact Form**: Professional contact forms with optional sidebar
- **Blog Layout**: Article listings with optional sidebar
- **Dashboard**: Data visualization with charts and stats

## Tips for Designers

1. **Mix and Match**: Try different combinations of page types and content types
2. **Use "Surprise Me!"**: Let the generator pick a random layout preference
3. **Screenshot at Different Sizes**: Capture mobile, tablet, and desktop views
4. **Color Inspiration**: Use "Random" color mood for unexpected combinations
5. **Quick Iterations**: Use regenerate to explore color variations quickly

## Future Ideas

- More layout templates
- Custom color picker
- Export to HTML/CSS
- Save favorite combinations
- AI-powered layout suggestions

## License

MIT

---

Built with ❤️ for designers who need layout inspiration fast!
