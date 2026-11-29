import clsx from 'clsx';
import { getInitials } from '../../utils/helpers';

const sizeMap = {
  sm: 'w-7 h-7 text-xs',
  md: 'w-9 h-9 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-xl',
};

const colorMap = [
  'bg-primary-600',
  'bg-secondary-600',
  'bg-success-600',
  'bg-warning-600',
  'bg-danger-600',
];

const Avatar = ({ name, src, size = 'md', className }) => {
  const colorIndex = name ? name.charCodeAt(0) % colorMap.length : 0;

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={clsx('rounded-full object-cover flex-shrink-0', sizeMap[size], className)}
      />
    );
  }

  return (
    <div
      className={clsx(
        'rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0',
        colorMap[colorIndex],
        sizeMap[size],
        className
      )}
    >
      {getInitials(name)}
    </div>
  );
};

export default Avatar;
