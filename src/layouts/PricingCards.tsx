import type { ColorScheme } from '../types';

interface PricingCardsProps {
  colorScheme: ColorScheme;
  style: string;
}

export const PricingCards = ({ colorScheme, style }: PricingCardsProps) => {
  const isBold = style === 'bold';
  const isElegant = style === 'elegant';

  const plans = [
    { name: 'Starter', price: '$9', features: ['Feature A', 'Feature B', 'Support'] },
    { name: 'Pro', price: '$29', features: ['Everything in Starter', 'Feature C', 'Priority Support'], popular: true },
    { name: 'Enterprise', price: '$99', features: ['Everything in Pro', 'Custom Solutions', '24/7 Support'] },
  ];

  return (
    <div
      className="min-h-screen py-20 px-4"
      style={{ backgroundColor: colorScheme.background }}
    >
      <div className="max-w-7xl mx-auto">
        <h2
          className={`text-center font-bold mb-4 ${isBold ? 'text-6xl' : 'text-4xl'}`}
          style={{ color: colorScheme.text }}
        >
          {isBold ? 'PRICING PLANS' : isElegant ? 'Choose Your Plan' : 'Simple Pricing'}
        </h2>
        <p
          className="text-center text-xl mb-16"
          style={{ color: colorScheme.textSecondary }}
        >
          Select the perfect plan for your needs
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`p-8 transition-transform hover:scale-105 ${
                isBold ? 'rounded-none border-4' : isElegant ? 'rounded-3xl' : 'rounded-2xl'
              } ${plan.popular ? 'shadow-2xl scale-105' : 'shadow-lg'}`}
              style={{
                backgroundColor: plan.popular ? colorScheme.primary : 'white',
                borderColor: isBold ? colorScheme.primary : 'transparent',
              }}
            >
              {plan.popular && (
                <div
                  className={`text-sm font-bold mb-4 px-4 py-1 inline-block ${
                    isBold ? 'rounded-none' : 'rounded-full'
                  }`}
                  style={{ backgroundColor: colorScheme.accent, color: colorScheme.text }}
                >
                  POPULAR
                </div>
              )}
              <h3
                className="text-2xl font-bold mb-2"
                style={{ color: plan.popular ? 'white' : colorScheme.text }}
              >
                {plan.name}
              </h3>
              <div className="mb-6">
                <span
                  className="text-5xl font-bold"
                  style={{ color: plan.popular ? 'white' : colorScheme.primary }}
                >
                  {plan.price}
                </span>
                <span
                  className="text-xl"
                  style={{ color: plan.popular ? 'rgba(255,255,255,0.8)' : colorScheme.textSecondary }}
                >
                  /month
                </span>
              </div>
              <ul className="mb-8 space-y-3">
                {plan.features.map((feature, fidx) => (
                  <li
                    key={fidx}
                    className="flex items-center gap-2"
                    style={{ color: plan.popular ? 'white' : colorScheme.textSecondary }}
                  >
                    <span style={{ color: plan.popular ? 'white' : colorScheme.primary }}>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 font-semibold transition-all hover:scale-105 ${
                  isBold ? 'rounded-none' : isElegant ? 'rounded-full' : 'rounded-lg'
                }`}
                style={{
                  backgroundColor: plan.popular ? 'white' : colorScheme.primary,
                  color: plan.popular ? colorScheme.primary : 'white',
                }}
              >
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
