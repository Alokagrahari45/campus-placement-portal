import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { jobService } from '../../services/job.service';
import { CardSkeleton } from '../../components/common/LoadingSkeleton';
import toast from 'react-hot-toast';

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await jobService.getById(id);
        const j = res.data?.data || res.data;
        reset({
          title: j.title,
          jobType: j.jobType,
          workMode: j.workMode,
          location: j.location,
          salaryMin: j.salaryMin,
          salaryMax: j.salaryMax,
          stipend: j.stipend,
          minCgpa: j.minCgpa,
          graduationYear: j.graduationYear,
          backlogs: j.backlogs,
          openings: j.openings,
          requiredSkills: (j.requiredSkills || []).join(', '),
          eligibleBranches: (j.eligibleBranches || []).join(', '),
          description: j.description,
        });
      } catch {
        toast.error('Failed to load job details');
        navigate('/recruiter/jobs');
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id, reset, navigate]);

  const onSubmit = async (formData) => {
    setSaving(true);
    try {
      const payload = {
        ...formData,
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
      };

      await jobService.update(id, payload);
      toast.success('Job details updated successfully');
      navigate('/recruiter/jobs');
    } catch (err) {
      toast.error('Failed to update job');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <CardSkeleton className="max-w-3xl mx-auto" />;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="page-title">Edit Job Listing</h1>
        <p className="text-xs text-gray-500 mt-1">Update parameters for this requisition</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="card space-y-4">
        <div>
          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
            Job Title
          </label>
          <input type="text" {...register('title', { required: true })} className="input-field text-xs" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Job Type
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
              Location
            </label>
            <input type="text" {...register('location')} className="input-field text-xs" />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
            Required Skills (Comma separated)
          </label>
          <input type="text" {...register('requiredSkills')} className="input-field text-xs" />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
            Description
          </label>
          <textarea rows={4} {...register('description', { required: true })} className="input-field text-xs" />
        </div>

        <button type="submit" disabled={saving} className="btn-primary text-xs py-2 px-5">
          {saving ? 'Saving...' : 'Update Job'}
        </button>
      </form>
    </div>
  );
};

export default EditJob;
