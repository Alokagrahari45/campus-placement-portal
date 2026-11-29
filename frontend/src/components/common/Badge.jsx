import clsx from 'clsx';

const variantMap = {
  success: 'bg-success-50 text-success-600 border border-success-500/20',
  warning: 'bg-warning-50 text-warning-600 border border-warning-500/20',
  danger: 'bg-danger-50 text-danger-600 border border-danger-500/20',
  info: 'bg-primary-50 text-primary-600 border border-primary-500/20',
  default: 'bg-gray-100 text-gray-600 border border-gray-200',
  purple: 'bg-purple-50 text-purple-600 border border-purple-200',
};

const sizeMap = {
  sm: 'text-xs px-2 py-0.5',
  md: 'text-xs px-2.5 py-1',
  lg: 'text-sm px-3 py-1',
};

const Badge = ({ variant = 'default', size = 'md', children, className }) => {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 font-medium rounded-full',
        variantMap[variant] || variantMap.default,
        sizeMap[size] || sizeMap.md,
        className
      )}
    >
      {children}
    </span>
  );
};

export default Badge;
