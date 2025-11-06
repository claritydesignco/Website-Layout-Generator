import { useState } from 'react';
import { QuestionForm } from './components/QuestionForm';
import { LayoutDisplay } from './components/LayoutDisplay';
import type { LayoutOptions } from './types';

function App() {
  const [showLayout, setShowLayout] = useState(false);
  const [layoutOptions, setLayoutOptions] = useState<LayoutOptions | null>(null);
  const [regenerateKey, setRegenerateKey] = useState(0);

  const handleGenerate = (options: LayoutOptions) => {
    // Handle "surprise me" option
    if (options.layoutPreference === 'surprise') {
      const preferences = ['centered', 'full-width', 'sidebar', 'grid'];
      options.layoutPreference = preferences[Math.floor(Math.random() * preferences.length)] as any;
    }

    setLayoutOptions(options);
    setShowLayout(true);
  };

  const handleBack = () => {
    setShowLayout(false);
  };

  const handleRegenerate = () => {
    // Force a new color scheme by incrementing the key
    setRegenerateKey((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {!showLayout ? (
        <QuestionForm onGenerate={handleGenerate} />
      ) : layoutOptions ? (
        <LayoutDisplay
          key={regenerateKey}
          options={layoutOptions}
          onBack={handleBack}
          onRegenerate={handleRegenerate}
        />
      ) : null}
    </div>
  );
}

export default App;
