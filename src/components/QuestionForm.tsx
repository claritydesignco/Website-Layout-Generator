import { useState } from 'react';
import { LayoutOptions, PageType, ContentType, VisualStyle, LayoutPreference, ColorMood } from '../types';

interface QuestionFormProps {
  onGenerate: (options: LayoutOptions) => void;
}

export const QuestionForm = ({ onGenerate }: QuestionFormProps) => {
  const [formData, setFormData] = useState<LayoutOptions>({
    pageType: 'landing-page',
    contentType: 'hero-cta',
    visualStyle: 'minimal',
    layoutPreference: 'centered',
    colorMood: 'blue',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(formData);
  };

  const OptionCard = ({
    name,
    value,
    selected,
    onClick
  }: {
    name: string;
    value: string;
    selected: boolean;
    onClick: () => void;
  }) => (
    <button
      type="button"
      onClick={onClick}
      className={`p-4 rounded-xl border-2 transition-all text-left hover:scale-105 ${
        selected
          ? 'border-blue-500 bg-blue-50 shadow-md'
          : 'border-gray-200 hover:border-gray-300'
      }`}
    >
      <span className={`font-medium ${selected ? 'text-blue-700' : 'text-gray-700'}`}>
        {name}
      </span>
    </button>
  );

  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Layout Generator
        </h1>
        <p className="text-xl text-gray-600">
          Answer a few questions to generate your perfect layout
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        {/* Page Type */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            1. What are you designing?
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <OptionCard
              name="Landing Page"
              value="landing-page"
              selected={formData.pageType === 'landing-page'}
              onClick={() => setFormData({ ...formData, pageType: 'landing-page' })}
            />
            <OptionCard
              name="Portfolio"
              value="portfolio"
              selected={formData.pageType === 'portfolio'}
              onClick={() => setFormData({ ...formData, pageType: 'portfolio' })}
            />
            <OptionCard
              name="Blog"
              value="blog"
              selected={formData.pageType === 'blog'}
              onClick={() => setFormData({ ...formData, pageType: 'blog' })}
            />
            <OptionCard
              name="Dashboard"
              value="dashboard"
              selected={formData.pageType === 'dashboard'}
              onClick={() => setFormData({ ...formData, pageType: 'dashboard' })}
            />
            <OptionCard
              name="Product Page"
              value="product"
              selected={formData.pageType === 'product'}
              onClick={() => setFormData({ ...formData, pageType: 'product' })}
            />
            <OptionCard
              name="Contact Page"
              value="contact"
              selected={formData.pageType === 'contact'}
              onClick={() => setFormData({ ...formData, pageType: 'contact' })}
            />
          </div>
        </div>

        {/* Content Type */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            2. What's the main content?
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <OptionCard
              name="Hero with CTA"
              value="hero-cta"
              selected={formData.contentType === 'hero-cta'}
              onClick={() => setFormData({ ...formData, contentType: 'hero-cta' })}
            />
            <OptionCard
              name="Features"
              value="features"
              selected={formData.contentType === 'features'}
              onClick={() => setFormData({ ...formData, contentType: 'features' })}
            />
            <OptionCard
              name="Gallery"
              value="gallery"
              selected={formData.contentType === 'gallery'}
              onClick={() => setFormData({ ...formData, contentType: 'gallery' })}
            />
            <OptionCard
              name="Text Content"
              value="text-heavy"
              selected={formData.contentType === 'text-heavy'}
              onClick={() => setFormData({ ...formData, contentType: 'text-heavy' })}
            />
            <OptionCard
              name="Forms"
              value="forms"
              selected={formData.contentType === 'forms'}
              onClick={() => setFormData({ ...formData, contentType: 'forms' })}
            />
            <OptionCard
              name="Pricing"
              value="pricing"
              selected={formData.contentType === 'pricing'}
              onClick={() => setFormData({ ...formData, contentType: 'pricing' })}
            />
          </div>
        </div>

        {/* Visual Style */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            3. Visual style?
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <OptionCard
              name="Minimal & Clean"
              value="minimal"
              selected={formData.visualStyle === 'minimal'}
              onClick={() => setFormData({ ...formData, visualStyle: 'minimal' })}
            />
            <OptionCard
              name="Bold & Modern"
              value="bold"
              selected={formData.visualStyle === 'bold'}
              onClick={() => setFormData({ ...formData, visualStyle: 'bold' })}
            />
            <OptionCard
              name="Soft & Elegant"
              value="elegant"
              selected={formData.visualStyle === 'elegant'}
              onClick={() => setFormData({ ...formData, visualStyle: 'elegant' })}
            />
            <OptionCard
              name="Creative & Playful"
              value="playful"
              selected={formData.visualStyle === 'playful'}
              onClick={() => setFormData({ ...formData, visualStyle: 'playful' })}
            />
          </div>
        </div>

        {/* Layout Preference */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            4. Layout preference?
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <OptionCard
              name="Centered"
              value="centered"
              selected={formData.layoutPreference === 'centered'}
              onClick={() => setFormData({ ...formData, layoutPreference: 'centered' })}
            />
            <OptionCard
              name="Full-Width"
              value="full-width"
              selected={formData.layoutPreference === 'full-width'}
              onClick={() => setFormData({ ...formData, layoutPreference: 'full-width' })}
            />
            <OptionCard
              name="Sidebar"
              value="sidebar"
              selected={formData.layoutPreference === 'sidebar'}
              onClick={() => setFormData({ ...formData, layoutPreference: 'sidebar' })}
            />
            <OptionCard
              name="Grid"
              value="grid"
              selected={formData.layoutPreference === 'grid'}
              onClick={() => setFormData({ ...formData, layoutPreference: 'grid' })}
            />
            <OptionCard
              name="Surprise Me!"
              value="surprise"
              selected={formData.layoutPreference === 'surprise'}
              onClick={() => setFormData({ ...formData, layoutPreference: 'surprise' })}
            />
          </div>
        </div>

        {/* Color Mood */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            5. Color mood? (Optional)
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            <OptionCard
              name="Blue 💙"
              value="blue"
              selected={formData.colorMood === 'blue'}
              onClick={() => setFormData({ ...formData, colorMood: 'blue' })}
            />
            <OptionCard
              name="Purple 💜"
              value="purple"
              selected={formData.colorMood === 'purple'}
              onClick={() => setFormData({ ...formData, colorMood: 'purple' })}
            />
            <OptionCard
              name="Green 💚"
              value="green"
              selected={formData.colorMood === 'green'}
              onClick={() => setFormData({ ...formData, colorMood: 'green' })}
            />
            <OptionCard
              name="Warm 🧡"
              value="warm"
              selected={formData.colorMood === 'warm'}
              onClick={() => setFormData({ ...formData, colorMood: 'warm' })}
            />
            <OptionCard
              name="Monochrome ⚫"
              value="monochrome"
              selected={formData.colorMood === 'monochrome'}
              onClick={() => setFormData({ ...formData, colorMood: 'monochrome' })}
            />
            <OptionCard
              name="Random 🎨"
              value="random"
              selected={formData.colorMood === 'random'}
              onClick={() => setFormData({ ...formData, colorMood: 'random' })}
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="text-center pt-8">
          <button
            type="submit"
            className="px-12 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xl font-bold rounded-xl hover:scale-105 transition-transform shadow-lg"
          >
            Generate My Layout 🚀
          </button>
        </div>
      </form>
    </div>
  );
};
