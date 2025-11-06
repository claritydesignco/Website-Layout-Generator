export type PageType =
  | 'landing-page'
  | 'portfolio'
  | 'blog'
  | 'dashboard'
  | 'product'
  | 'contact';

export type ContentType =
  | 'hero-cta'
  | 'features'
  | 'gallery'
  | 'text-heavy'
  | 'forms'
  | 'pricing';

export type VisualStyle =
  | 'minimal'
  | 'bold'
  | 'elegant'
  | 'playful';

export type LayoutPreference =
  | 'centered'
  | 'full-width'
  | 'sidebar'
  | 'grid'
  | 'surprise';

export type ColorMood =
  | 'blue'
  | 'purple'
  | 'green'
  | 'warm'
  | 'monochrome'
  | 'random';

export type DeviceView =
  | 'desktop'
  | 'tablet'
  | 'mobile';

export interface LayoutOptions {
  pageType: PageType;
  contentType: ContentType;
  visualStyle: VisualStyle;
  layoutPreference: LayoutPreference;
  colorMood: ColorMood;
}

export interface ColorScheme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  textSecondary: string;
}
