import type { ColorScheme } from '../types';

interface BlogLayoutProps {
  colorScheme: ColorScheme;
  style: string;
  layoutPref: string;
}

export const BlogLayout = ({ colorScheme, style, layoutPref }: BlogLayoutProps) => {
  const isBold = style === 'bold';
  const isElegant = style === 'elegant';
  const hasSidebar = layoutPref === 'sidebar';

  const posts = [
    { title: 'Getting Started with Design', date: 'March 15, 2024' },
    { title: 'Advanced Layout Techniques', date: 'March 10, 2024' },
    { title: 'Color Theory Basics', date: 'March 5, 2024' },
  ];

  return (
    <div
      className="min-h-screen py-20 px-4"
      style={{ backgroundColor: colorScheme.background }}
    >
      <div className="max-w-7xl mx-auto">
        <h2
          className={`text-center font-bold mb-16 ${isBold ? 'text-6xl' : 'text-4xl'}`}
          style={{ color: colorScheme.text }}
        >
          {isBold ? 'LATEST POSTS' : isElegant ? 'Our Journal' : 'Blog'}
        </h2>

        <div className={`grid ${hasSidebar ? 'md:grid-cols-3' : 'md:grid-cols-1'} gap-12`}>
          <div className={hasSidebar ? 'md:col-span-2' : ''}>
            <div className="space-y-12">
              {posts.map((post, idx) => (
                <article
                  key={idx}
                  className={`overflow-hidden transition-transform hover:scale-105 ${
                    isBold ? 'rounded-none border-4' : isElegant ? 'rounded-3xl' : 'rounded-2xl'
                  }`}
                  style={{
                    backgroundColor: 'white',
                    borderColor: isBold ? colorScheme.primary : 'transparent',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                  }}
                >
                  <div
                    className="h-64"
                    style={{ backgroundColor: colorScheme.accent, opacity: 0.5 }}
                  />
                  <div className="p-8">
                    <p
                      className="text-sm font-semibold mb-2"
                      style={{ color: colorScheme.primary }}
                    >
                      {post.date}
                    </p>
                    <h3
                      className={`font-bold mb-4 ${isBold ? 'text-4xl' : 'text-3xl'}`}
                      style={{ color: colorScheme.text }}
                    >
                      {post.title}
                    </h3>
                    <p
                      className="text-lg mb-6 leading-relaxed"
                      style={{ color: colorScheme.textSecondary }}
                    >
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                      Ut enim ad minim veniam, quis nostrud exercitation.
                    </p>
                    <button
                      className={`font-semibold transition-all hover:underline ${
                        isBold ? 'text-xl' : 'text-lg'
                      }`}
                      style={{ color: colorScheme.primary }}
                    >
                      Read More →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {hasSidebar && (
            <aside className="space-y-8">
              <div
                className={`p-6 ${isBold ? 'rounded-none' : 'rounded-2xl'}`}
                style={{ backgroundColor: 'white', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
              >
                <h3
                  className="font-bold text-xl mb-4"
                  style={{ color: colorScheme.text }}
                >
                  Categories
                </h3>
                <ul className="space-y-2">
                  {['Design', 'Development', 'Marketing', 'Business'].map((cat) => (
                    <li
                      key={cat}
                      className="cursor-pointer hover:underline"
                      style={{ color: colorScheme.textSecondary }}
                    >
                      {cat}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={`p-6 ${isBold ? 'rounded-none' : 'rounded-2xl'}`}
                style={{ backgroundColor: colorScheme.primary }}
              >
                <h3 className="font-bold text-xl mb-2 text-white">
                  Subscribe
                </h3>
                <p className="text-white opacity-90 mb-4">
                  Get the latest updates
                </p>
                <input
                  type="email"
                  className={`w-full px-4 py-2 mb-3 ${isBold ? 'rounded-none' : 'rounded-lg'}`}
                  placeholder="Your email"
                />
                <button
                  className={`w-full py-2 font-semibold ${isBold ? 'rounded-none' : 'rounded-lg'}`}
                  style={{
                    backgroundColor: 'white',
                    color: colorScheme.primary,
                  }}
                >
                  Subscribe
                </button>
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
};
