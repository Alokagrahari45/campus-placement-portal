import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { interviewService } from '../../services/interview.service';
import { Calendar, Video, Clock, Plus, ExternalLink } from 'lucide-react';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import { CardSkeleton } from '../../components/common/LoadingSkeleton';
import { formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

const RecruiterInterviews = () => {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const fetchInterviews = async () => {
    setLoading(true);
    try {
      const res = await interviewService.getAll ? interviewService.getAll() : interviewService.getRecruiterInterviews();
      setInterviews(res.data?.data || []);
    } catch {
      toast.error('Failed to load interview list');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInterviews();
  }, []);

  const onSchedule = async (formData) => {
    try {
      await interviewService.schedule(formData);
      toast.success('Interview scheduled and candidate notified!');
      setShowModal(false);
      reset();
      fetchInterviews();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to schedule');
    }
  };

  if (loading) return <CardSkeleton className="max-w-4xl mx-auto" />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Candidate Interview Calendar</h1>
          <p className="text-xs text-gray-500 mt-1">
            Organize video and offline evaluation rounds
          </p>
        </div>
      </div>

      {interviews.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={Calendar}
            title="No scheduled interviews"
            description="Interviews you schedule directly with candidates will show here."
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {interviews.map((item) => (
            <div key={item._id} className="card space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">
                    {item.candidate?.name || 'Candidate Name'}
                  </h3>
                  <p className="text-xs text-gray-500">{item.job?.title || 'Technical Role'}</p>
                </div>
                <Badge variant="info" size="sm">
                  Round {item.round || 1}
                </Badge>
              </div>

              <div className="text-xs text-gray-600 space-y-1 bg-gray-50 p-3 rounded-xl border border-gray-100">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-primary-600" />
                  <span className="font-semibold">{formatDate(item.date)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-gray-400" />
                  <span>{item.time}</span>
                </div>
                <div className="flex items-center gap-2 capitalize">
                  <Video className="w-3.5 h-3.5 text-primary-600" />
                  <span>{item.type}</span>
                </div>
              </div>

              {item.meetingLink && (
                <a
                  href={item.meetingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full justify-center text-xs py-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Start Meeting Room
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecruiterInterviews;
