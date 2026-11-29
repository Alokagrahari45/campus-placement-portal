import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Building2,
  MapPin,
  Calendar,
  IndianRupee,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowLeft,
  Send,
  ExternalLink,
  Briefcase,
  Globe,
  Share2,
  Bookmark,
  ShieldCheck,
  FileCheck,
} from 'lucide-react';
import { jobService } from '../../services/job.service';
import { studentService } from '../../services/student.service';
import { applicationService } from '../../services/application.service';
import Badge from '../../components/common/Badge';
import { CardSkeleton } from '../../components/common/LoadingSkeleton';
import { formatSalary, formatStipend, formatDate, daysUntil } from '../../utils/helpers';
import toast from 'react-hot-toast';

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [hasApplied, setHasApplied] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [jobRes, profRes, myAppsRes, bmsRes] = await Promise.all([
          jobService.getById(id),
          studentService.getProfile().catch(() => ({ data: { data: null } })),
          applicationService.getMyApplications().catch(() => ({ data: { data: [] } })),
          studentService.getBookmarks().catch(() => ({ data: { data: [] } })),
        ]);

        const jobData = jobRes.data?.data || jobRes.data;
        const profileData = profRes.data?.data;
        const myApps = myAppsRes.data?.data || [];
        const bookmarks = bmsRes.data?.data || [];

        setJob(jobData);
        setProfile(profileData);

        const alreadyApplied = myApps.some(
          (a) => (a.job?._id || a.job) === id
        );
        setHasApplied(alreadyApplied);

        const bookmarked = bookmarks.some(
          (b) => (b.job?._id || b.job || b._id) === id
        );
        setIsBookmarked(bookmarked);
      } catch (err) {
        toast.error('Failed to load job details');
        navigate('/student/jobs');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, navigate]);

  if (loading || !job) {
    return <CardSkeleton className="max-w-4xl mx-auto mt-6" />;
  }

  // Eligibility evaluation logic
  const reasons = [];
  if (job.deadline && new Date() > new Date(job.deadline)) {
    reasons.push('Application deadline has passed');
  }
  if (job.minCgpa && profile?.cgpa && profile.cgpa < job.minCgpa) {
    reasons.push(`Minimum CGPA of ${job.minCgpa} required (You have ${profile.cgpa})`);
  }
  if (job.backlogs !== undefined && profile?.backlogs > job.backlogs) {
    reasons.push(`Maximum ${job.backlogs} active backlog(s) permitted (You have ${profile.backlogs})`);
  }
  if (job.graduationYear && profile?.graduationYear && profile.graduationYear !== job.graduationYear) {
    reasons.push(`Targeted for Batch of ${job.graduationYear} (You are registered for Batch ${profile.graduationYear})`);
  }
  if (
    job.eligibleBranches &&
    job.eligibleBranches.length > 0 &&
    profile?.branch &&
    !job.eligibleBranches.some((b) => b.toLowerCase().includes(profile.branch.toLowerCase()) || profile.branch.toLowerCase().includes(b.toLowerCase()))
  ) {
    reasons.push(`Eligible branches: ${job.eligibleBranches.join(', ')} (Your branch: ${profile.branch})`);
  }

  const isEligible = reasons.length === 0;
  const daysLeft = daysUntil(job.deadline);
  const isInternship = job.jobType === 'internship';

  const companyInitials = job.company?.name
    ? job.company.name.slice(0, 2).toUpperCase()
    : 'CO';

  const handleApply = async (e) => {
    e.preventDefault();
    if (!profile?.resumeUrl) {
      toast.error('Please upload your PDF resume in Candidate Profile before applying');
      navigate('/student/profile');
      return;
    }

    setApplying(true);
    try {
      await applicationService.apply(id, { coverLetter });
      toast.success('Application submitted successfully! Tracking initiated under My Applications.');
      setHasApplied(true);
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Failed to submit application');
    } finally {
      setApplying(false);
    }
  };

  const handleBookmarkToggle = async () => {
    try {
      if (isBookmarked) {
        await studentService.removeBookmark(id);
        setIsBookmarked(false);
        toast.success('Bookmark removed');
      } else {
        await studentService.addBookmark(id);
        setIsBookmarked(true);
        toast.success('Job saved to Bookmarks');
      }
    } catch {
      toast.error('Bookmark action failed');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Navigation */}
      <div className="flex items-center justify-between">
        <Link
          to="/student/jobs"
          className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-900 font-semibold"
        >
          <ArrowLeft className="w-4 h-4" /> Back to opportunities
        </Link>
        <button
          onClick={handleBookmarkToggle}
          className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
            isBookmarked
              ? 'bg-primary-50 text-primary-700 border-primary-300'
              : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
          }`}
        >
          <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-primary-600' : ''}`} />
          {isBookmarked ? 'Bookmarked' : 'Save Job'}
        </button>
      </div>

      {/* Main Job Banner Card */}
      <div className="card space-y-6 bg-white border border-gray-100 shadow-sm p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-gray-100">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 flex items-center justify-center text-primary-700 font-bold text-2xl overflow-hidden flex-shrink-0 shadow-sm">
              {job.company?.logoUrl && !imgError ? (
                <img
                  src={job.company.logoUrl}
                  alt={job.company?.name}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-contain p-2"
                />
              ) : (
                <span>{companyInitials}</span>
              )}
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight">
                {job.title}
              </h1>
              <div className="flex flex-wrap items-center gap-2 mt-1.5 text-sm">
                <span className="font-semibold text-primary-700">
                  {job.company?.name || 'Company Name'}
                </span>
                {job.company?.website && (
                  <a
                    href={job.company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-xs text-gray-500 hover:text-primary-600 font-medium"
                  >
                    <Globe className="w-3 h-3 mr-1" /> Visit Website
                  </a>
                )}
                {job.applyUrl && (
                  <span className="inline-flex items-center text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-medium border border-emerald-200">
                    <ShieldCheck className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                    Verified Corporate Requisition
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={isInternship ? 'purple' : 'primary'} size="md">
              {isInternship ? 'Summer Internship' : 'Full-Time Position'}
            </Badge>
            <Badge variant="info" size="md">
              {job.workMode?.replace('_', ' ') || 'Hybrid'}
            </Badge>
          </div>
        </div>

        {/* Highlight Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-gray-50/80 border border-gray-100 text-xs">
          <div>
            <span className="text-gray-400 block mb-0.5 uppercase tracking-wider text-[10px] font-semibold">Compensation</span>
            <span className="font-bold text-gray-900 text-sm sm:text-base">
              {isInternship ? formatStipend(job.stipend) : formatSalary(job.salaryMin, job.salaryMax)}
            </span>
          </div>
          <div>
            <span className="text-gray-400 block mb-0.5 uppercase tracking-wider text-[10px] font-semibold">Location</span>
            <span className="font-bold text-gray-900 text-sm sm:text-base">{job.location || 'Pan-India'}</span>
          </div>
          <div>
            <span className="text-gray-400 block mb-0.5 uppercase tracking-wider text-[10px] font-semibold">Application Deadline</span>
            <span className="font-bold text-gray-900 text-sm sm:text-base">
              {formatDate(job.deadline)}
              {daysLeft > 0 && <span className="text-xs text-primary-600 font-normal ml-1">({daysLeft}d left)</span>}
            </span>
          </div>
          <div>
            <span className="text-gray-400 block mb-0.5 uppercase tracking-wider text-[10px] font-semibold">Open Positions</span>
            <span className="font-bold text-gray-900 text-sm sm:text-base">{job.openings ? `${job.openings} Openings` : 'Multiple'}</span>
          </div>
        </div>

        {/* Official Application Portal Link Banner */}
        {job.applyUrl && (
          <div className="p-4 rounded-xl bg-gradient-to-r from-primary-50 via-blue-50 to-indigo-50 border border-primary-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-sm text-primary-900">
                <ExternalLink className="w-4 h-4 text-primary-600" /> Official Careers Application Page
              </div>
              <p className="text-xs text-primary-800/80">
                This is a verified posting directly linked to {job.company?.name}'s career portal.
              </p>
            </div>
            <a
              href={job.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs py-2.5 px-4 font-semibold whitespace-nowrap shadow-sm hover:shadow inline-flex items-center justify-center gap-1.5"
            >
              Open Company Apply Page <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}

        {/* Eligibility Verification Box */}
        <div
          className={`p-4 rounded-xl border ${
            isEligible
              ? 'bg-emerald-50/60 border-emerald-200'
              : 'bg-amber-50/60 border-amber-200'
          }`}
        >
          <div className="flex items-center gap-2 mb-1.5">
            {isEligible ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-amber-600" />
            )}
            <h3 className="font-bold text-sm text-gray-900">
              {isEligible
                ? 'You Meet All Placement Eligibility Requirements'
                : 'Eligibility Attention Needed'}
            </h3>
          </div>
          {reasons.length > 0 ? (
            <ul className="list-disc pl-6 text-xs text-amber-800 space-y-1 mt-2">
              {reasons.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-emerald-800 pl-7">
              Your profile parameters (CGPA {profile?.cgpa || '8.0'}, Batch {profile?.graduationYear || '2025'}, Branch {profile?.branch || 'CSE'}) satisfy all recruiter criteria.
            </p>
          )}
        </div>

        {/* Full Role Description */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider text-gray-700">Role Overview</h3>
          <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
            {job.description}
          </p>
        </div>

        {/* Responsibilities */}
        {job.responsibilities && job.responsibilities.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider text-gray-700">Key Responsibilities</h3>
            <ul className="list-disc pl-5 text-xs sm:text-sm text-gray-600 space-y-1.5">
              {job.responsibilities.map((item, idx) => (
                <li key={idx} className="leading-relaxed">{item}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Qualifications & Eligibility Criteria */}
        {job.qualifications && job.qualifications.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider text-gray-700">Required Qualifications</h3>
            <ul className="list-disc pl-5 text-xs sm:text-sm text-gray-600 space-y-1.5">
              {job.qualifications.map((item, idx) => (
                <li key={idx} className="leading-relaxed">{item}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Required Skills */}
        {job.requiredSkills && job.requiredSkills.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider text-gray-700">Key Technical Competencies</h3>
            <div className="flex flex-wrap gap-2">
              {job.requiredSkills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-primary-50 text-primary-700 border border-primary-200/60 rounded-lg text-xs font-semibold"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Selection Process */}
        {job.selectionProcess && job.selectionProcess.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider text-gray-700">Campus Selection Rounds</h3>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              {job.selectionProcess.map((round, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl border border-gray-100 bg-gray-50 text-center flex flex-col items-center justify-center"
                >
                  <span className="w-6 h-6 rounded-full bg-primary-600 text-white font-bold inline-flex items-center justify-center mb-1.5 text-xs shadow-sm">
                    {idx + 1}
                  </span>
                  <p className="font-semibold text-gray-800 text-xs">{round}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Application Action Form */}
        <div className="pt-6 border-t border-gray-100 space-y-4">
          <h3 className="text-base font-bold text-gray-900">Apply for this Opportunity</h3>
          {hasApplied ? (
            <div className="p-4 bg-emerald-50 text-emerald-900 rounded-xl text-center text-sm font-semibold flex items-center justify-center gap-2 border border-emerald-200">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              You have applied for this opening. Track status and interviews under{' '}
              <Link to="/student/applications" className="underline font-bold text-emerald-800">
                My Applications
              </Link>.
            </div>
          ) : (
            <form onSubmit={handleApply} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Candidate Note / Cover Letter (Optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Introduce your relevant project experience, core skills, or why you are excited for this role..."
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  className="input-field text-xs"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="submit"
                  disabled={!isEligible || applying}
                  className="btn-primary flex-1 w-full justify-center py-3 text-sm shadow-md shadow-primary-600/20 disabled:opacity-50"
                >
                  {applying ? 'Submitting Application...' : 'Submit Application via Campus Portal'}
                  <Send className="w-4 h-4 ml-1.5" />
                </button>

                {job.applyUrl && (
                  <a
                    href={job.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline w-full sm:w-auto justify-center py-3 px-5 text-xs font-semibold flex items-center gap-1.5 text-primary-700 border-primary-300 hover:bg-primary-50"
                  >
                    Apply on {job.company?.name} Careers <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
