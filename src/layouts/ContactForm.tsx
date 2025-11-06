import type { ColorScheme } from '../types';

interface ContactFormProps {
  colorScheme: ColorScheme;
  style: string;
  layoutPref: string;
}

export const ContactForm = ({ colorScheme, style, layoutPref }: ContactFormProps) => {
  const isBold = style === 'bold';
  const isElegant = style === 'elegant';
  const hasSidebar = layoutPref === 'sidebar';

  return (
    <div
      className="min-h-screen py-20 px-4"
      style={{ backgroundColor: colorScheme.background }}
    >
      <div className="max-w-6xl mx-auto">
        <h2
          className={`text-center font-bold mb-4 ${isBold ? 'text-6xl' : 'text-4xl'}`}
          style={{ color: colorScheme.text }}
        >
          {isBold ? 'GET IN TOUCH' : isElegant ? 'Let\'s Connect' : 'Contact Us'}
        </h2>
        <p
          className="text-center text-xl mb-16"
          style={{ color: colorScheme.textSecondary }}
        >
          We'd love to hear from you
        </p>

        <div className={`grid ${hasSidebar ? 'md:grid-cols-3' : 'md:grid-cols-1'} gap-12`}>
          {hasSidebar && (
            <div className="space-y-6">
              <div>
                <h3
                  className="font-bold text-xl mb-2"
                  style={{ color: colorScheme.text }}
                >
                  Email
                </h3>
                <p style={{ color: colorScheme.textSecondary }}>hello@example.com</p>
              </div>
              <div>
                <h3
                  className="font-bold text-xl mb-2"
                  style={{ color: colorScheme.text }}
                >
                  Phone
                </h3>
                <p style={{ color: colorScheme.textSecondary }}>+1 (555) 123-4567</p>
              </div>
              <div>
                <h3
                  className="font-bold text-xl mb-2"
                  style={{ color: colorScheme.text }}
                >
                  Address
                </h3>
                <p style={{ color: colorScheme.textSecondary }}>
                  123 Design Street<br />
                  Creative City, CC 12345
                </p>
              </div>
            </div>
          )}

          <div className={hasSidebar ? 'md:col-span-2' : 'max-w-2xl mx-auto w-full'}>
            <form className="space-y-6">
              <div>
                <label
                  className="block mb-2 font-semibold"
                  style={{ color: colorScheme.text }}
                >
                  Name
                </label>
                <input
                  type="text"
                  className={`w-full px-4 py-3 border-2 focus:outline-none focus:border-opacity-100 ${
                    isBold ? 'rounded-none' : isElegant ? 'rounded-2xl' : 'rounded-lg'
                  }`}
                  style={{
                    borderColor: colorScheme.accent,
                    backgroundColor: 'white',
                  }}
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  className="block mb-2 font-semibold"
                  style={{ color: colorScheme.text }}
                >
                  Email
                </label>
                <input
                  type="email"
                  className={`w-full px-4 py-3 border-2 focus:outline-none focus:border-opacity-100 ${
                    isBold ? 'rounded-none' : isElegant ? 'rounded-2xl' : 'rounded-lg'
                  }`}
                  style={{
                    borderColor: colorScheme.accent,
                    backgroundColor: 'white',
                  }}
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label
                  className="block mb-2 font-semibold"
                  style={{ color: colorScheme.text }}
                >
                  Message
                </label>
                <textarea
                  rows={6}
                  className={`w-full px-4 py-3 border-2 focus:outline-none focus:border-opacity-100 ${
                    isBold ? 'rounded-none' : isElegant ? 'rounded-2xl' : 'rounded-lg'
                  }`}
                  style={{
                    borderColor: colorScheme.accent,
                    backgroundColor: 'white',
                  }}
                  placeholder="Your message..."
                />
              </div>
              <button
                type="submit"
                className={`px-8 py-4 font-semibold transition-all hover:scale-105 ${
                  isBold ? 'text-xl rounded-none' : isElegant ? 'rounded-full' : 'rounded-lg'
                }`}
                style={{
                  backgroundColor: colorScheme.primary,
                  color: 'white',
                }}
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
