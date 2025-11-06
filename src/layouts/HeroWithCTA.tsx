import type { ColorScheme } from '../types';

interface HeroWithCTAProps {
  colorScheme: ColorScheme;
  style: string;
}

export const HeroWithCTA = ({ colorScheme, style }: HeroWithCTAProps) => {
  const isMinimal = style === 'minimal';
  const isBold = style === 'bold';
  const isElegant = style === 'elegant';

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-16"
      style={{ backgroundColor: colorScheme.background }}
    >
      <div className={`max-w-6xl w-full ${isMinimal ? 'text-center' : ''}`}>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className={isMinimal ? 'md:col-span-2' : ''}>
            <h1
              className={`font-bold mb-6 ${isBold ? 'text-7xl' : isElegant ? 'text-6xl font-light' : 'text-5xl'}`}
              style={{ color: colorScheme.text }}
            >
              {isBold ? 'Bold Statement' : isElegant ? 'Elegant Design' : 'Your Amazing Product'}
            </h1>
            <p
              className={`text-xl mb-8 ${isElegant ? 'font-light leading-relaxed' : 'leading-relaxed'}`}
              style={{ color: colorScheme.textSecondary }}
            >
              Create beautiful layouts that work perfectly across all devices.
              Get inspired and design faster than ever before.
            </p>
            <div className={`flex gap-4 ${isMinimal ? 'justify-center' : ''}`}>
              <button
                className={`px-8 py-4 font-semibold transition-all hover:scale-105 ${
                  isBold ? 'text-xl rounded-none' : isElegant ? 'rounded-full' : 'rounded-lg'
                }`}
                style={{
                  backgroundColor: colorScheme.primary,
                  color: 'white'
                }}
              >
                Get Started
              </button>
              <button
                className={`px-8 py-4 font-semibold border-2 transition-all hover:scale-105 ${
                  isBold ? 'text-xl rounded-none' : isElegant ? 'rounded-full' : 'rounded-lg'
                }`}
                style={{
                  borderColor: colorScheme.primary,
                  color: colorScheme.primary,
                  backgroundColor: 'transparent'
                }}
              >
                Learn More
              </button>
            </div>
          </div>
          {!isMinimal && (
            <div
              className={`h-96 ${isBold ? 'rounded-none' : isElegant ? 'rounded-3xl' : 'rounded-2xl'}`}
              style={{ backgroundColor: colorScheme.accent, opacity: 0.3 }}
            />
          )}
        </div>
      </div>
    </div>
  );
};
