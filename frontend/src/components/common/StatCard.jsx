import clsx from 'clsx';

const colorSchemes = {
  blue: { bg: 'bg-primary-50', icon: 'bg-primary-100 text-primary-600', text: 'text-primary-600' },
  purple: { bg: 'bg-purple-50', icon: 'bg-purple-100 text-purple-600', text: 'text-purple-600' },
  green: { bg: 'bg-success-50', icon: 'bg-green-100 text-green-600', text: 'text-green-600' },
  yellow: { bg: 'bg-warning-50', icon: 'bg-yellow-100 text-yellow-600', text: 'text-yellow-600' },
  red: { bg: 'bg-danger-50', icon: 'bg-red-100 text-red-600', text: 'text-red-600' },
  gray: { bg: 'bg-gray-50', icon: 'bg-gray-100 text-gray-600', text: 'text-gray-600' },
  orange: { bg: 'bg-orange-50', icon: 'bg-orange-100 text-orange-600', text: 'text-orange-600' },
  teal: { bg: 'bg-teal-50', icon: 'bg-teal-100 text-teal-600', text: 'text-teal-600' },
};

const StatCard = ({ title, value, icon: Icon, color = 'blue', change, changeType, suffix = '' }) => {
  const scheme = colorSchemes[color] || colorSchemes.blue;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className={clsx('w-10 h-10 rounded-lg flex items-center justify-center', scheme.icon)}>
          {Icon && <Icon className="w-5 h-5" />}
        </div>
      </div>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-3xl font-bold text-gray-900">
            {value ?? '—'}{suffix}
          </p>
          {change !== undefined && (
            <div className="flex items-center gap-1 mt-1">
              <span
                className={clsx(
                  'text-xs font-medium',
                  changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                )}
              >
                {changeType === 'increase' ? '↑' : '↓'} {Math.abs(change)}%
              </span>
              <span className="text-xs text-gray-400">vs last month</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
