import { useState } from 'react';
import type { LayoutOptions } from '../types';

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
    selected,
    onClick
  }: {
    name: string;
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
              selected={formData.pageType === 'landing-page'}
              onClick={() => setFormData({ ...formData, pageType: 'landing-page' })}
            />
            <OptionCard
              name="Portfolio"
              selected={formData.pageType === 'portfolio'}
              onClick={() => setFormData({ ...formData, pageType: 'portfolio' })}
            />
            <OptionCard
              name="Blog"
              selected={formData.pageType === 'blog'}
              onClick={() => setFormData({ ...formData, pageType: 'blog' })}
            />
            <OptionCard
              name="Dashboard"
              selected={formData.pageType === 'dashboard'}
              onClick={() => setFormData({ ...formData, pageType: 'dashboard' })}
            />
            <OptionCard
              name="Product Page"
              selected={formData.pageType === 'product'}
              onClick={() => setFormData({ ...formData, pageType: 'product' })}
            />
            <OptionCard
              name="Contact Page"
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
              selected={formData.contentType === 'hero-cta'}
              onClick={() => setFormData({ ...formData, contentType: 'hero-cta' })}
            />
            <OptionCard
              name="Features"
              selected={formData.contentType === 'features'}
              onClick={() => setFormData({ ...formData, contentType: 'features' })}
            />
            <OptionCard
              name="Gallery"
              selected={formData.contentType === 'gallery'}
              onClick={() => setFormData({ ...formData, contentType: 'gallery' })}
            />
            <OptionCard
              name="Text Content"
              selected={formData.contentType === 'text-heavy'}
              onClick={() => setFormData({ ...formData, contentType: 'text-heavy' })}
            />
            <OptionCard
              name="Forms"
              selected={formData.contentType === 'forms'}
              onClick={() => setFormData({ ...formData, contentType: 'forms' })}
            />
            <OptionCard
              name="Pricing"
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
              selected={formData.visualStyle === 'minimal'}
              onClick={() => setFormData({ ...formData, visualStyle: 'minimal' })}
            />
            <OptionCard
              name="Bold & Modern"
              selected={formData.visualStyle === 'bold'}
              onClick={() => setFormData({ ...formData, visualStyle: 'bold' })}
            />
            <OptionCard
              name="Soft & Elegant"
              selected={formData.visualStyle === 'elegant'}
              onClick={() => setFormData({ ...formData, visualStyle: 'elegant' })}
            />
            <OptionCard
              name="Creative & Playful"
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
              selected={formData.layoutPreference === 'centered'}
              onClick={() => setFormData({ ...formData, layoutPreference: 'centered' })}
            />
            <OptionCard
              name="Full-Width"
              selected={formData.layoutPreference === 'full-width'}
              onClick={() => setFormData({ ...formData, layoutPreference: 'full-width' })}
            />
            <OptionCard
              name="Sidebar"
              selected={formData.layoutPreference === 'sidebar'}
              onClick={() => setFormData({ ...formData, layoutPreference: 'sidebar' })}
            />
            <OptionCard
              name="Grid"
              selected={formData.layoutPreference === 'grid'}
              onClick={() => setFormData({ ...formData, layoutPreference: 'grid' })}
            />
            <OptionCard
              name="Surprise Me!"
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
              selected={formData.colorMood === 'blue'}
              onClick={() => setFormData({ ...formData, colorMood: 'blue' })}
            />
            <OptionCard
              name="Purple 💜"
              selected={formData.colorMood === 'purple'}
              onClick={() => setFormData({ ...formData, colorMood: 'purple' })}
            />
            <OptionCard
              name="Green 💚"
              selected={formData.colorMood === 'green'}
              onClick={() => setFormData({ ...formData, colorMood: 'green' })}
            />
            <OptionCard
              name="Warm 🧡"
              selected={formData.colorMood === 'warm'}
              onClick={() => setFormData({ ...formData, colorMood: 'warm' })}
            />
            <OptionCard
              name="Monochrome ⚫"
              selected={formData.colorMood === 'monochrome'}
              onClick={() => setFormData({ ...formData, colorMood: 'monochrome' })}
            />
            <OptionCard
              name="Random 🎨"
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
