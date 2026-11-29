import React from 'react';
import { CheckCircle2, Clock, XCircle, ArrowRight } from 'lucide-react';
import { formatDatetime } from '../../utils/helpers';
import StatusBadge from './StatusBadge';

const ApplicationTimeline = ({ history = [] }) => {
  if (!history || history.length === 0) {
    return <p className="text-xs text-gray-400">No status updates recorded yet.</p>;
  }

  return (
    <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-200">
      {history.map((item, idx) => {
        const isLatest = idx === history.length - 1;
        const isRejected = item.status === 'rejected';
        const isSelected = item.status === 'selected';

        return (
          <div key={idx} className="relative group">
            {/* Timeline node */}
            <div
              className={`absolute -left-6 top-1 w-5 h-5 rounded-full flex items-center justify-center ring-4 ring-white ${
                isSelected
                  ? 'bg-success-600 text-white'
                  : isRejected
                  ? 'bg-danger-600 text-white'
                  : isLatest
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 text-gray-500'
              }`}
            >
              {isSelected ? (
                <CheckCircle2 className="w-3 h-3" />
              ) : isRejected ? (
                <XCircle className="w-3 h-3" />
              ) : (
                <Clock className="w-3 h-3" />
              )}
            </div>

            {/* Content */}
            <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
              <div className="flex items-center justify-between gap-2 mb-1">
                <StatusBadge status={item.status} />
                <span className="text-[11px] text-gray-400">
                  {formatDatetime(item.changedAt)}
                </span>
              </div>
              {item.note && (
                <p className="text-xs text-gray-600 mt-1 italic">
                  "{item.note}"
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ApplicationTimeline;
