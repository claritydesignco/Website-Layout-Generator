import type { ColorScheme } from '../types';

interface GalleryGridProps {
  colorScheme: ColorScheme;
  style: string;
}

export const GalleryGrid = ({ colorScheme, style }: GalleryGridProps) => {
  const isBold = style === 'bold';
  const isElegant = style === 'elegant';
  const isPlayful = style === 'playful';

  return (
    <div
      className="min-h-screen py-20 px-4"
      style={{ backgroundColor: colorScheme.background }}
    >
      <div className="max-w-7xl mx-auto">
        <h2
          className={`text-center font-bold mb-12 ${isBold ? 'text-6xl' : 'text-4xl'}`}
          style={{ color: colorScheme.text }}
        >
          {isPlayful ? 'Our Creative Work 🎨' : isBold ? 'PORTFOLIO' : 'Gallery'}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className={`relative overflow-hidden transition-transform hover:scale-105 ${
                isBold ? 'rounded-none' : isElegant ? 'rounded-3xl' : 'rounded-2xl'
              } ${item === 1 ? 'md:col-span-2 md:row-span-2' : ''}`}
              style={{ backgroundColor: colorScheme.accent, opacity: 0.8 }}
            >
              <div
                className={`${item === 1 ? 'h-96 md:h-full' : 'aspect-square'}`}
                style={{ minHeight: item === 1 ? '400px' : '200px' }}
              >
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-6xl" style={{ color: colorScheme.primary }}>
                    {isPlayful ? '✨' : '🖼️'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
