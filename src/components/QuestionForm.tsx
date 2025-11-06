import { useState } from 'react';
import type { LayoutOptions } from '../types';

interface QuestionFormProps {
  onGenerate: (options: LayoutOptions) => void;
}

export const QuestionForm = ({ onGenerate }: QuestionFormProps) => {
  const [currentStep, setCurrentStep] = useState(1);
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
    icon,
    name,
    description,
    selected,
    onClick
  }: {
    icon: string;
    name: string;
    description: string;
    selected: boolean;
    onClick: () => void;
  }) => (
    <button
      type="button"
      onClick={onClick}
      className={`p-6 rounded-2xl border-2 transition-all text-left hover:scale-105 hover:shadow-lg ${
        selected
          ? 'border-blue-500 bg-blue-50 shadow-lg ring-2 ring-blue-200'
          : 'border-gray-200 bg-white hover:border-blue-300'
      }`}
    >
      <div className="text-4xl mb-3">{icon}</div>
      <div className={`font-bold text-lg mb-2 ${selected ? 'text-blue-700' : 'text-gray-900'}`}>
        {name}
      </div>
      <div className={`text-sm ${selected ? 'text-blue-600' : 'text-gray-500'}`}>
        {description}
      </div>
    </button>
  );

  const StepIndicator = () => (
    <div className="flex justify-center mb-12">
      <div className="flex items-center gap-2">
        {[1, 2, 3, 4, 5].map((step) => (
          <div key={step} className="flex items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                currentStep >= step
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-500'
              }`}
            >
              {step}
            </div>
            {step < 5 && (
              <div
                className={`w-8 h-1 ${
                  currentStep > step ? 'bg-blue-500' : 'bg-gray-200'
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto p-8">
      <div className="text-center mb-8">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">
          🎨 Layout Generator
        </h1>
        <p className="text-2xl text-gray-600 mb-2">
          Create Beautiful Website Layouts in Seconds
        </p>
        <p className="text-lg text-gray-500">
          Just click on the options below - we'll handle the rest!
        </p>
      </div>

      <StepIndicator />

      <form onSubmit={handleSubmit} className="space-y-16">
        {/* Page Type */}
        <div
          className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100"
          onMouseEnter={() => setCurrentStep(1)}
        >
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Step 1: What type of page do you need?
            </h2>
            <p className="text-gray-600">Choose the main purpose of your page</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <OptionCard
              icon="🚀"
              name="Landing Page"
              description="Promote a product or service with a clear call-to-action"
              selected={formData.pageType === 'landing-page'}
              onClick={() => setFormData({ ...formData, pageType: 'landing-page' })}
            />
            <OptionCard
              icon="🎨"
              name="Portfolio"
              description="Showcase your creative work and projects"
              selected={formData.pageType === 'portfolio'}
              onClick={() => setFormData({ ...formData, pageType: 'portfolio' })}
            />
            <OptionCard
              icon="📝"
              name="Blog"
              description="Share articles and written content"
              selected={formData.pageType === 'blog'}
              onClick={() => setFormData({ ...formData, pageType: 'blog' })}
            />
            <OptionCard
              icon="📊"
              name="Dashboard"
              description="Display data, charts, and analytics"
              selected={formData.pageType === 'dashboard'}
              onClick={() => setFormData({ ...formData, pageType: 'dashboard' })}
            />
            <OptionCard
              icon="🛍️"
              name="Product Page"
              description="Highlight a specific product or service"
              selected={formData.pageType === 'product'}
              onClick={() => setFormData({ ...formData, pageType: 'product' })}
            />
            <OptionCard
              icon="📧"
              name="Contact Page"
              description="Let visitors get in touch with you"
              selected={formData.pageType === 'contact'}
              onClick={() => setFormData({ ...formData, pageType: 'contact' })}
            />
          </div>
        </div>

        {/* Content Type */}
        <div
          className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100"
          onMouseEnter={() => setCurrentStep(2)}
        >
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Step 2: What's your main content?
            </h2>
            <p className="text-gray-600">Select the primary content you want to display</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <OptionCard
              icon="🎯"
              name="Hero with CTA"
              description="Big headline with action buttons to grab attention"
              selected={formData.contentType === 'hero-cta'}
              onClick={() => setFormData({ ...formData, contentType: 'hero-cta' })}
            />
            <OptionCard
              icon="⭐"
              name="Features"
              description="Highlight key features or benefits"
              selected={formData.contentType === 'features'}
              onClick={() => setFormData({ ...formData, contentType: 'features' })}
            />
            <OptionCard
              icon="🖼️"
              name="Gallery"
              description="Display images in an attractive grid"
              selected={formData.contentType === 'gallery'}
              onClick={() => setFormData({ ...formData, contentType: 'gallery' })}
            />
            <OptionCard
              icon="📄"
              name="Text Content"
              description="Blog posts or articles with lots of text"
              selected={formData.contentType === 'text-heavy'}
              onClick={() => setFormData({ ...formData, contentType: 'text-heavy' })}
            />
            <OptionCard
              icon="📋"
              name="Forms"
              description="Contact forms or data collection"
              selected={formData.contentType === 'forms'}
              onClick={() => setFormData({ ...formData, contentType: 'forms' })}
            />
            <OptionCard
              icon="💰"
              name="Pricing"
              description="Show pricing plans and packages"
              selected={formData.contentType === 'pricing'}
              onClick={() => setFormData({ ...formData, contentType: 'pricing' })}
            />
          </div>
        </div>

        {/* Visual Style */}
        <div
          className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100"
          onMouseEnter={() => setCurrentStep(3)}
        >
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Step 3: Choose your visual style
            </h2>
            <p className="text-gray-600">Pick the aesthetic that matches your brand</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <OptionCard
              icon="✨"
              name="Minimal & Clean"
              description="Simple, spacious, and professional"
              selected={formData.visualStyle === 'minimal'}
              onClick={() => setFormData({ ...formData, visualStyle: 'minimal' })}
            />
            <OptionCard
              icon="⚡"
              name="Bold & Modern"
              description="Strong, striking, and contemporary"
              selected={formData.visualStyle === 'bold'}
              onClick={() => setFormData({ ...formData, visualStyle: 'bold' })}
            />
            <OptionCard
              icon="🌸"
              name="Soft & Elegant"
              description="Gentle, refined, and sophisticated"
              selected={formData.visualStyle === 'elegant'}
              onClick={() => setFormData({ ...formData, visualStyle: 'elegant' })}
            />
            <OptionCard
              icon="🎪"
              name="Creative & Playful"
              description="Fun, colorful, and imaginative"
              selected={formData.visualStyle === 'playful'}
              onClick={() => setFormData({ ...formData, visualStyle: 'playful' })}
            />
          </div>
        </div>

        {/* Layout Preference */}
        <div
          className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100"
          onMouseEnter={() => setCurrentStep(4)}
        >
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Step 4: How should content be arranged?
            </h2>
            <p className="text-gray-600">Select your preferred layout structure</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <OptionCard
              icon="⬛"
              name="Centered"
              description="Content focused in the middle"
              selected={formData.layoutPreference === 'centered'}
              onClick={() => setFormData({ ...formData, layoutPreference: 'centered' })}
            />
            <OptionCard
              icon="↔️"
              name="Full-Width"
              description="Content spans entire width"
              selected={formData.layoutPreference === 'full-width'}
              onClick={() => setFormData({ ...formData, layoutPreference: 'full-width' })}
            />
            <OptionCard
              icon="📑"
              name="Sidebar"
              description="Main content with side panel"
              selected={formData.layoutPreference === 'sidebar'}
              onClick={() => setFormData({ ...formData, layoutPreference: 'sidebar' })}
            />
            <OptionCard
              icon="⊞"
              name="Grid"
              description="Content in organized boxes"
              selected={formData.layoutPreference === 'grid'}
              onClick={() => setFormData({ ...formData, layoutPreference: 'grid' })}
            />
            <OptionCard
              icon="🎲"
              name="Surprise Me!"
              description="Let us pick for you"
              selected={formData.layoutPreference === 'surprise'}
              onClick={() => setFormData({ ...formData, layoutPreference: 'surprise' })}
            />
          </div>
        </div>

        {/* Color Mood */}
        <div
          className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100"
          onMouseEnter={() => setCurrentStep(5)}
        >
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Step 5: Pick your color mood
            </h2>
            <p className="text-gray-600">Choose colors that match your vibe (optional)</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            <OptionCard
              icon="💙"
              name="Blue"
              description="Trust & professional"
              selected={formData.colorMood === 'blue'}
              onClick={() => setFormData({ ...formData, colorMood: 'blue' })}
            />
            <OptionCard
              icon="💜"
              name="Purple"
              description="Creative & unique"
              selected={formData.colorMood === 'purple'}
              onClick={() => setFormData({ ...formData, colorMood: 'purple' })}
            />
            <OptionCard
              icon="💚"
              name="Green"
              description="Fresh & natural"
              selected={formData.colorMood === 'green'}
              onClick={() => setFormData({ ...formData, colorMood: 'green' })}
            />
            <OptionCard
              icon="🧡"
              name="Warm"
              description="Energetic & bold"
              selected={formData.colorMood === 'warm'}
              onClick={() => setFormData({ ...formData, colorMood: 'warm' })}
            />
            <OptionCard
              icon="⚫"
              name="Monochrome"
              description="Classic & timeless"
              selected={formData.colorMood === 'monochrome'}
              onClick={() => setFormData({ ...formData, colorMood: 'monochrome' })}
            />
            <OptionCard
              icon="🎨"
              name="Random"
              description="Surprise color combo"
              selected={formData.colorMood === 'random'}
              onClick={() => setFormData({ ...formData, colorMood: 'random' })}
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="text-center pt-8 pb-8">
          <button
            type="submit"
            className="px-16 py-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-2xl font-bold rounded-2xl hover:scale-105 transition-transform shadow-2xl hover:shadow-3xl"
          >
            ✨ Generate My Perfect Layout! 🚀
          </button>
          <p className="text-gray-500 mt-4 text-sm">
            Click to see your custom layout in seconds
          </p>
        </div>
      </form>
    </div>
  );
};
