
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Briefcase,
  IndianRupee,
  Clock,
  Bookmark,
  Calendar,
  ExternalLink,
  CheckCircle,
} from 'lucide-react';
import Badge from '../common/Badge';
import EligibilityBadge from './EligibilityBadge';
import { formatSalary, formatStipend, daysUntil } from '../../utils/helpers';

const JobCard = ({
  job,
  onBookmark,
  isBookmarked = false,
  showEligibility = false,
  eligibilityData = null,
}) => {
  const [imgError, setImgError] = useState(false);
  const daysLeft = daysUntil(job.deadline);
  const isInternship = job.jobType === 'internship';

  const companyInitials =
    typeof job.company?.name === 'string'
      ? job.company.name.slice(0, 2).toUpperCase()
      : 'CO';

  const requiredSkills = Array.isArray(job.requiredSkills)
    ? job.requiredSkills
    : [];

  return (
    <div className="card hover:shadow-lg transition-all duration-200 flex flex-col justify-between group border-gray-100 hover:border-primary-200 bg-white">
      <div>
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 flex items-center justify-center text-primary-700 font-bold text-base overflow-hidden flex-shrink-0 shadow-sm">
              {job.company?.logoUrl && !imgError ? (
                <img
                  src={job.company.logoUrl}
                  alt={job.company?.name}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-contain p-1"
                />
              ) : (
                <span className="tracking-wider">{companyInitials}</span>
              )}
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-1 text-sm sm:text-base">
                {job.title}
              </h3>

              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-xs text-gray-600 font-medium truncate max-w-[150px]">
                  {job.company?.name || 'Company'}
                </span>

                {job.applyUrl && (
                  <span className="inline-flex items-center text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded font-medium border border-emerald-200/60">
                    <CheckCircle className="w-2.5 h-2.5 mr-0.5 text-emerald-600" />
                    Verified
                  </span>
                )}
              </div>
            </div>
          </div>

          {onBookmark && (
            <button
              onClick={() => onBookmark(job._id)}
              className={`p-2 rounded-lg transition-colors ${
                isBookmarked
                  ? 'text-primary-600 bg-primary-50 ring-1 ring-primary-200'
                  : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
              }`}
              title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Job'}
            >
              <Bookmark
                className={`w-4 h-4 ${isBookmarked ? 'fill-primary-600' : ''}`}
              />
            </button>
          )}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Badge variant={isInternship ? 'purple' : 'primary'} size="sm">
            {isInternship ? 'Internship' : 'Full-Time'}
          </Badge>

          <Badge variant="info" size="sm">
            {job.workMode?.replace('_', ' ') || 'Hybrid'}
          </Badge>

          {daysLeft > 0 && daysLeft <= 10 && (
            <Badge variant="warning" size="sm">
              <Clock className="w-3 h-3 mr-1" />
              {daysLeft}d left
            </Badge>
          )}

          {showEligibility && eligibilityData && (
            <EligibilityBadge
              eligible={eligibilityData.eligible}
              reasons={eligibilityData.reasons}
            />
          )}
        </div>

        {/* Meta info */}
        <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 mb-4 py-2.5 border-y border-gray-100">
          <div className="flex items-center gap-1.5 truncate">
            <MapPin className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
            <span className="truncate">
              {job.location || 'Pan India'}
            </span>
          </div>

          <div className="flex items-center gap-1.5 truncate">
            <IndianRupee className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
            <span className="truncate font-semibold text-gray-800">
              {isInternship
                ? formatStipend(job.stipend)
                : formatSalary(job.salaryMin, job.salaryMax)}
            </span>
          </div>

          <div className="flex items-center gap-1.5 truncate">
            <Briefcase className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
            <span>
              Min CGPA:{' '}
              <strong className="text-gray-700">
                {job.minCgpa ? `${job.minCgpa}+` : 'Any'}
              </strong>
            </span>
          </div>

          <div className="flex items-center gap-1.5 truncate">
            <Calendar className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
            <span>
              Batch{' '}
              <strong className="text-gray-700">
                {job.graduationYear || 'All'}
              </strong>
            </span>
          </div>
        </div>

        {/* Required Skills */}
        {requiredSkills.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-md text-[11px] font-medium">
              {requiredSkills.slice(0, 3).join(', ')}
            </span>

            {requiredSkills.length > 3 && (
              <span className="text-xs text-gray-400">
                +{requiredSkills.length - 3} more
              </span>
            )}
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="pt-2 flex items-center gap-2">
        <Link
          to={`/student/jobs/${job._id}`}
          className="btn-primary flex-1 justify-center text-xs py-2"
        >
          View Details
        </Link>

        {job.applyUrl && (
          <a
            href={job.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline text-xs py-2 px-3 flex items-center gap-1 text-primary-600 border-primary-300 hover:bg-primary-50"
            title="Open official company career application page"
          >
            Apply <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>
    </div>
  );
};

export default JobCard;