import React, { useState } from 'react';
import { Building2, Calendar, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';
import StatusBadge from './StatusBadge';
import ApplicationTimeline from './ApplicationTimeline';
import { formatDate } from '../../utils/helpers';

const ApplicationCard = ({ application, onWithdraw }) => {
  const [showTimeline, setShowTimeline] = useState(false);
  const canWithdraw = !['shortlisted', 'selected', 'rejected', 'withdrawn'].includes(
    application.status
  );

  return (
    <div className="card hover:border-gray-200 transition-all">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Info */}
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-primary-600 font-bold text-lg overflow-hidden flex-shrink-0">
            {application.job?.company?.logoUrl ? (
              <img
                src={application.job.company.logoUrl}
                alt={application.job?.company?.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <Building2 className="w-6 h-6 text-gray-400" />
            )}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-base">
              {application.job?.title || 'Job Title'}
            </h3>
            <p className="text-sm text-gray-500 font-medium">
              {application.job?.company?.name || 'Company Name'}
            </p>
            <div className="flex items-center gap-3 text-xs text-gray-400 mt-2">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                Applied {formatDate(application.appliedAt)}
              </span>
              <span>•</span>
              <span className="capitalize">{application.job?.jobType?.replace('_', ' ')}</span>
            </div>
          </div>
        </div>

        {/* Status & Actions */}
        <div className="flex items-center gap-3 self-end md:self-center">
          <StatusBadge status={application.status} />

          <button
            onClick={() => setShowTimeline(!showTimeline)}
            className="btn-secondary text-xs py-1.5 px-2.5"
          >
            {showTimeline ? 'Hide History' : 'Track Status'}
            {showTimeline ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>

          {canWithdraw && onWithdraw && (
            <button
              onClick={() => onWithdraw(application._id)}
              className="btn-danger text-xs py-1.5 px-2.5"
            >
              Withdraw
            </button>
          )}
        </div>
      </div>

      {/* Expanded Timeline */}
      {showTimeline && (
        <div className="mt-5 pt-5 border-t border-gray-100">
          <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-4">
            Application Progress Timeline
          </h4>
          <ApplicationTimeline history={application.statusHistory} />
        </div>
      )}
    </div>
  );
};

export default ApplicationCard;
