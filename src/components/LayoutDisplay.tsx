import { useState } from 'react';
import type { LayoutOptions, ColorScheme, DeviceView } from '../types';
import { getRandomColorScheme } from '../utils/colorSchemes';
import { HeroWithCTA } from '../layouts/HeroWithCTA';
import { FeatureShowcase } from '../layouts/FeatureShowcase';
import { GalleryGrid } from '../layouts/GalleryGrid';
import { PricingCards } from '../layouts/PricingCards';
import { ContactForm } from '../layouts/ContactForm';
import { BlogLayout } from '../layouts/BlogLayout';
import { DashboardLayout } from '../layouts/DashboardLayout';

interface LayoutDisplayProps {
  options: LayoutOptions;
  onBack: () => void;
  onRegenerate: () => void;
}

export const LayoutDisplay = ({ options, onBack, onRegenerate }: LayoutDisplayProps) => {
  const [deviceView, setDeviceView] = useState<DeviceView>('desktop');
  const [colorScheme] = useState<ColorScheme>(() => getRandomColorScheme(options.colorMood));

  const getLayout = () => {
    // Determine which layout to show based on page type and content type
    if (options.pageType === 'dashboard') {
      return <DashboardLayout colorScheme={colorScheme} style={options.visualStyle} />;
    }

    if (options.pageType === 'blog' || options.contentType === 'text-heavy') {
      return (
        <BlogLayout
          colorScheme={colorScheme}
          style={options.visualStyle}
          layoutPref={options.layoutPreference}
        />
      );
    }

    if (options.pageType === 'portfolio' || options.contentType === 'gallery') {
      return <GalleryGrid colorScheme={colorScheme} style={options.visualStyle} />;
    }

    if (options.pageType === 'contact' || options.contentType === 'forms') {
      return (
        <ContactForm
          colorScheme={colorScheme}
          style={options.visualStyle}
          layoutPref={options.layoutPreference}
        />
      );
    }

    if (options.contentType === 'pricing') {
      return <PricingCards colorScheme={colorScheme} style={options.visualStyle} />;
    }

    if (options.contentType === 'features') {
      return (
        <FeatureShowcase
          colorScheme={colorScheme}
          style={options.visualStyle}
          layoutPref={options.layoutPreference}
        />
      );
    }

    // Default to Hero with CTA
    return <HeroWithCTA colorScheme={colorScheme} style={options.visualStyle} />;
  };

  const getDeviceWidth = () => {
    switch (deviceView) {
      case 'mobile':
        return 'max-w-[375px]';
      case 'tablet':
        return 'max-w-[768px]';
      default:
        return 'w-full';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Control Bar */}
      <div className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <button
            onClick={onBack}
            className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg font-medium transition-colors"
          >
            ← Back to Form
          </button>

          <div className="flex gap-4 items-center">
            {/* Device Toggle */}
            <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => setDeviceView('desktop')}
                className={`px-4 py-2 rounded-md transition-colors ${
                  deviceView === 'desktop'
                    ? 'bg-white shadow-sm text-gray-900'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                🖥️ Desktop
              </button>
              <button
                onClick={() => setDeviceView('tablet')}
                className={`px-4 py-2 rounded-md transition-colors ${
                  deviceView === 'tablet'
                    ? 'bg-white shadow-sm text-gray-900'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                📱 Tablet
              </button>
              <button
                onClick={() => setDeviceView('mobile')}
                className={`px-4 py-2 rounded-md transition-colors ${
                  deviceView === 'mobile'
                    ? 'bg-white shadow-sm text-gray-900'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                📱 Mobile
              </button>
            </div>

            {/* Regenerate Button */}
            <button
              onClick={onRegenerate}
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:scale-105 transition-transform"
            >
              🔄 Regenerate
            </button>
          </div>
        </div>
      </div>

      {/* Layout Preview */}
      <div className="flex justify-center p-6">
        <div
          className={`${getDeviceWidth()} transition-all duration-300 bg-white shadow-2xl ${
            deviceView === 'desktop' ? '' : 'border-8 border-gray-800 rounded-3xl'
          }`}
          style={{
            maxHeight: deviceView === 'mobile' ? '667px' : deviceView === 'tablet' ? '1024px' : 'none',
            overflow: 'auto',
          }}
        >
          {getLayout()}
        </div>
      </div>

      {/* Instructions */}
      <div className="text-center pb-8">
        <p className="text-gray-600 text-lg">
          Ready to use? Take a screenshot and import it into Figma! 📸
        </p>
      </div>
    </div>
  );
};
