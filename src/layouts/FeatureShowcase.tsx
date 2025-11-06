import type { ColorScheme } from '../types';

interface FeatureShowcaseProps {
  colorScheme: ColorScheme;
  style: string;
  layoutPref: string;
}

export const FeatureShowcase = ({ colorScheme, style, layoutPref }: FeatureShowcaseProps) => {
  const isMinimal = style === 'minimal';
  const isBold = style === 'bold';
  const isElegant = style === 'elegant';
  const isGrid = layoutPref === 'grid';

  const features = [
    { title: 'Fast & Efficient', desc: 'Lightning-fast performance that scales' },
    { title: 'Beautiful Design', desc: 'Stunning visuals out of the box' },
    { title: 'Fully Responsive', desc: 'Perfect on any device or screen size' },
  ];

  return (
    <div
      className="min-h-screen py-20 px-4"
      style={{ backgroundColor: colorScheme.background }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className={`font-bold mb-4 ${isBold ? 'text-6xl' : isElegant ? 'text-5xl font-light' : 'text-4xl'}`}
            style={{ color: colorScheme.text }}
          >
            {isBold ? 'POWERFUL FEATURES' : isElegant ? 'Refined Features' : 'Amazing Features'}
          </h2>
          <p
            className="text-xl max-w-2xl mx-auto"
            style={{ color: colorScheme.textSecondary }}
          >
            Everything you need to create stunning designs
          </p>
        </div>

        <div className={`grid gap-8 ${isGrid ? 'md:grid-cols-3' : 'md:grid-cols-1 max-w-3xl mx-auto'}`}>
          {features.map((feature, idx) => (
            <div
              key={idx}
              className={`p-8 transition-transform hover:scale-105 ${
                isBold ? 'rounded-none border-4' : isElegant ? 'rounded-3xl' : 'rounded-xl'
              } ${isMinimal ? 'bg-white shadow-sm' : 'shadow-lg'}`}
              style={{
                backgroundColor: isMinimal ? 'white' : colorScheme.background,
                borderColor: isBold ? colorScheme.primary : 'transparent',
              }}
            >
              <div
                className={`w-16 h-16 mb-6 flex items-center justify-center ${
                  isBold ? 'rounded-none' : isElegant ? 'rounded-full' : 'rounded-lg'
                }`}
                style={{ backgroundColor: colorScheme.primary }}
              >
                <span className="text-3xl text-white">★</span>
              </div>
              <h3
                className={`font-bold mb-3 ${isBold ? 'text-3xl' : 'text-2xl'}`}
                style={{ color: colorScheme.text }}
              >
                {feature.title}
              </h3>
              <p
                className="text-lg"
                style={{ color: colorScheme.textSecondary }}
              >
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
