import clsx from 'clsx';

// Card skeleton
export const CardSkeleton = ({ className }) => (
  <div className={clsx('bg-white rounded-xl shadow-sm border border-gray-100 p-6 animate-pulse', className)}>
    <div className="flex items-center justify-between mb-4">
      <div className="h-4 bg-gray-200 rounded w-24" />
      <div className="w-10 h-10 bg-gray-200 rounded-lg" />
    </div>
    <div className="h-8 bg-gray-200 rounded w-20 mb-2" />
    <div className="h-3 bg-gray-200 rounded w-32" />
  </div>
);

// Table row skeleton
export const TableRowSkeleton = ({ cols = 5 }) => (
  <tr className="animate-pulse">
    {Array.from({ length: cols }).map((_, i) => (
      <td key={i} className="px-6 py-4">
        <div className="h-4 bg-gray-200 rounded w-full" />
      </td>
    ))}
  </tr>
);

// Job card skeleton
export const JobCardSkeleton = () => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 animate-pulse">
    <div className="flex items-start gap-3 mb-4">
      <div className="w-12 h-12 bg-gray-200 rounded-xl flex-shrink-0" />
      <div className="flex-1">
        <div className="h-5 bg-gray-200 rounded w-3/4 mb-2" />
        <div className="h-4 bg-gray-200 rounded w-1/2" />
      </div>
    </div>
    <div className="space-y-2 mb-4">
      <div className="h-3 bg-gray-200 rounded w-full" />
      <div className="h-3 bg-gray-200 rounded w-5/6" />
    </div>
    <div className="flex gap-2 mb-4">
      <div className="h-6 bg-gray-200 rounded-full w-20" />
      <div className="h-6 bg-gray-200 rounded-full w-16" />
    </div>
    <div className="h-9 bg-gray-200 rounded-lg w-full" />
  </div>
);

// Profile skeleton
export const ProfileSkeleton = () => (
  <div className="animate-pulse space-y-6">
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 bg-gray-200 rounded-full" />
        <div>
          <div className="h-6 bg-gray-200 rounded w-40 mb-2" />
          <div className="h-4 bg-gray-200 rounded w-28" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i}>
            <div className="h-3 bg-gray-200 rounded w-20 mb-2" />
            <div className="h-9 bg-gray-200 rounded" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Spinner
export const LoadingSpinner = ({ size = 'md', className }) => {
  const sizeMap = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' };
  return (
    <div
      className={clsx(
        'border-2 border-primary-200 border-t-primary-600 rounded-full animate-spin',
        sizeMap[size],
        className
      )}
    />
  );
};

export default { CardSkeleton, TableRowSkeleton, JobCardSkeleton, ProfileSkeleton, LoadingSpinner };
