import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { studentService } from '../../services/student.service';
import useAuth from '../../hooks/useAuth';
import ProfileCard from '../../components/profile/ProfileCard';
import SkillsEditor from '../../components/profile/SkillsEditor';
import ProjectForm from '../../components/profile/ProjectForm';
import ResumeUpload from '../../components/profile/ResumeUpload';
import { CardSkeleton } from '../../components/common/LoadingSkeleton';
import toast from 'react-hot-toast';

const StudentProfilePage = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('personal');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const res = await studentService.getProfile();
      const p = res.data?.data;
      setProfile(p);
      reset({
        branch: p?.branch || 'Computer Science',
        currentSemester: p?.currentSemester || 7,
        cgpa: p?.cgpa || 8.0,
        graduationYear: p?.graduationYear || 2025,
        backlogs: p?.backlogs || 0,
        linkedinUrl: p?.linkedinUrl || '',
        githubUrl: p?.githubUrl || '',
        phone: p?.phone || '',
      });
    } catch (err) {
      toast.error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const onSaveProfile = async (formData) => {
    setSaving(true);
    try {
      const payload = {
        ...profile,
        ...formData,
        cgpa: parseFloat(formData.cgpa),
        currentSemester: parseInt(formData.currentSemester),
        graduationYear: parseInt(formData.graduationYear),
        backlogs: parseInt(formData.backlogs),
      };
      const res = await studentService.updateProfile(payload);
      setProfile(res.data?.data || payload);
      toast.success('Profile updated successfully');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleSkillsChange = async (newSkills) => {
    try {
      await studentService.updateProfile({ ...profile, skills: newSkills });
      setProfile((prev) => ({ ...prev, skills: newSkills }));
      toast.success('Skills updated');
    } catch {
      toast.error('Failed to update skills');
    }
  };

  const handleProjectsChange = async (newProjects) => {
    try {
      await studentService.updateProfile({ ...profile, projects: newProjects });
      setProfile((prev) => ({ ...prev, projects: newProjects }));
      toast.success('Projects updated');
    } catch {
      toast.error('Failed to update projects');
    }
  };

  const handleResumeUploaded = async (formData) => {
    const res = await studentService.uploadResume(formData);
    setProfile(res.data?.data || profile);
    fetchProfile();
  };

  if (loading) return <CardSkeleton className="max-w-4xl mx-auto" />;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="page-title">Candidate Profile</h1>
        <p className="text-xs text-gray-500 mt-1">
          Keep your academic parameters and project portfolio verified for campus placement drives
        </p>
      </div>

      {/* Profile Overview Card */}
      <ProfileCard user={user} profile={profile} />

      {/* Tabs */}
      <div className="card space-y-6">
        <div className="flex border-b border-gray-100 gap-6 text-xs font-semibold">
          {['personal', 'skills', 'projects', 'resume'].map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`pb-3 capitalize transition-colors ${
                activeTab === t
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              {t} Details
            </button>
          ))}
        </div>

        {activeTab === 'personal' && (
          <form onSubmit={handleSubmit(onSaveProfile)} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Academic Branch
                </label>
                <input
                  type="text"
                  {...register('branch', { required: 'Branch required' })}
                  className="input-field text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Current Semester
                </label>
                <input
                  type="number"
                  {...register('currentSemester', { min: 1, max: 10 })}
                  className="input-field text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Cumulative CGPA (0 - 10)
                </label>
                <input
                  type="number"
                  step="0.01"
                  {...register('cgpa', { min: 0, max: 10 })}
                  className="input-field text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Active Backlogs
                </label>
                <input
                  type="number"
                  {...register('backlogs', { min: 0 })}
                  className="input-field text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Graduation Year
                </label>
                <input
                  type="number"
                  {...register('graduationYear')}
                  className="input-field text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Phone Number
                </label>
                <input
                  type="text"
                  placeholder="+91 9876543210"
                  {...register('phone')}
                  className="input-field text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  LinkedIn Profile URL
                </label>
                <input
                  type="url"
                  placeholder="https://linkedin.com/in/username"
                  {...register('linkedinUrl')}
                  className="input-field text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  GitHub Profile URL
                </label>
                <input
                  type="url"
                  placeholder="https://github.com/username"
                  {...register('githubUrl')}
                  className="input-field text-xs"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="btn-primary text-xs py-2 px-5"
            >
              {saving ? 'Saving Changes...' : 'Save Profile Details'}
            </button>
          </form>
        )}

        {activeTab === 'skills' && (
          <SkillsEditor skills={profile?.skills || []} onChange={handleSkillsChange} />
        )}

        {activeTab === 'projects' && (
          <ProjectForm projects={profile?.projects || []} onChange={handleProjectsChange} />
        )}

        {activeTab === 'resume' && (
          <ResumeUpload
            currentResumeUrl={profile?.resumeUrl}
            originalName={profile?.resumeOriginalName}
            onUpload={handleResumeUploaded}
          />
        )}
      </div>
    </div>
  );
};

export default StudentProfilePage;
