import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { jobService } from '../../services/job.service';
import useAuth from '../../hooks/useAuth';
import toast from 'react-hot-toast';

const CreateJob = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: '',
      jobType: 'full_time',
      workMode: 'hybrid',
      location: 'Bangalore, India',
      salaryMin: 800000,
      salaryMax: 1500000,
      stipend: 40000,
      minCgpa: 7.0,
      graduationYear: 2025,
      backlogs: 0,
      openings: 5,
      deadline: '',
      requiredSkills: 'React, Node.js, MongoDB, JavaScript',
      eligibleBranches: 'CSE, IT, ECE',
      selectionProcess: 'Online Test, Technical Round, HR Discussion',
      description: '',
    },
  });

  const jobType = watch('jobType');

  const onSubmit = async (formData) => {
    setLoading(true);
    try {
      const payload = {
        ...formData,
        company: user?.recruiterProfile?.company || user?._id, // Will link recruiter's company on server
        salaryMin: formData.salaryMin ? Number(formData.salaryMin) : undefined,
        salaryMax: formData.salaryMax ? Number(formData.salaryMax) : undefined,
        stipend: formData.stipend ? Number(formData.stipend) : undefined,
        minCgpa: formData.minCgpa ? Number(formData.minCgpa) : 0,
        graduationYear: formData.graduationYear ? Number(formData.graduationYear) : undefined,
        backlogs: formData.backlogs !== undefined ? Number(formData.backlogs) : 0,
        openings: formData.openings ? Number(formData.openings) : 1,
        requiredSkills: formData.requiredSkills
          ? formData.requiredSkills.split(',').map((s) => s.trim())
          : [],
        eligibleBranches: formData.eligibleBranches
          ? formData.eligibleBranches.split(',').map((s) => s.trim())
          : [],
        selectionProcess: formData.selectionProcess
          ? formData.selectionProcess.split(',').map((s) => s.trim())
          : [],
      };

      await jobService.create(payload);
      toast.success('Job submitted for Placement Officer approval!');
      navigate('/recruiter/jobs');
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Failed to post job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="page-title">Post New Job Opening</h1>
        <p className="text-xs text-gray-500 mt-1">
          Specify exact eligibility criteria and job expectations for automated screening
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="card space-y-6">
        {/* Basic Info */}
        <div className="space-y-4">
          <h3 className="section-title text-sm border-b border-gray-100 pb-2">
            Basic Requisition Details
          </h3>
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Position Title *
            </label>
            <input
              type="text"
              placeholder="e.g. Software Development Engineer - I"
              {...register('title', { required: 'Job title is required' })}
              className="input-field text-xs"
            />
            {errors.title && (
              <p className="text-xs text-danger-500 mt-1">{errors.title.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Opportunity Type
              </label>
              <select {...register('jobType')} className="input-field text-xs">
                <option value="full_time">Full Time</option>
                <option value="internship">Internship</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Work Mode
              </label>
              <select {...register('workMode')} className="input-field text-xs">
                <option value="hybrid">Hybrid</option>
                <option value="remote">Remote</option>
                <option value="on_site">On-Site</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Base Location
              </label>
              <input
                type="text"
                placeholder="e.g. Bangalore, Hyderabad"
                {...register('location')}
                className="input-field text-xs"
              />
            </div>
          </div>
        </div>

        {/* Compensation */}
        <div className="space-y-4">
          <h3 className="section-title text-sm border-b border-gray-100 pb-2">
            Compensation Package
          </h3>
          {jobType === 'full_time' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Minimum CTC (₹ / Annum)
                </label>
                <input
                  type="number"
                  placeholder="800000"
                  {...register('salaryMin')}
                  className="input-field text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Maximum CTC (₹ / Annum)
                </label>
                <input
                  type="number"
                  placeholder="1400000"
                  {...register('salaryMax')}
                  className="input-field text-xs"
                />
              </div>
            </div>
          ) : (
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Monthly Stipend (₹ / Month)
              </label>
              <input
                type="number"
                placeholder="40000"
                {...register('stipend')}
                className="input-field text-xs"
              />
            </div>
          )}
        </div>

        {/* Screening Criteria */}
        <div className="space-y-4">
          <h3 className="section-title text-sm border-b border-gray-100 pb-2">
            Eligibility & Automated Screening Criteria
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Min CGPA
              </label>
              <input
                type="number"
                step="0.1"
                placeholder="7.5"
                {...register('minCgpa')}
                className="input-field text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Graduation Year
              </label>
              <input
                type="number"
                placeholder="2025"
                {...register('graduationYear')}
                className="input-field text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Max Backlogs
              </label>
              <input
                type="number"
                placeholder="0"
                {...register('backlogs')}
                className="input-field text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Total Openings
              </label>
              <input
                type="number"
                placeholder="5"
                {...register('openings')}
                className="input-field text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Eligible Branches (Comma separated)
              </label>
              <input
                type="text"
                placeholder="CSE, IT, ECE"
                {...register('eligibleBranches')}
                className="input-field text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Application Deadline *
              </label>
              <input
                type="date"
                {...register('deadline', { required: 'Deadline is required' })}
                className="input-field text-xs"
              />
              {errors.deadline && (
                <p className="text-xs text-danger-500 mt-1">{errors.deadline.message}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Required Skills (Comma separated)
            </label>
            <input
              type="text"
              placeholder="React, Node.js, MongoDB, AWS"
              {...register('requiredSkills')}
              className="input-field text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Selection Rounds (Comma separated)
            </label>
            <input
              type="text"
              placeholder="Online Coding Test, Tech Round 1, Managerial Round, HR"
              {...register('selectionProcess')}
              className="input-field text-xs"
            />
          </div>
        </div>

        {/* Detailed Description */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
            Job Description & Responsibilities *
          </label>
          <textarea
            rows={5}
            placeholder="Outline daily duties, technical stacks, expected deliverables, and perks..."
            {...register('description', {
              required: 'Description required',
              minLength: { value: 20, message: 'Minimum 20 characters' },
            })}
            className="input-field text-xs"
          />
          {errors.description && (
            <p className="text-xs text-danger-500">{errors.description.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full justify-center py-2.5 text-sm shadow-md"
        >
          {loading ? 'Submitting Requisition...' : 'Publish Opening for Approval'}
        </button>
      </form>
    </div>
  );
};

export default CreateJob;
