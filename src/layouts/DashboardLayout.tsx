import type { ColorScheme } from '../types';

interface DashboardLayoutProps {
  colorScheme: ColorScheme;
  style: string;
}

export const DashboardLayout = ({ colorScheme, style }: DashboardLayoutProps) => {
  const isBold = style === 'bold';
  const isElegant = style === 'elegant';

  const stats = [
    { label: 'Total Users', value: '12,345' },
    { label: 'Revenue', value: '$45,678' },
    { label: 'Growth', value: '+23%' },
    { label: 'Active', value: '8,901' },
  ];

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: colorScheme.background }}
    >
      {/* Header */}
      <header
        className="px-8 py-6 shadow-sm"
        style={{ backgroundColor: 'white' }}
      >
        <div className="flex justify-between items-center">
          <h1
            className={`font-bold ${isBold ? 'text-3xl' : 'text-2xl'}`}
            style={{ color: colorScheme.text }}
          >
            Dashboard
          </h1>
          <div className="flex gap-4 items-center">
            <div
              className={`w-10 h-10 flex items-center justify-center ${
                isBold ? 'rounded-none' : 'rounded-full'
              }`}
              style={{ backgroundColor: colorScheme.accent }}
            >
              <span style={{ color: colorScheme.primary }}>🔔</span>
            </div>
            <div
              className={`w-10 h-10 ${isBold ? 'rounded-none' : 'rounded-full'}`}
              style={{ backgroundColor: colorScheme.primary }}
            />
          </div>
        </div>
      </header>

      <div className="p-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className={`p-6 transition-transform hover:scale-105 ${
                isBold ? 'rounded-none border-4' : isElegant ? 'rounded-3xl' : 'rounded-xl'
              }`}
              style={{
                backgroundColor: 'white',
                borderColor: isBold ? colorScheme.primary : 'transparent',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              }}
            >
              <p
                className="text-sm font-semibold mb-2"
                style={{ color: colorScheme.textSecondary }}
              >
                {stat.label}
              </p>
              <p
                className={`font-bold ${isBold ? 'text-4xl' : 'text-3xl'}`}
                style={{ color: colorScheme.primary }}
              >
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Chart Area */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div
            className={`p-8 ${isBold ? 'rounded-none' : 'rounded-2xl'}`}
            style={{ backgroundColor: 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}
          >
            <h3
              className="font-bold text-xl mb-6"
              style={{ color: colorScheme.text }}
            >
              Activity Overview
            </h3>
            <div
              className="h-64 flex items-end justify-around gap-2"
            >
              {[40, 70, 50, 80, 60, 90, 75].map((height, idx) => (
                <div
                  key={idx}
                  className={`flex-1 transition-all hover:opacity-75 ${
                    isBold ? 'rounded-none' : 'rounded-t-lg'
                  }`}
                  style={{
                    height: `${height}%`,
                    backgroundColor: colorScheme.primary,
                  }}
                />
              ))}
            </div>
          </div>

          <div
            className={`p-8 ${isBold ? 'rounded-none' : 'rounded-2xl'}`}
            style={{ backgroundColor: 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}
          >
            <h3
              className="font-bold text-xl mb-6"
              style={{ color: colorScheme.text }}
            >
              Recent Activity
            </h3>
            <div className="space-y-4">
              {['New user registered', 'Payment received', 'New feature deployed', 'System updated'].map((activity, idx) => (
                <div key={idx} className="flex items-center gap-4">
                  <div
                    className={`w-3 h-3 ${isBold ? 'rounded-none' : 'rounded-full'}`}
                    style={{ backgroundColor: colorScheme.primary }}
                  />
                  <p style={{ color: colorScheme.textSecondary }}>
                    {activity}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Table */}
        <div
          className={`p-8 ${isBold ? 'rounded-none' : 'rounded-2xl'}`}
          style={{ backgroundColor: 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}
        >
          <h3
            className="font-bold text-xl mb-6"
            style={{ color: colorScheme.text }}
          >
            Latest Transactions
          </h3>
          <table className="w-full">
            <thead>
              <tr className="border-b-2" style={{ borderColor: colorScheme.accent }}>
                <th className="text-left py-3" style={{ color: colorScheme.textSecondary }}>
                  Date
                </th>
                <th className="text-left py-3" style={{ color: colorScheme.textSecondary }}>
                  Description
                </th>
                <th className="text-right py-3" style={{ color: colorScheme.textSecondary }}>
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              {['Mar 15, 2024', 'Mar 14, 2024', 'Mar 13, 2024'].map((date, idx) => (
                <tr key={idx} className="border-b" style={{ borderColor: colorScheme.accent }}>
                  <td className="py-4" style={{ color: colorScheme.text }}>
                    {date}
                  </td>
                  <td className="py-4" style={{ color: colorScheme.text }}>
                    Transaction #{idx + 1}
                  </td>
                  <td className="py-4 text-right font-bold" style={{ color: colorScheme.primary }}>
                    ${(Math.random() * 1000).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
